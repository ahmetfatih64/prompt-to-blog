import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
  render() {
    return (
      <Html lang="tr">
        <Head />
        <body>
          {/* Fallback: if Next.js client scripts fail to run, unhide body to avoid blank screen */}
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(){
                  try {
                    var fouc = document.querySelector('style[data-next-hide-fouc]');
                    if (fouc && /display\s*:\s*none/.test(fouc.textContent || '')) {
                      fouc.parentNode && fouc.parentNode.removeChild(fouc);
                      document.body.style.display = 'block';
                    }
                  } catch(e) {}
                })();
              `,
            }}
          />
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;




