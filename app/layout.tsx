import { Playfair_Display, Syne, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import ThemeProvider from '@/app/components/ThemeProvider'
import GlobalUI from '@/app/components/GlobalUI'
import { Open_Sans } from 'next/font/google'

const playfair = Playfair_Display({
  variable: '--font-playfair-display',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans', // This creates a CSS variable
})

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
})

export const metadata = {
  title: 'IT Consulting Tanzania | Enterprise IT Services | Msimu IT Consulting',
  description:
    'Leading IT consulting company in Tanzania providing enterprise IT services, cloud solutions, cybersecurity, software development, and managed IT services for businesses in Arusha, Dar es Salaam, and across East Africa.',
  keywords:
    'IT consulting Tanzania, IT services Arusha, enterprise IT solutions, cloud consulting Tanzania, cybersecurity services, software development Tanzania, managed IT services Dar es Salaam, IT infrastructure, digital transformation',
  icons: {
    icon: '/logo.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${syne.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider>
          <Navbar />
          <main style={{ minHeight: '100vh' }}>{children}</main>
          <Footer />
          <GlobalUI />
        </ThemeProvider>
      </body>
    </html>
  )
}