import { roboto } from './fonts/fonts';
import PageLoader from './components/PageLoader';
import SnowEffect from './components/SnowEffect';

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className='dark'>
      <body className={`${roboto.variable} relative antialiased`}>
        {children}
        <SnowEffect />
        <PageLoader />
        <noscript>
          <style>{'[data-page-loader] { display: none !important; }'}</style>
        </noscript>
      </body>
    </html>
  );
}
