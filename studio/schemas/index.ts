import {activity} from './activity'
import {author} from './author'
import {homePage} from './homePage'
import {localePortableText, localeString} from './locale'
import {notification} from './notification'
import {post} from './post'
import {contact, siteSettings} from './siteSettings'

export const schemaTypes = [
  localeString,
  localePortableText,
  contact,
  siteSettings,
  post,
  author,
  activity,
  homePage,
  notification,
]
