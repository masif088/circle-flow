import "@/lib/firebase";
import { ToastContainer } from "react-toastify";
import NoSsr from "@/utils/NoSsr";
import "../index.scss";
import { I18nProvider } from "./i18n/i18n-context";
import { detectLanguage } from "./i18n/Server";
import Providers from "./MainProvider";
import { Roboto, Rubik } from "next/font/google";
import { getServerSession } from "next-auth";
import { authoption } from "./api/auth/[...nextauth]/authOption";
import SessionWrapper from "@/components/shared/SessionWrapper";

const roboto = Roboto({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

const rubik = Rubik({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rubik",
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lng = await detectLanguage();
  const session = await getServerSession(authoption);

  return (
    <I18nProvider language={lng}>
      <html suppressHydrationWarning>
        <head>
          <title>Default Dashboard | Cuba - Premium Admin Template By Pixelstrap</title>
          <link rel="icon" href="../assets/images/favicon.png" type="image/x-icon" />
          <link rel="shortcut icon" href="../assets/images/favicon.png" type="image/x-icon" />
        </head>
        <body suppressHydrationWarning={true} className={`${roboto.variable} ${rubik.variable}`}>
          <SessionWrapper session={session}>
            <NoSsr>
              <ToastContainer />
              <Providers>{children}</Providers>
            </NoSsr>
          </SessionWrapper>
        </body>
      </html>
    </I18nProvider>
  );
}
