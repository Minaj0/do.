import { Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Toaster } from "sonner";
import { TodosProvider } from "@/lib/TodosContext";
import ThemeProvider from "@/components/ui/theme-provider";
import Footer from "@/components/Footer";


const mono = Share_Tech_Mono({
  weight: '400',
  variable: '--font-share-tech-mono',
  subsets: ['latin']
});

export const metadata = {
  title: "your tasks",
  icons: {
    icon: '/do.svg'
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${mono.variable} antialiased h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <TodosProvider>
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer className='mt-auto'/>
            <Toaster position="top-center" richColors/>
          </TodosProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
