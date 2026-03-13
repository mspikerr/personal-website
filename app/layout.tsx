// app/layout.tsx
import './globals.css'

export const metadata = {
  title: 'Madori Spikerr',
  description: 'Backend developer, early-2000s vibes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}