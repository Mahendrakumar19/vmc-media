import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import Script from 'next/script'
import '../index.css'
import { Providers } from './providers'

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  weight: ['300', '400', '500', '600', '700', '800'],
  fallback: ['system-ui', 'arial']
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'light dark',
}

export const metadata: Metadata = {
  // title: 'VMC Media | Digital Marketing & AI Automation',
  title: 'VMC Media | AI Automation & Technology Solutions',
  // description: 'VMC Media combines digital marketing, AI chatbots, AI voicebots and lead automation to help businesses generate, engage and convert more customers.',
  description: 'VMC Media combines AI chatbots, AI voicebots, lead automation and custom technology solutions to help businesses generate, engage and convert more customers.',
  authors: [{ name: 'VMC Media' }],
  // keywords: ['AI Automation', 'AI Chatbot', 'AI Voicebot', 'AI Lead Qualification', 'Lead Generation', 'Sales Automation', 'WhatsApp Automation', 'Conversational AI', 'CRM Integration', 'Appointment Booking', 'digital marketing', 'SEO services', 'content marketing', 'social media marketing', 'PPC advertising'],
  keywords: ['AI Automation', 'AI Chatbot', 'AI Voicebot', 'AI Lead Qualification', 'Lead Generation', 'Sales Automation', 'WhatsApp Automation', 'Conversational AI', 'CRM Integration', 'Appointment Booking', 'Web Development', 'Mobile App Development', 'Custom Software'],
  metadataBase: new URL('https://www.vmcmedia.in'),
  alternates: {
    canonical: 'https://www.vmcmedia.in/',
  },
  openGraph: {
    // title: 'VMC Media | Digital Marketing & AI Automation',
    title: 'VMC Media | AI Automation & Technology Solutions',
    // description: 'VMC Media combines digital marketing, AI chatbots, AI voicebots and lead automation to help businesses generate, engage and convert more customers.',
    description: 'VMC Media combines AI chatbots, AI voicebots, lead automation and custom technology solutions to help businesses generate, engage and convert more customers.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.vmcmedia.in',
    siteName: 'VMC Media',
    images: [
      {
        url: 'https://www.vmcmedia.in/about-vmc-agency.png',
        width: 1200,
        height: 630,
        // alt: 'VMC Media - Digital Marketing & AI Automation Agency',
        alt: 'VMC Media - AI Automation & Technology Solutions Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    // title: 'VMC Media | Digital Marketing & AI Automation',
    title: 'VMC Media | AI Automation & Technology Solutions',
    // description: 'VMC Media combines digital marketing, AI chatbots, AI voicebots and lead automation to help businesses generate, engage and convert more customers.',
    description: 'VMC Media combines AI chatbots, AI voicebots, lead automation and custom technology solutions to help businesses generate, engage and convert more customers.',
    creator: '@vmcmedia',
    images: ['https://www.vmcmedia.in/about-vmc-agency.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/* Font preconnection */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        {/* Preload critical assets */}
        <link rel="preload" as="image" href="/logo-vm.svg" />
        <link rel="preload" as="image" href="/logo-vm-dark.svg" />
        
        {/* Favicon and manifest */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* Google Analytics 4 - Optimized early initialization to eliminate (not set) drop-offs */}
        <Script
          id="gtag-base"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-GSXHP5X39B"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-GSXHP5X39B', {
                page_path: window.location.pathname,
                send_page_view: true,
                transport_type: 'beacon'
              });
            `,
          }}
        />

        {/* Organization Schema */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'VMC Media',
              url: 'https://www.vmcmedia.in/',
              logo: 'https://www.vmcmedia.in/logo-vm.svg',
              // description: 'AI-Powered Digital Marketing & Automation Agency specializing in SEO, Google Ads, AI Chatbots, Voicebots, and Sales Automation.',
              description: 'AI-Powered Automation & Technology Agency specializing in AI Chatbots, Voicebots, Sales Automation, and Custom Software.',
              sameAs: [
                'https://facebook.com/vmcmedia',
                'https://instagram.com/vmcmedia',
                'https://linkedin.com/company/vmcmedia',
                'https://youtube.com/@vmcmedia',
                'https://twitter.com/vmcmedia',
              ],
              address: {
                '@type': 'PostalAddress',
                streetAddress: '501, 5th Floor, Tower C, Block C, Green Boulevard, B-9/A, Sector 62',
                addressLocality: 'Noida',
                addressRegion: 'Uttar Pradesh',
                postalCode: '201301',
                addressCountry: 'IN',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Service',
                telephone: '+91-9250592505',
                email: 'info@vmcmedia.in',
              },
            }),
          }}
        />

        {/* Website Schema */}
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Website',
              url: 'https://www.vmcmedia.in/',
              name: 'VMC Media',
              // description: 'Digital marketing and AI Automation services for businesses',
              description: 'AI Automation and Technology Solutions for businesses',
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: 'https://www.vmcmedia.in/search?q={search_term_string}',
                },
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </head>
      <body className={plusJakartaSans.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
