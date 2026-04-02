import { Html, Head, Main, NextScript } from 'next/document'


export default function Document() {
  return (
    <Html lang="en">
      <Head>
        
        {/* manifest import */}
        <link rel="manifest" href="/manifest.json" />
        {/* favicon */}
        <link rel="icon" href="/RR_LOGO.png" type="image/png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
