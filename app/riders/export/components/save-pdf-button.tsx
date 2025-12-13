import React, { FC, useState } from 'react';

const SavePdfButton: FC<{ contentHtml: string }> = ({ contentHtml }) => {
  const [isPdfLoading, setIsPdfLoading] = useState(false);

  //

  const pageHtml = `
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Arsenal:ital,wght@0,400;0,700;1,400;1,700&family=IBM+Plex+Mono&display=swap" rel="stylesheet">

      <style media="print">
          /* Example of a basic CSS Reset */
        html, body, div, span, applet, object, iframe,
        h1, h2, h3, h4, h5, h6, p, blockquote, pre,
        a, abbr, acronym, address, big, cite, code,
        del, dfn, em, img, ins, kbd, q, s, samp,
        small, strike, strong, sub, sup, tt, var,
        b, u, i, center,
        /*dl, dt, dd, ol, ul, li,*/
        fieldset, form, label, legend,
        table, caption, tbody, tfoot, thead, tr, th, td,
        article, aside, canvas, details, embed, 
        figure, figcaption, footer, header, hgroup, 
        menu, nav, output, ruby, section, summary,
        time, mark, audio, video {
            margin: 0;
            padding: 0;
            border: 0;
            /*font-size: 100%;*/
            /*font: inherit;*/
            vertical-align: baseline;
        }
        /* HTML5 display-role reset for older browsers */
        article, aside, details, figcaption, figure, 
        footer, header, hgroup, menu, nav, section {
            display: block;
        }
        blockquote, q {
            quotes: none;
        }
        blockquote:before, blockquote:after,
        q:before, q:after {
            content: '';
            content: none;
        }
        table {
            border-collapse: collapse;
            border-spacing: 0;
        }
        
        /* My styles */
        
        @page {
          margin: 50px 40px;
        }

        body {
          font-family: "Arsenal", sans-serif;
          font-size: 19px;
        }
        
        h1 {
          margin: 1rem auto;
          font-size: 32px;
        }
        
        h3 {
          font-size: 22px;
        }
        
        h4 {
          margin-top: 1rem;
        }
      </style>
    </head>
    <body>
      ${contentHtml}
    </body>
  `;

  const generatePdf = async () => {
    setIsPdfLoading(true);

    const file = await printToFileAsync({
      html: pageHtml,
      base64: false,
      height: 792, // 792 default
      width: 612, // 612 default
    });
    await shareAsync(file.uri, { UTI: '.pdf', mimeType: 'application/pdf' });

    setIsPdfLoading(false);
  };

  return (
    <Button minW={150} onPress={generatePdf} isLoading={isPdfLoading}>
      {locale(txts.DOWNLOAD_PDF)}
    </Button>
  );
};

export default SavePdfButton;
