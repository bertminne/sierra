import './globals.css'

export const metadata = {
  title: 'Sierra — Koffiebar & Conceptstore Oostakker',
  description:
    'Een warme ontmoetingsplek in het hart van Oostakker. Geniet van eerlijke koffie en ontdek unieke, handgemaakte cadeaus van lokale makers.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,600&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
