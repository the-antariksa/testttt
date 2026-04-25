import type { Metadata } from 'next'
import '@/app/globals.css'
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider'


export const metadata: Metadata = {
  title: 'Antariksa Studio — AI Creative Agency',
  description:
    'We craft cinematic video ads, AI-generated campaigns, and brand content that makes audiences stop scrolling.',
  openGraph: {
    title: 'Antariksa Studio',
    description: 'AI-Powered Creative Agency — Bandung, Indonesia',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SmoothScrollProvider>

          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
