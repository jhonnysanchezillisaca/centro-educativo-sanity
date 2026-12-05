import { useLiveMode } from '@sanity/react-loader'
import { VisualEditing } from '@sanity/visual-editing/next-pages-router'
import { liveClient } from '../lib/sanity.live'

export default function SanityVisualEditing() {
  useLiveMode({ client: liveClient })

  return <VisualEditing />
}
