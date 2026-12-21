import { roboto } from './fonts/fonts';
import PageLoader from './components/PageLoader';

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className='dark'>
      <body className={`${roboto.variable} relative antialiased`}>
        {children}
        <PageLoader />
        <noscript>
          <style>{'[data-page-loader] { display: none !important; }'}</style>
        </noscript>
      </body>
    </html>
  );
}
