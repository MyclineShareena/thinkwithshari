import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MyclineShareena | AI Engineer | thinkwithshari.ai',
  description:
    'AI Engineer who designs and ships production-grade intelligent systems. Architecting orchestration, building pipelines, deploying systems on AWS.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&family=Inter:wght@400;500&display=swap"
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
