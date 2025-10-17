"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-3xl font-bold text-primary">ABC</h1>
            <span className="ml-2 text-sm text-muted-foreground">HOTEL</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              Giới Thiệu
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition-colors">
              Dịch Vụ
            </a>
            <a href="#rooms" className="text-foreground hover:text-primary transition-colors">
              Phòng
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Liên Hệ
            </a>
          </nav>

          {/* CTA Button */}
          <button className="hidden md:block bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-accent transition-colors">
            Đặt Phòng
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              Giới Thiệu
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition-colors">
              Dịch Vụ
            </a>
            <a href="#rooms" className="text-foreground hover:text-primary transition-colors">
              Phòng
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Liên Hệ
            </a>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-accent transition-colors w-full">
              Đặt Phòng
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
