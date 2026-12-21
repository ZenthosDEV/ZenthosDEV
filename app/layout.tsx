import { roboto } from './fonts/fonts';
import PageLoader from './components/PageLoader';
import SnowEffect from './components/SnowEffect';
import BackToTop from './components/BackToTop';

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className='dark'>
      <body className={`${roboto.variable} relative antialiased`}>
        {children}
        <BackToTop />
        <SnowEffect />
        <PageLoader />
        <noscript>
          <style>{'[data-page-loader] { display: none !important; }'}</style>
        </noscript>
      </body>
    </html>
  );
}
