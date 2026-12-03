import { useState } from 'react'

/** <img> that shows a labelled placeholder until the real file exists in /public/images. */
export default function Img({ src, alt, className = '', label }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className={`img-placeholder ${className}`} role="img" aria-label={alt}>
        <span>{label ?? src}</span>
      </div>
    )
  }
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />
}
