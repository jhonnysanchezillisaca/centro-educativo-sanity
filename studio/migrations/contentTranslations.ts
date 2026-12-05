export type Locale = 'ca' | 'es'

export type PortableTextTranslations = Record<string, string>

export type DocumentTranslation = {
  sourceLocale: Locale
  targetLocale: Locale
  scalar?: Record<string, string>
  portableText?: Record<string, PortableTextTranslations>
}

/**
 * Initial Catalan/Spanish content translation.
 *
 * Scalar entries are keyed by field name. Portable Text entries are keyed by
 * field name and then by the source span `_key`, so the migration can preserve
 * every block structure, mark, list item, and link while replacing only text.
 */
export const contentTranslations: Record<string, DocumentTranslation> = {
  // Activities
  'e2b594d0-d6cb-4bd0-b5c9-3c8d33aaed22': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Clases de virtudes',
      subtitle: 'para niños y niñas de 5 a 10 años',
    },
    portableText: {
      excerpt: {
        a31487dd1db9: 'Programa que ayuda a los niños y niñas a ',
        '9b23656f309f': 'descubrir y cultivar sus cualidades espirituales',
        e89a77a4ad65:
          ' y reforzar la tarea que los padres y madres realizan para educar a sus hijos e hijas.',
      },
      content: {
        '0414d27656250':
          '“Es notable el apoyo que esta actividad ofrece al trabajo que los padres y madres realizan para educar a sus hijos e hijas y proveerlos de las herramientas para hacer frente a los retos de nuestro tiempo. El desarrollo de las capacidades morales en los niños y las niñas es de fundamental importancia, no solo para su felicidad futura, sino para el avance de nuestra sociedad en conjunto. Todos deseamos que nuestros hijos e hijas sean nobles y tengan una vida fructífera.”',
        '58a2dc01eaa90': 'Estas clases están ',
        '80e75a70cb64':
          'dirigidas a toda la comunidad, con independencia de su ideología, creencia, género o cultura',
        a6febe9bfa7e:
          '. Se trata de ayudar a los más pequeños a descubrir y cultivar las virtudes humanas mediante una metodología que combina reflexiones que inspiran el alma, canciones animadas, memorización de citas, narración de historias, arte y juegos. ',
        b231b609c4ca:
          'Cada elemento de las clases para niños está pensado para reforzar la comprensión de una virtud o cualidad espiritual.',
        '5d27010b70530':
          'El currículo del programa atiende las diferentes edades comprendidas entre los 5 y los 10 años. A lo largo del currículo aprenden también sobre hábitos como: ser un buen amigo, buscar el conocimiento, aprender a vivir en armonía con los demás, etc. ',
      },
    },
  },
  '400a797a-afde-49ea-be35-150753508020': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Grupos prejuveniles',
      subtitle: 'para adolescentes de 11 a 15 años',
    },
    portableText: {
      excerpt: {
        '60b3ee8e14340': 'Programa que ayuda a los adolescentes a ',
        '60b3ee8e14341': 'canalizar sus energías, cualidades y talentos',
        '60b3ee8e14342':
          ', a desarrollar la excelencia y el servicio desinteresado y a cultivar amistades verdaderas.',
      },
      content: {
        '9ad928e21e540':
          '“El programa para el empoderamiento espiritual de los prejóvenes está dirigido a chicos y chicas entre los 11 y los 15 años, que se encuentran en una etapa de sus vidas marcada por numerosos cambios físicos, intelectuales y emocionales. Los prejóvenes requieren una educación centrada en sus necesidades y que canalice sus energías hacia un doble propósito moral: el progreso individual y la contribución al progreso colectivo. Este programa ofrece una visión constructiva sobre la adolescencia, favoreciendo la ruptura de las etiquetas negativas que la sociedad suele imponer sobre esta etapa de la vida humana y facilitando un clima de mayor aceptación.”',
        '4d69cba6b0760': 'Este programa ',
        '6066c54742e5':
          'tiene el objetivo de ayudar a los prejóvenes a identificar sus cualidades y talentos latentes',
        bbabb2b03b0e:
          ', como una nueva conciencia de la realidad, un alto sentido de la justicia, un entusiasmo por aprender sobre el universo y un espíritu de servicio desinteresado a los demás. Todos estos poderes pueden ponerse al servicio de la mejora de sus comunidades y de su progreso tanto material como espiritual.',
        '924acac1e1b60':
          'Los prejóvenes, a través de su participación en el programa, desarrollan tres capacidades básicas:',
        '38972edff0dd0': 'El poder de la ',
        '100f17b4308a': 'comprensión y la expresión',
        facacd6b7371: '.',
        '5e70a1adc4480': 'La capacidad de actuar sobre la base de ',
        '087a1cbb4ed9': 'estructuras morales sólidas',
        '94aa9210466f': ' que les ayudarán a tomar decisiones.',
        '14ad9c65b1280': 'La ',
        '8ff4a1a726dc': 'percepción espiritual',
        '0d31fa7b9770':
          ', es decir, la capacidad de distinguir las fuerzas constructivas y destructivas que hay en su entorno y cómo estas afectan sus vidas.',
        d4af3d9198c50: 'En el grupo prejuvenil se hacen ',
        '59d825f143e9': 'actividades de reflexión',
        dc98ef217c43:
          ' en las que, a través de historias de la vida de otros chicos y chicas de su edad, aprenden conceptos profundos como la amistad verdadera, la excelencia intelectual y espiritual y el servicio desinteresado. Además, los prejóvenes diseñan, con la ayuda de su animador o animadora, ',
        e4e9ce5d8380: 'proyectos de servicio',
        df5ce2020e37: ' con el objetivo de contribuir a mejorar su entorno. También se hacen ',
        '2184b9a717d9': 'actividades artísticas y de diversión sana',
        '7149fa64c55d': ', además de ',
        '8bd6a0f579ef': ', además de ',
        db4b3664068a:
          ' en los que participan prejóvenes de otros grupos y en los que tienen la oportunidad de compartir con otros lo que están aprendiendo y sentirse parte de un movimiento colectivo con un mismo propósito.',
      },
    },
  },
  '11724fac-b57b-4c0e-8080-d6b9936d2e1f': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Jóvenes líderes comunitarios',
      subtitle: 'para jóvenes de más de 15 años',
    },
    portableText: {
      excerpt: {
        '6c12eff4b7c10':
          'Este programa fomenta el desarrollo de las capacidades del joven para el servicio comunitario y ',
        '6c12eff4b7c11': 'convertirse en referentes',
        '6c12eff4b7c12': ' de las generaciones más jóvenes.',
      },
      content: {
        '0dbb37b11bd90':
          '“Independientemente de sus condiciones sociales, los jóvenes aspiran a un crecimiento espiritual e intelectual y a hacer una contribución a la suerte de la humanidad. Tienen muchas y estupendas capacidades, y canalizarlas de manera adecuada es una cuestión importante, ya que cuando están mal dirigidas o son manipuladas por otros pueden causar muchas desgracias sociales. La participación en los programas del instituto de capacitación les permite verse a sí mismos caminando por un sendero de servicio y fortalecer en él un sentido de doble propósito moral: el desarrollo individual y la contribución a la mejora de su entorno.”',
        '9216e44213ad0':
          'El programa de capacitación de jóvenes líderes comunitarios abarca la comprensión de ciertos conceptos, como:',
        '684766ca6a3a0': 'El período de la juventud y su papel como ',
        e99c3f235225: 'agentes de cambio',
        '771fb62132aa': '.',
        cd42eb88ad970: 'Fomentar el apoyo y la ',
        babf472b20f2: 'ayuda mutua.',
        cfe3be6a21b90: 'Los jóvenes y ',
        ce95a84c775b: 'la construcción de comunidad.',
        '3a5f86a20a190': 'El servicio',
        '7801d52aab41': ' como fuerza motriz.',
        '35395f2fa4670': 'Doble propósito moral',
        '05e0d57bc320': ': Transformación individual y colectiva.',
        eed4e015a9db: ': Transformación individual y colectiva.',
        '7bfc85cdd9bd': 'La juventud como ',
        b4d9763a0c570: 'La construcción de ',
        d65df958629d: 'lazos de amistad',
        a08ad1e03e140: ' basados en el servicio a la comunidad.',
        '09a2483ae2dd': 'Además, este programa ofrece ',
        c9653d83c046: 'espacios de relación saludables',
        dcd6c7763df10:
          ' donde los jóvenes aprenden a tomar decisiones que les permitan crecer de manera sana y equilibrada. Por otra parte, se les anima a desarrollar su ',
        dbe0bc842acb: 'percepción espiritual',
        '5d1f1f5a347a':
          ', es decir, la capacidad de comprender las fuerzas sociales que les afectan, entender las necesidades de los demás y ser conscientes de sus propias cualidades.',
        '503233304fb60':
          'No es extraño que este grupo de edad sea el que está adquiriendo más experiencia en ayudar a los prejóvenes, y igualmente a los niños y niñas, en su desarrollo moral y espiritual, promoviendo en ellos la capacidad para el servicio colectivo y la verdadera amistad.',
      },
    },
  },
  'e32dac32-6bf6-445f-a46b-3a102533c4fe': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Capacitación y servicio para adultos',
      subtitle: 'construcción de comunidad en los barrios',
    },
    portableText: {
      excerpt: {
        '4acd39d22bed0': 'Capacitación para ',
        '4acd39d22bed1': 'contribuir a los procesos de construcción de comunidad',
        '4acd39d22bed2':
          ' en los barrios favoreciendo la convivencia armoniosa a través del desarrollo personal y social.',
      },
      content: {
        '56eb4ff7c71a0':
          '“Todas aquellas personas —tanto jóvenes como adultas— que se van capacitando a través del Instituto de Capacitación tienen la oportunidad de participar activamente como voluntarias en los programas educativos, así como formar parte de los espacios de preparación de actividades, consulta y toma de decisiones. De esta manera, se pretende que cada persona se convierta en protagonista del proceso.”',
        '95c9b2c2f10f0':
          'Es muy importante apoyar y colaborar con las familias y agentes educativos que interactúan con los participantes, favoreciendo la integración y la mejora de las relaciones a través del entendimiento mutuo.',
        '7600cd81ac1e0': 'Ofrecemos una capacitación que permite ',
        '2f20423caeca':
          'prepararse para contribuir también al proceso de construcción de comunidad en el barrio',
        '1ddcd2bd835e':
          ' y proporciona conocimientos y herramientas para favorecer la convivencia y la armonía en el hogar.',
        '041e0e74c4b30':
          'Las personas que llevan adelante los diferentes programas educativos son principalmente vecinos y vecinas del barrio. Cada vez son más los adultos y jóvenes que se integran en esta iniciativa ',
        '1c4c6e63e68a': 'de forma voluntaria y altruista',
        '85b517f59fd5':
          '. Destaca especialmente la entusiasta contribución de los jóvenes capacitados en el programa de Jóvenes Líderes Comunitarios.',
      },
    },
  },

  // Home page
  'dabcdde0-1293-43e4-a9ea-892e548ea541': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Instituto Bahá’í',
      subtitle: 'Capacitación y Desarrollo Comunitario - C/ Reyes Católicos 17, Sabadell.',
      section1Title: 'Quiénes somos',
      section2Title: 'Qué hacemos',
      section3Title: 'Misión y visión',
      section4Title: 'Colabora',
      section5Title: 'Contacto',
      moreStoriesTitle: 'Vida comunitaria y acción social',
    },
    portableText: {
      section1Content: {
        c863d4812c080:
          'El Instituto Bahá’í para la Capacitación y Desarrollo Comunitario ofrece un programa educativo dirigido a todas las edades, con el objetivo de promover un desarrollo integral y saludable a lo largo de todas las etapas de la vida. Las actividades educativas y los proyectos de servicio que se derivan de ellas buscan contribuir a la unidad del vecindario, creando un ambiente comunitario próspero y en continuo progreso.',
        '0bc3ce088a530':
          'La educación espiritual de los más pequeños, la liberación y canalización de las energías y talentos de los más jóvenes, y el acompañamiento empoderador de los adultos son diferentes facetas de una misma tarea: ayudar a que cada persona reconozca todo su potencial interior y pueda ponerlo al servicio del bienestar comunitario. ',
        cef40df3b725:
          'En todo el mundo, cada vez son más quienes se suman a este movimiento de escala mundial para la transformación personal y colectiva. Y ahora, este sendero de servicio está también a tu alcance. ¿Lo recorrerás?',
      },
      section3Content: {
        '9d47dfbbb9a70':
          'Inspirados por la visión de Bahá’u’lláh de una humanidad justa, unida e igualitaria, y bajo un marco de cooperación y reciprocidad, tratamos de contribuir al progreso material y espiritual de nuestras comunidades. Impulsados por la voluntad de aprender, nos esforzamos por generar un proceso de edificación social en el que ',
        '43ce3b360111':
          'el crecimiento espiritual y los esfuerzos por promover el bien común se entrelazan.',
        '21fb73dddd22':
          '«Considerad al ser humano como una mina rica en gemas de valor inestimable. Solo la educación puede hacer que se liberen sus tesoros y permitir que la humanidad se beneficie de ellos.\n',
        ba0bc28158e3: 'Bahá’u’lláh',
      },
      section4Content: {
        a7fceb2f3dfb:
          'Toda persona es bienvenida a participar, aportando sus talentos y capacidades. Somos toda una comunidad, vecinos y vecinas que deseamos contribuir al progreso de los barrios. Lo hacemos ',
        '20ddde08547a': 'de manera voluntaria y sin ánimo de lucro, ',
        a7ca9e8a6b18:
          'convencidos del poder de la educación y de que cada persona puede ser un agente de cambio social. ',
        '343cea3cdf4a': 'Gracias a estos programas educativos están emergiendo diversas ',
        '9f577968a58b': 'actividades comunitarias y proyectos de acción social',
        '009ce0470124':
          ' en los que también puedes participar: como las clases de castellano para mujeres, el grupo de mujeres, los festivales de familias, los momentos de paz…',
        '6477693baec3':
          'Sigue leyendo en la próxima sección para conocer el resto de actividades que realizamos.',
        d723181f15e1: '¿Y tú, cómo quieres colaborar con este proceso?',
      },
      section5Content: {
        f87e5eba1d40:
          'Para más información y conocer los horarios y la programación, contacta.',
        d8b8a769a116: 'Instituto Bahá’í para la Capacitación y Desarrollo Comunitario:',
        '7dbcc3d90b93': '\nC/ Reyes Católicos 17, Sabadell',
        cedb9e90df1c: '\n',
        e2a5cab032a1: 'construimcomunitat.sbd@gmail.com',
        '850ee9989660': '\n',
        '169b7cf80cd6': '+34 644 06 87 90 (whatsapp)',
        '99989e4f537d': '\n',
        '50e0c51a2c23': 'Instagram: @construintcomunitat.sbd',
        '1e7784d91ca30': 'Comunidad Bahá’í de Sabadell:\n',
        a1720d7be4f2: '+34 687 910 844\nael.sabadell@bahai.es',
      },
    },
  },

  // Notification
  '5fda0862-368e-4b2e-a663-96e27ac8a0e0': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      content:
        '📚 ¡Buscamos voluntarios y voluntarias para clases de castellano y conversación en catalán para mujeres!',
    },
  },

  // Posts
  'fe6ad282-c11a-4718-b2b6-f12fcb13e1dc': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Grupo de mujeres',
      excerpt:
        'El Grupo de acogida para mujeres migradas crea espacios de apoyo mutuo y convivencia. Potencia la autonomía de las mujeres y del grupo.',
    },
    portableText: {
      content: {
        '967992fcdcc9': 'Grupo de acogida para mujeres migradas. Sirve para generar espacios comunes de ',
        '970c18f5793d': 'apoyo mutuo',
        ded42b72c824: ' ',
        '4066b5c31039': 'donde se construyen lazos de convivencia y conciencia colectiva',
        '783f8f1de196':
          '. Potencia la autonomía de las mujeres y del grupo. La actividad se desarrolla en castellano. ',
        eadac64d945f:
          'Ofrecemos también clases de castellano y espacios de conversación en catalán. Si quieres hacer un voluntariado para apoyar estas actividades, ponte en contacto con nosotros.',
      },
    },
  },
  'bc82fa45-3904-4c7f-9287-aa34f2b5c702': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Festivales de familias',
      excerpt:
        'Los Festivales de familias y otras celebraciones son encuentros de convivencia donde se comparten canciones, juegos y reflexiones para fortalecer la hermandad y la vida comunitaria.',
    },
    portableText: {
      content: {
        bd24e0a28278:
          'La vida comunitaria que estamos construyendo se enriquece con ocasiones como los Festivales de familias o las celebraciones de fechas señaladas.',
        '167f87493a2a':
          'Todas las personas son bienvenidas a estos encuentros de convivencia y hermandad. Se comparten canciones y reflexiones que tocan el corazón, juegos, comida y toda una serie de actividades que reflejan lo que estamos construyendo.',
      },
    },
  },
  '7c4d6664-e22d-465b-96a4-ee8a7b283bdd': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Apoyo al estudio',
      excerpt:
        'Queremos ofrecer un espacio de apoyo al estudio y las tareas escolares; contáctanos si quieres ofrecer un voluntariado o si crees que tu hijo o hija podría beneficiarse.',
    },
    portableText: {
      content: {
        '16637d08c37b':
          '¿Crees que tu hijo o hija podría beneficiarse de un espacio de apoyo al estudio y las tareas escolares? Si es así, ponte en contacto con nosotros. Si cerramos un grupo, daremos inicio a este espacio. ',
      },
    },
  },
  '850a47ad-709a-4ecb-8b8c-5400b1b4e3b5': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Momentos de paz',
      excerpt:
        'Las reuniones devocionales son espacios de paz donde se comparten oraciones y textos sagrados de diversas creencias para unir a las personas y fortalecer el espíritu comunitario.',
    },
    portableText: {
      content: {
        '7d6aadf74bca0':
          'Los momentos de paz o reuniones devocionales son encuentros de oración en los que cualquier persona puede participar. En un espacio de paz y tranquilidad, se comparten textos sagrados de cualquier creencia, así como oraciones y canciones inspiradoras. Estos espacios buscan encender “faros de luz” que iluminen la vida del barrio y acerquen más a las personas entre sí.',
        ba147a84507b0:
          'Hay muchos lugares que pueden ser propicios para hacer una reunión devocional (una casa, un parque, una playa, un espacio público, etc.). Lo importante es crear un ambiente elevado y lleno de armonía donde todos —niños y niñas, jóvenes y adultos— están invitados a participar.',
        a83301fc28430:
          'Las reuniones devocionales dotan de espíritu todo el proceso de construcción de comunidad que estamos impulsando y nutren el carácter devocional tanto a nivel individual como colectivo.',
        '7a5bd369bdce':
          'Actualmente se realizan varios espacios de paz, generalmente en los hogares, abriéndolos a amigos y vecinos. Además, de manera mensual se realiza un espacio de paz comunitario, organizado en cada ocasión por diferentes voluntarios.',
      },
    },
  },
  '752e7ef3-7275-486a-99f2-2397119654b8': {
    // This post was already written in Spanish. The migration adds Catalan.
    sourceLocale: 'es',
    targetLocale: 'ca',
    scalar: {
      title: 'Classe de castellà per a dones',
      excerpt:
        'Alfabetització i castellà inicial-bàsic per a dones migrades. Classes divertides i adaptades a les necessitats de les participants i del grup.',
    },
    portableText: {
      content: {
        c98dac48c3d0: 'Oferim classes de castellà adreçades a dones migrades.',
        '6ee76120f0a2': 'Disposem de tres nivells:',
        '5f5a44b7584e': 'Alfabetització',
        '2576c99b751c': 'Inicial',
        '262efc3e56d4': 'Bàsic',
        '416de636d482':
          'Les classes tenen actualment una durada d’hora i mitja a la setmana. Aquestes classes s’adapten molt a les necessitats de les participants, tant en el contingut com en el ritme d’estudi. Es busca ajudar a resoldre dubtes particulars alhora que es fomenta el progrés del grup en el seu conjunt.',
        '304f12c24195':
          'Com en totes les activitats que realitzem a l’Institut Bahá’í, aquesta activitat sorgeix i se sosté mitjançant la col·laboració de persones voluntàries, però també per l’esforç i el compromís de les persones participants, que desitgen progressar en la seva vida i alhora contribuir a la vida comunitària. Aquesta activitat ha pres forma a través del grup de dones de l’Institut Bahá’í.',
        '1bbfa9d37787':
          'Necessitem enfortir l’equip de professors.\nVols oferir un voluntariat com a mestre de castellà?\n\nPosa’t en contacte amb l’Institut Bahá’í de Sabadell.',
      },
    },
  },
  'a50561c4-52aa-4a67-88de-4d6f1a1fc362': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Conversación en catalán',
      excerpt:
        'Parejas y grupos reducidos de conversación en catalán. Reforzamos el aprendizaje de la lengua a la vez que fomentamos conversaciones edificantes.',
    },
    portableText: {
      content: {
        e2ca0f81c331:
          'Este curso surgió con la iniciativa de formar parejas o pequeños grupos de conversación en catalán.',
        b02b2fee9778:
          'Si quieres ofrecer apoyo con esta actividad, contacta con el Instituto Bahá’í de Sabadell.',
      },
    },
  },
  'bac97871-e485-49b6-ba8d-ad755aaef2f6': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title: 'Coloquios',
      excerpt:
        'Conversaciones edificantes sobre temáticas de interés general y trascendencia espiritual.',
    },
    portableText: {
      content: {
        '83e0bffc6e510':
          'Encuentros que fomentan conversaciones edificantes sobre temáticas de interés general y trascendencia espiritual. El punto de partida puede ser una película, un libro, un poema o texto espiritual, una charla por parte de algún profesional o experto.',
      },
    },
  },
  'bdbfac99-6088-49a8-96ca-888c165b5913': {
    sourceLocale: 'ca',
    targetLocale: 'es',
    scalar: {
      title:
        '📚 ¡Buscamos voluntarios y voluntarias para clases de castellano y conversación en catalán para mujeres!',
      excerpt:
        'En el Instituto Bahá’í de Sabadell realizamos clases gratuitas y necesitamos personas voluntarias para colaborar.',
    },
    portableText: {
      content: {
        '02a5216e94aa0':
          '¿Quieres dedicar un poco de tu tiempo para ayudar a otras personas a aprender castellano y catalán?',
        bd1c366f8049:
          '\nEn el Instituto Bahá’í de Sabadell realizamos clases gratuitas y necesitamos personas voluntarias para colaborar.',
        '3ea60a1e19130':
          '🕒 Horario de las clases:\n* Castellano, los lunes de 10:30h a 12:00h.\n* Conversación en catalán, flexible.',
        '3ad05d17a7740':
          '📍 Lugar: Sede del Instituto Bahá’í de Sabadell, C/ Reyes Católicos 17, bajos.',
        f2e0b2fa11bf0:
          'No hace falta experiencia como docente; solo ganas de acompañar el aprendizaje de manera sencilla y cercana, y de formar parte de un espacio de aprendizaje compartido, de colaboración y apoyo mutuo.',
        ddaf944353d70: '👉 Si quieres más información: whatsapp ',
        ddaf944353d71: '644 068 790',
        '94de65fa89120': 'Comparte con amigos y vecinos.',
      },
    },
  },
}
