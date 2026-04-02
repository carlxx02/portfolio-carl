import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ThemeProvider } from '@/app/components/providers/ThemeProvider'

export const metadata: Metadata = {
   metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Carl | Data Analyst & Automation Engineer',
    template: '%s | Carl',
  },
  description:
    'Virtual Assistant & Data Analyst specializing in Power BI dashboards, workflow automation with KNIME and Google Apps Script, and BI reporting. Based in the Philippines, remote-ready.',
  keywords: [
    'data analyst', 'automation engineer', 'business intelligence', 'SQL', 'Python',
    'Power BI', 'Tableau', 'ETL pipelines', 'workflow automation', 'data visualization',
    'dashboard development', 'data engineering',
  ],
  authors: [{ name: 'Carl Ito M.', url: 'https://carlitom.dev' }],
  creator: 'Carl Ito M.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://carlitom.dev',
    title: 'Carl Ito M. | Data Analyst & Automation Engineer',
    description: 'Transforming raw data into strategic decisions. 3+ years automating business workflows and building BI dashboards.',
    siteName: 'Carl Ito M. Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Carl Ito M. | Data Analyst & Automation Engineer',
    description: 'Transforming raw data into strategic decisions.',
    creator: '@carlitom_data',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large' },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#030712',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-body bg-dark-950 text-gray-100 antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
