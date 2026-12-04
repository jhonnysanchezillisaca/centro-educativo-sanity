import Alert from './alert'
import Meta from './meta'
import Notification from './notification'

export default function Layout({ draftMode, notification, ogImage, children }) {
  return (
    <>
      <Meta ogImage={ogImage} />
      <div className="min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:block focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          Salta al contingut
        </a>
        <Alert draftMode={draftMode} />
        <Notification content={notification?.content} url={notification?.url} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </>
  )
}
