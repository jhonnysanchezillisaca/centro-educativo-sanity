import { activity } from "./activity";
import { homePage } from "./homePage";
import { localePortableText, localeString, localeText } from "./locale";
import { notification } from "./notification";
import { page } from "./page";
import { post } from "./post";
import { sectionTypes } from "./sections";
import { socialAction } from "./socialAction";
import { contact, menuLink, siteSettings } from "./siteSettings";

export const schemaTypes = [
  localeString,
  localePortableText,
  localeText,
  ...sectionTypes,
  contact,
  menuLink,
  siteSettings,
  page,
  post,
  activity,
  socialAction,
  homePage,
  notification,
];
