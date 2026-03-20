import React, { useRef, useEffect } from 'react'

interface IframePreviewProps {
  html: string
  cssUrls?: string[]
  jsUrls?: string[]
  googleFonts?: string[]
}

export function IframePreview({ html, cssUrls = [], jsUrls = [], googleFonts = [] }: IframePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const fullHtml = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      ${googleFonts.map(font => `<link href="https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}&display=swap" rel="stylesheet">`).join('')}
      ${cssUrls.map(url => `<link rel="stylesheet" href="${url}">`).join('')}
      <style>
        body { 
          margin: 0; 
          padding: 20px; 
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          background: #fff;
          color: #0f172a;
          line-height: 1.5;
        }
        * { box-sizing: border-box; }
        img { max-width: 100%; height: auto; display: block; }
      </style>
    </head>
    <body>
      <div id="preview-root">${html}</div>
      ${jsUrls.map(url => `<script src="${url}"></script>`).join('')}
    </body>
    </html>
  `

  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument || iframeRef.current.contentWindow?.document
      if (doc) {
        doc.open()
        doc.write(fullHtml)
        doc.close()
      }
    }
  }, [fullHtml])

  return (
    <div style={{ width: '100%', height: '100%', background: '#f1f5f9', padding: '40px', display: 'flex', justifyContent: 'center', overflowY: 'auto' }}>
      <iframe
        ref={iframeRef}
        title="Preview"
        style={{
          width: '100%',
          maxWidth: '1200px', // or allow toggling (desktop/mobile)
          height: '100%',
          minHeight: '800px',
          background: '#fff',
          border: 'none',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          borderRadius: '3px'
        }}
      />
    </div>
  )
}
