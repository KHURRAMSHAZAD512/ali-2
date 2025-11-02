"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

export default function Navbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Team", href: "/team" },
    { name: "Contact", href: "/contact" }
  ]

  if (!mounted) return null
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-[#031425]/80 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-extrabold bg-clip-text text-transparent gradient-animated bg-gradient-to-r from-[#0B5FFF] to-[#00C2FF]">
          Nexora
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => {
            const active = pathname === l.href
            return (
              <Link key={l.href} href={l.href} className={`relative font-medium transition-all ${active ? "text-transparent bg-clip-text bg-gradient-to-r from-[#0B5FFF] to-[#7B61FF]" : "text-gray-700 dark:text-gray-200 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#7B61FF] hover:to-[#00C2FF]"}`}>
                {l.name}
                <span className={`absolute left-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#7B61FF] to-[#00C2FF] transition-all ${active ? "w-full" : "w-0 group-hover:w-full"}`}/>
              </Link>
            )
          })}
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="ml-4 p-2 rounded-full bg-gray-100 dark:bg-gray-800">
            {theme === "dark" ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
          </button>
        </div>

        {/* mobile placeholder */}
        <div className="md:hidden flex items-center gap-3">
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="p-2 rounded-full bg-gray-100 dark:bg-gray-800">
            {theme === "dark" ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
          </button>
        </div>
      </div>
    </nav>
  )
}
