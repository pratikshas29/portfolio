import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Pratiksha Shitole - UI/UX Frontend & Mobile App Developer',
  description: 'UI/UX Frontend & Mobile App Developer passionate about creating seamless, user-centered designs. Seeking opportunities to build intuitive digital experiences that solve real user problems.',
  keywords: 'UI/UX Developer, Frontend Developer, Mobile App Developer, React.js, React Native, TypeScript, User Experience, User Interface Design',
  authors: [{ name: 'Pratiksha Shitole' }],
  creator: 'Pratiksha Shitole',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pratikshashitole.dev',
    title: 'Pratiksha Shitole - UI/UX Frontend & Mobile App Developer',
    description: 'UI/UX Frontend & Mobile App Developer passionate about creating seamless, user-centered designs and solving real user problems.',
    siteName: 'Pratiksha Shitole Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pratiksha Shitole - UI/UX Frontend & Mobile App Developer',
    description: 'UI/UX Frontend & Mobile App Developer passionate about creating seamless, user-centered designs and solving real user problems.',
    creator: '@pratikshashitole',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}