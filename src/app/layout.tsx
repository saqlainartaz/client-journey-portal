import type { Metadata } from 'next';
import {
  Anton,
  Archivo,
  Archivo_Narrow,
  Manrope,
  Cormorant_Garamond,
  JetBrains_Mono,
} from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const anton = Anton({
  variable: '--next-font-display',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const archivo = Archivo({
  variable: '--next-font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const archivoNarrow = Archivo_Narrow({
  variable: '--next-font-narrow',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const manrope = Manrope({
  variable: '--next-font-manrope',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  variable: '--next-font-serif',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--next-font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Inside Success — Client Portal',
  description: 'Your cinematic client journey at Inside Success TV.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontClasses = [
    anton.variable,
    archivo.variable,
    archivoNarrow.variable,
    manrope.variable,
    cormorant.variable,
    jetbrainsMono.variable,
  ].join(' ');

  return (
    <html lang="en" className={fontClasses}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
