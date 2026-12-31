import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    // Next 16 only suspends smooth scrolling on page changes when this attribute is set
    <Html lang="de" data-scroll-behavior="smooth">
      <Head>
        {/* Favicon */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

        {/* Theme Color */}
        <meta name="theme-color" content="#418b68" />
      </Head>
      <body className="bg-primary-50">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
