import type { Metadata } from "next";
import { BackgroundGrid } from '../components/BackgroundGrid';
import MouseMoveEffect from '../components/MouseMoveEffect';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import "../styles/index.css";
import { Fragment } from 'react';

export const metadata: Metadata = {
  title: "Zen Games",
  description: "Zenthos Official Website",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <Fragment>
      <div className="fixed inset-0 w-full h-full overflow-hidden -z-10">
        <BackgroundGrid
          direction="diagonal"
          speed={0.15}
          squareSize={50}
          borderColor="#c9a86a14"
        />
        {/* Crimson glow at the top and a vignette to keep attention on the content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(143,22,32,0.3),transparent_70%),radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.85))]"
        />
      </div>
      <MouseMoveEffect />
      <div className="z-10 min-h-screen">
        <NavBar className='pt-8 pb-4' />
        {children}
        <Footer />
      </div>
    </Fragment>
  );
}
