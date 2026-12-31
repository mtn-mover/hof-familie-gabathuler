import type { AppProps } from 'next/app'
import { Inter, Merriweather } from 'next/font/google'
import '@/styles/globals.css'

// Self-hosted at build time: visitors never contact Google for fonts
const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] })
const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  style: ['normal', 'italic'],
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-inter: ${inter.style.fontFamily};
          --font-merriweather: ${merriweather.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  )
}
