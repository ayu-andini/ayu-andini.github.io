import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeContext'

const description =
  'QA Engineer with hands-on UAT and functional testing on two government web applications, a QA Engineer Bootcamp certificate, and a fullstack development background.'

export const metadata: Metadata = {
  title: 'Ayu Andini | QA Engineer',
  description,
  keywords: 'qa engineer, software tester, manual testing, uat, bug reporting, api testing, postman, ayu andini',
  authors: [{ name: 'Ayu Andini' }],
  openGraph: {
    title: 'Ayu Andini | QA Engineer',
    description,
    url: 'https://ayu-andini.github.io',
    siteName: 'Ayu Andini',
    locale: 'en_US',
    type: 'website',
  },
}

// Runs before paint so a saved or system dark theme does not flash light first
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
