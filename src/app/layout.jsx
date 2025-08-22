import './globals.css';
import Header from '@/shared/ui/layout/Header.jsx';
import Footer from '@/shared/ui/layout/Footer.jsx';

export const metadata = {
  title: 'Related Target Store',
  description: 'Next.js App Router playground for targets'
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
