import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Connect Villa Branca",
  description: "Marketplace local de Villa Branca - Conectando você aos melhores estabelecimentos da cidade",
  keywords: ["Villa Branca", "marketplace", "local", "estabelecimentos", "comércio"],
  authors: [{ name: "Connect Villa Branca Team" }],
  creator: "Connect Villa Branca",
  publisher: "Connect Villa Branca",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://connectvillabranca.com",
    title: "Connect Villa Branca",
    description: "Marketplace local de Villa Branca - Conectando você aos melhores estabelecimentos da cidade",
    siteName: "Connect Villa Branca",
  },
  twitter: {
    card: "summary_large_image",
    title: "Connect Villa Branca",
    description: "Marketplace local de Villa Branca - Conectando você aos melhores estabelecimentos da cidade",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="light">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light" />
        <link rel="icon" href="/favicon.ico" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
            html { color-scheme: light !important; }
            body { background-color: white !important; color: black !important; }
          `,
          }}
        />
      </head>
      <body className={`${inter.className} light`} style={{ backgroundColor: "white", color: "black" }}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
