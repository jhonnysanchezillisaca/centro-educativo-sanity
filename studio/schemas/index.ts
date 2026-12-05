import {activity} from './activity'
import {author} from './author'
import {homePage} from './homePage'
import {localePortableText, localeString, localeText} from './locale'
import {notification} from './notification'
import {post} from './post'
import {sectionTypes} from './sections'
import {contact, siteSettings} from './siteSettings'

export const schemaTypes = [
  localeString,
  localePortableText,
  localeText,
  ...sectionTypes,
  contact,
  siteSettings,
  post,
  author,
  activity,
  homePage,
  notification,
]
