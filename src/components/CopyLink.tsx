import { useEffect, useState } from 'react'
import { CopyButton } from './ui/arc/copy-button/copy-button'

export default function CopyLink({ url }: { url: string }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setReady(true)
  }, [])
  return (
    <span className="copy-control">
      <CopyButton
        value={url}
        label="Copy site link"
        variant="plain"
        disabled={!ready}
      />
    </span>
  )
}
