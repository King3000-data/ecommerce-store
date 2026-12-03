import { Urbanist } from 'next/font/google'

import Footer from '@/components/footer'
import Navbar from "@/components/navbar"
import ModalProvider from '@/providers/modal-provider'
import ToastProvider from '@/providers/toast-provider'

import './globals.css'

const font = Urbanist({ subsets: ['latin'] })

export const metadata = {
  title: 'Store | E-commerce demo',
  description: 'A full-stack e-commerce storefront built with Next.js, powered by a headless admin API.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={font.className}>
        <ToastProvider />
        <ModalProvider />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
