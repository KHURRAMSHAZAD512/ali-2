import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ThemeWrapper from "@/components/ThemeWrapper"

export const metadata = {
  title: "Nexora — Business Consulting",
  description: "Nexora provides premium business consulting and strategy services.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
        <ThemeWrapper>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeWrapper>
      </body>
    </html>
  )
}
