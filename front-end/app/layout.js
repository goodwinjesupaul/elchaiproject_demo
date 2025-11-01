import localFont from 'next/font/local'
import "./globals.css";
import { Kantumruy_Pro } from "next/font/google";

const kantumruyPro = Kantumruy_Pro({
  subsets: ["latin"],
  variable: '--font-kantumruy-pro',
});
const grotesk = localFont({
  src: [
    {
      path: './fonts/ClashGrotesk-Extralight.woff2',
      weight: '200',
      style: 'normal',
    },
    {
      path: '/fonts/ClashGrotesk-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/ClashGrotesk-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/ClashGrotesk-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/ClashGrotesk-Semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: './fonts/ClashGrotesk-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/ClashGrotesk-Variable.woff2',
    },
  ],
  variable: '--font-grotesk',
})

export const metadata = {
  title: "The Universe Eye - Digital Marketplace",
  description: "The Universe Eye - Digital Marketplace",
};

export default async function RootLayout({ children }) {
  
  return (
    <html>
      <body
        className={`${grotesk.className} ${kantumruyPro.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
