import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SchemaWatch — Database Schema Change Alerter',
  description: 'Monitors production databases, detects schema changes, and alerts your team with impact analysis before things break.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="de293cd1-5e3f-4843-8ff4-ce32ffa60bc4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
