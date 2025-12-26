import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Советник по китайскому чаю',
  description: 'Умный агент для выбора идеального чая на вечер',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
