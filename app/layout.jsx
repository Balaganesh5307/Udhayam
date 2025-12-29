import { Cinzel, Lato } from 'next/font/google'
import './globals.css'

const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' })
const lato = Lato({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-lato' })

export const metadata = {
  title: "UDHAYAM '26",
  description: 'Kalaignarkarunanethi Institute of Technology',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${lato.variable}`}>{children}</body>
    </html>
  );
}