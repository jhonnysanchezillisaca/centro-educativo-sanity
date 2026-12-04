import {activity} from './activity'
import {author} from './author'
import {homePage} from './homePage'
import {localePortableText, localeString} from './locale'
import {notification} from './notification'
import {post} from './post'

export const schemaTypes = [
  localeString,
  localePortableText,
  post,
  author,
  activity,
  homePage,
  notification,
]
