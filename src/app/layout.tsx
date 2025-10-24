import { head } from "framer-motion/client";
import "./globals.css";
import { Oleo_Script } from 'next/font/google'

const oleo = Oleo_Script({
  subsets: ['latin'],
  weight: ['400', '700'], // acum poți folosi atât 400 cât și 700
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
  
    <html lang="ro" className={oleo.className} >
      <body
       
      >
        {children}
      </body>
    </html>
  );
}
