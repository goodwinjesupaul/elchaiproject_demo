import "../globals.css";
import Header from "./components/Header";
import { Kantumruy_Pro } from "next/font/google";

import { getDictionaryGeneral } from "./dictionaries";
import Script from "next/script";
import { headers } from "next/headers";
import localFont from 'next/font/local'
import Footer from "./components/Footer";
const grotesk = localFont({
  src: [
    {
      path: '../fonts/ClashGrotesk-Extralight.woff2',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../fonts/ClashGrotesk-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../fonts/ClashGrotesk-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/ClashGrotesk-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/ClashGrotesk-Semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../fonts/ClashGrotesk-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    // {
    //   path: '../../public/fonts/ClashGrotesk-Variable.woff2',
    // },
  ],
})
const kantumruyPro = Kantumruy_Pro({
  subsets: ["latin"],
  variable: '--font-kantumruy-pro',
});

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryGeneral(lang);
  const authorization = (await headers()).get("referer");
  // console.log("url", authorization);
  return {
    title: dict.seo.title,
    description: dict.seo.metadescription,
    favicon: dict.header.faviconPath,
    alternates: {
      canonical:
        dict.seo.linkcanonical === "current"
          ? authorization
          : dict.seo.linkcanonical,
    },
    icons: {
      icon: {
        url: dict.header.faviconPath,
        href: dict.header.faviconPath,
      }
    },
    openGraph: {
      title: dict.seo.metaogtitle,
      type: "website",
      url:
        dict.seo.metaogurl === "current" ? authorization : dict.seo.metaogurl,
      description: dict.seo.metaogdescription,
      images: [dict.seo.metaogimage],
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const dict = await getDictionaryGeneral(lang); // en
 
  // console.log("general", dict)
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body className={`${grotesk.className} ${kantumruyPro.className} antialiased `}>
        {/* Google Tag Manager */}
        {dict?.googletag && (
          <Script
            id="gtm-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${dict.googletag}');
              `,
            }}
          />
        )}

        <Header dict={dict.header} />
        {children}
        {/* Footer removed from explore-nft page to eliminate white area */}
      </body>
    </html>
  );
}
