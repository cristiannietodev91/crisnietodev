import "../globals.css";
import Script from "next/script";
import { Exo_2 } from "next/font/google";
import styles from "./layout.module.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import { Metadata } from "next";
import { NextSSRInjectStyle } from "@cristian.nieto.dev/cs-forms";
import ProfileImageContainer from "@/components/container/ProfileImageContainer";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/locale";
import { MessagesProvider } from "@/lib/messages-context";

const exo2 = Exo_2({ subsets: ["latin"], variable: "--font-exo2" });

type Props = {
  children: React.ReactNode;
  params: { lang: string };
};

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }];
}

export function generateMetadata({ params }: Props): Metadata {
  if (!isLocale(params.lang)) {
    return {};
  }
  const messages = getDictionary(params.lang);
  return {
    title: messages.meta.title,
    description: messages.meta.description,
    verification: {
      google: "_zmnW7eLhbxrhkxBaUzs6boWBnesR8dBs0RUZaO7CAc",
    },
  };
}

export default function RootLayout({ children, params }: Props) {
  if (!isLocale(params.lang)) {
    notFound();
  }
  const locale: Locale = params.lang;
  const messages = getDictionary(locale);

  const setInitialTheme = `
    function getResolvedTheme() {
      var stored = window.localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches
                ? 'dark'
                : 'light'
    }

    function getViewPortHeight() {
      let vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', \`\${vh}px\`);
      
    }
    var theme = getResolvedTheme();
    document.body.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    getViewPortHeight();
  `;

  return (
    <html lang={locale}>
      <body className={exo2.className}>
        <NextSSRInjectStyle />
        <script dangerouslySetInnerHTML={{ __html: setInitialTheme }} />
        <MessagesProvider locale={locale} messages={messages}>
          <Header></Header>
          <main className={styles.main}>{children}</main>
          <footer className={styles.main}>
            <Footer></Footer>
          </footer>
          <ProfileImageContainer></ProfileImageContainer>
        </MessagesProvider>
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GOOGLE_GTM}" height="0" width="0" style="display: none; visibility: hidden;"></iframe>`,
          }}
        />
      </body>
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GOOGLE_GTM}');
        `}
      </Script>
    </html>
  );
}
