import Document, { Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <link
            href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&display=swap"
            rel="stylesheet"
          />
          <meta
            name="description"
            content="An electrifying tribute to 90s battle anime with kinetic energy and cinematic grain."
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
