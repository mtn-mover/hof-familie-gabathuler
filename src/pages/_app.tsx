import type { AppProps } from 'next/app'
import { Merriweather, Merriweather_Sans } from 'next/font/google'
import '@/styles/globals.css'

// Self-hosted at build time: visitors never contact Google for fonts
const merriweather = Merriweather({ subsets: ['latin'], weight: 'variable' })
const merriweatherSans = Merriweather_Sans({ subsets: ['latin'], weight: 'variable' })

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-merriweather: ${merriweather.style.fontFamily};
          --font-merriweather-sans: ${merriweatherSans.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  )
}
