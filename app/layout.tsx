import type { Metadata } from 'next'
import { Inter, DM_Serif_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Francesco Carducci — Backend Developer & AI Builder',
  description:
    'Backend developer especializado en Symfony, APIs robustas, pasarelas de pago y desarrollo con IA de criterio técnico. Jefe de departamento en Gyoza Technology Studio.',
  keywords: [
    'backend developer',
    'symfony',
    'PHP',
    'API REST',
    'inteligencia artificial',
    'Stripe',
    'desarrollador web',
    'Francesco Carducci',
  ],
  openGraph: {
    title: 'Francesco Carducci — Backend Developer & AI Builder',
    description:
      'Backend developer con criterio técnico, seguridad y productos escalables. Desarrollo con IA de verdad.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${dmSerif.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
