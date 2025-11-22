"use client"

import {useEffect, useState} from "react"
import { Menu, X, Moon, Sun } from "lucide-react"
import AppLogo from "../components/app-logo"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const isDarkMode = localStorage.getItem("darkMode") === "true"
    setIsDark(isDarkMode)
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !isDark
    setIsDark(newDarkMode)
    localStorage.setItem("darkMode", String(newDarkMode))
    if (newDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
       <Link href="/">
         <AppLogo />
       </Link>
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <Link href="/services" className="text-md hover:text-primary transition font-semibold">
            Services
          </Link>
          <Link href="/about" className="text-md hover:text-primary transition font-semibold">
            About
          </Link>
          <Link href="/blogs" className="text-md hover:text-primary transition font-semibold">
            Blogs
          </Link>
          <Link href="/analysis" className="text-sm hover:text-primary transition font-semibold">
              Analysis
            </Link>
          <Link href="/careers" className="text-md hover:text-primary transition font-semibold">
            Careers
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 hover:bg-muted rounded-lg transition"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="hidden sm:inline-block px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:opacity-90 transition">
            Get Started
          </button>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-muted rounded-lg transition">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 py-4 space-y-3">
            <Link href="/services" className="block text-sm hover:text-primary transition py-2">
              Services
            </Link>
            <Link href="/about" className="block text-sm hover:text-primary transition py-2">
              About
            </Link>
            <Link href="/blogs" className="block text-sm hover:text-primary transition py-2">
              Blogs
            </Link>
            <Link href="/analysis" className="block text-sm hover:text-primary transition py-2">
              Analysis
            </Link>
            <Link href="/careers" className="block text-sm hover:text-primary transition py-2">
              Careers
            </Link>

            <button className="w-full px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:opacity-90 transition">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
