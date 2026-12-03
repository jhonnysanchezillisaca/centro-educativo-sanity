import Alert from './alert'
import Meta from './meta'
import Notification from './notification'

export default function Layout({ draftMode, notification, ogImage, children }) {
  return (
    <>
      <Meta ogImage={ogImage} />
      <div className="min-h-screen">
        <Alert draftMode={draftMode} />
        <Notification content={notification?.content} url={notification?.url} />
        <main>{children}</main>
      </div>
    </>
  )
}
