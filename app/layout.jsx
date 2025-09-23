// app/layout.jsx
import './globals.css';
import Footer from '@/components/Footer';
import Providers from './providers';

export const metadata = {
  title: 'Broom Marketplace',
  description: 'Marketplace demo powered by Next.js + Tailwind',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        {/* ❌ Jangan load Pi SDK di sini, sudah dihandle di PiContext.js */}
      </head>

      <body className="min-h-screen text-white bg-slate-900 flex flex-col">
        <Providers>
          <div className="flex-grow">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
