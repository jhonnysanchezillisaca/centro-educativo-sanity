/* eslint-disable no-console */
import { randomUUID } from "node:crypto";
import { LexoRank } from "lexorank";
import { getCliClient } from "sanity/cli";

// Roadmap step 6 (owner feedback, 2026-12-06): the home page becomes
// Activitats educatives → Acció social i vida comunitària → Missió i visió →
// Col·labora → Notícies → Contacte, and posts that describe ongoing programmes
// become `socialAction` documents. The remaining posts are news (/noticies).
//
// A document's type cannot change, so the programmes are copied into new
// `socialAction` documents and the old posts are deleted, all in one
// transaction. Old /posts/:slug URLs redirect (web/next.config.js).
//
//   npx sanity exec migrations/newsAndSocialAction.ts --with-user-token            # dry run
//   npx sanity exec migrations/newsAndSocialAction.ts --with-user-token -- --apply # write
//
// Take a backup first (studio/backups, see the roadmap).

const apply = process.argv.includes("--apply");
const client = getCliClient({ apiVersion: "2025-02-19" });

type Localized<T> = { _type?: string; ca?: T; es?: T };
type Block = { _key: string; _type: string; [key: string]: unknown };
type Post = {
  _id: string;
  _createdAt: string;
  slug: { current: string };
  availableLocales?: string[];
  title?: Localized<string>;
  excerpt?: Localized<string>;
  coverImage?: Record<string, unknown>;
  content?: Localized<Block[]>;
  date?: string;
  orderRank?: string;
};

const homePageId = "dabcdde0-1293-43e4-a9ea-892e548ea541";
const socialId = (slug: string) => `accio-social-${slug}`;
const key = () => randomUUID().replace(/-/g, "").slice(0, 12);

const text = (style: string, value: string): Block => ({
  _key: key(),
  _type: "block",
  style,
  markDefs: [],
  children: [{ _key: key(), _type: "span", marks: [], text: value }],
});

const asLocaleText = (value?: Localized<string>) =>
  value ? { ...value, _type: "localeText" } : undefined;

// In the order of the owner's list; the two not in it go last.
const plan: Array<
  | { slug: string; from: string; title?: Localized<string> }
  | {
      slug: string;
      merge: [string, string];
      title: Localized<string>;
      excerpt: Localized<string>;
    }
  | { slug: string; placeholder: Localized<string> }
> = [
  {
    slug: "classes-de-guitarra-i-trobades-musicals",
    placeholder: {
      ca: "Classes de guitarra i trobades musicals",
      es: "Clases de guitarra y encuentros musicales",
    },
  },
  { slug: "grup-de-dones", from: "grup-de-dones" },
  {
    slug: "aprenentatge-de-llengues",
    merge: ["castellano-basico-para-mujeres", "conversa-en-catala"],
    title: { ca: "Aprenentatge de llengües", es: "Aprendizaje de lenguas" },
    excerpt: {
      ca: "Classes de castellà per a dones migrades, des de l’alfabetització fins al nivell bàsic, i parelles i grups reduïts de conversa en català.",
      es: "Clases de castellano para mujeres migradas, desde la alfabetización hasta el nivel básico, y parejas y grupos reducidos de conversación en catalán.",
    },
  },
  {
    slug: "espais-de-pau-i-meditacio",
    from: "moments-de-pau",
    title: {
      ca: "Espais de pau i meditació",
      es: "Espacios de paz y meditación",
    },
  },
  { slug: "festivals-de-families", from: "festivals-de-families" },
  { slug: "casals", placeholder: { ca: "Casals", es: "Casales" } },
  { slug: "suport-a-l-estudi", from: "suport-a-l-estudi" },
  { slug: "colloquis", from: "Colloquis" },
];

const intro: Localized<Block[]> = {
  _type: "localePortableText",
  ca: [
    text(
      "normal",
      "Dels programes educatius han anat sorgint iniciatives d’acció social i espais de vida comunitària oberts a tothom. Veïns i veïnes de totes les edats i orígens s’hi troben per aprendre, compartir i donar-se suport, i molts són possibles gràcies a persones voluntàries.",
    ),
  ],
  es: [
    text(
      "normal",
      "De los programas educativos han ido surgiendo iniciativas de acción social y espacios de vida comunitaria abiertos a todo el mundo. Vecinos y vecinas de todas las edades y orígenes se encuentran en ellos para aprender, compartir y apoyarse mutuamente, y muchos son posibles gracias a personas voluntarias.",
    ),
  ],
};

async function main() {
  const posts: Post[] = await client.fetch(
    `*[_type == "post" && !(_id in path("drafts.**"))]`,
  );
  const postDrafts: string[] = await client.fetch(
    `*[_type == "post" && _id in path("drafts.**")]._id`,
  );
  const existing: string[] = await client.fetch(
    `*[_type == "socialAction"]._id`,
  );
  if (existing.length > 0)
    throw new Error(`socialAction documents already exist: ${existing}`);
  if (postDrafts.length > 0)
    throw new Error(`Unpublished post drafts exist: ${postDrafts}`);

  const bySlug = new Map(posts.map((post) => [post.slug.current, post]));
  const need = (slug: string) => {
    const post = bySlug.get(slug);
    if (!post) throw new Error(`Post not found: ${slug}`);
    return post;
  };

  const tx = client.transaction();
  const moved = new Set<string>();
  const refs: Array<{
    _key: string;
    _type: "reference";
    _ref: string;
    _weak?: true;
  }> = [];
  let rank = LexoRank.middle();

  for (const item of plan) {
    rank = rank.genNext();
    const _id = socialId(item.slug);
    const base = {
      _type: "socialAction",
      orderRank: rank.toString(),
      slug: { _type: "slug", current: item.slug },
    };

    if ("placeholder" in item) {
      // Unpublished draft for the editors to complete; weakly referenced from
      // the home block so it appears there once published.
      tx.createOrReplace({
        ...base,
        _id: `drafts.${_id}`,
        availableLocales: ["ca", "es"],
        title: { _type: "localeString", ...item.placeholder },
      });
      refs.push({
        _key: item.slug,
        _type: "reference",
        _ref: _id,
        _weak: true,
      });
      console.log(`draft   ${_id}`);
      continue;
    }

    if ("merge" in item) {
      const [first, second] = item.merge.map(need);
      const content = (locale: "ca" | "es") => [
        text("h2", first.title?.[locale] ?? ""),
        ...(first.content?.[locale] ?? []),
        text("h2", second.title?.[locale] ?? ""),
        ...(second.content?.[locale] ?? []),
      ];
      tx.createOrReplace({
        ...base,
        _id,
        availableLocales: first.availableLocales,
        title: { _type: "localeString", ...item.title },
        excerpt: { _type: "localeText", ...item.excerpt },
        coverImage: first.coverImage,
        content: {
          _type: "localePortableText",
          ca: content("ca"),
          es: content("es"),
        },
      });
      item.merge.forEach((slug) => moved.add(slug));
      console.log(`merge   ${item.merge.join(" + ")} → ${_id}`);
    } else {
      const post = need(item.from);
      tx.createOrReplace({
        ...base,
        _id,
        availableLocales: post.availableLocales,
        title: item.title
          ? { _type: "localeString", ...item.title }
          : post.title,
        excerpt: asLocaleText(post.excerpt),
        coverImage: post.coverImage,
        content: post.content,
      });
      moved.add(item.from);
      console.log(`copy    ${item.from} → ${_id}`);
    }
    refs.push({ _key: item.slug, _type: "reference", _ref: _id });
  }

  for (const slug of moved) {
    tx.delete(need(slug)._id);
    console.log(`delete  post ${slug}`);
  }

  // What remains is news: give it a date (now required) and drop the manual
  // order, which only applied to the old mixed list.
  for (const post of posts.filter((p) => !moved.has(p.slug.current))) {
    tx.patch(post._id, (patch) =>
      patch.setIfMissing({ date: post._createdAt }).unset(["orderRank"]),
    );
    console.log(
      `news    ${post.slug.current} (date ${post.date ?? post._createdAt})`,
    );
  }

  // Home page: new block after the activities, news after Col·labora with the
  // latest 3, contact last.
  const home = await client.getDocument(homePageId);
  if (!home) throw new Error("Home page not found");
  const sections = home.sections as Array<{
    _key: string;
    _type: string;
    [k: string]: unknown;
  }>;
  const byKey = new Map(sections.map((section) => [section._key, section]));
  const order = [
    "qui-som",
    "que-fem",
    "missio-i-visio",
    "cita",
    "collabora",
    "vida-comunitaria",
    "contacte",
  ];
  if (sections.length !== order.length || order.some((k) => !byKey.has(k))) {
    throw new Error(`Unexpected home sections: ${sections.map((s) => s._key)}`);
  }
  const socialBlock = {
    _key: "accio-social",
    _type: "socialActionGrid",
    title: {
      _type: "localeString",
      ca: "Acció social i vida comunitària",
      es: "Acción social y vida comunitaria",
    },
    intro,
    items: refs,
  };
  const news = {
    ...byKey.get("vida-comunitaria"),
    _key: "noticies",
    title: {
      _type: "localeString",
      ca: "Últimes notícies",
      es: "Últimas noticias",
    },
    limit: 3,
  };
  const newSections = [
    byKey.get("qui-som"),
    byKey.get("que-fem"),
    socialBlock,
    byKey.get("missio-i-visio"),
    byKey.get("cita"),
    byKey.get("collabora"),
    news,
    byKey.get("contacte"),
  ];
  tx.patch(homePageId, (patch) => patch.set({ sections: newSections }));
  console.log(`home    ${newSections.map((s) => s?._key).join(" → ")}`);

  // Menu: «Notícies». Also on the editors' unpublished settings draft, so
  // publishing that draft does not drop it.
  const menu = [
    {
      _key: "noticies",
      _type: "menuLink",
      title: { _type: "localeString", ca: "Notícies", es: "Noticias" },
      link: "/noticies",
    },
  ];
  for (const id of ["siteSettings", "drafts.siteSettings"]) {
    const doc = await client.getDocument(id);
    if (!doc) continue;
    if (Array.isArray(doc.menu) && doc.menu.length > 0) {
      throw new Error(`${id} already has a menu; add «Notícies» by hand`);
    }
    tx.patch(id, (patch) => patch.set({ menu }));
    console.log(`menu    ${id}`);
  }

  if (!apply) {
    console.log("\nDry run. Re-run with -- --apply to write.");
    return;
  }
  const result = await tx.commit({ visibility: "sync" });
  console.log(`\nCommitted transaction ${result.transactionId}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
