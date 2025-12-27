'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Botão Hambúrguer */}
      <button
        className="md:hidden"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menu"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Menu Mobile Overlay */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 md:hidden">
            <div className="flex flex-col p-6">
              <button
                onClick={() => setIsOpen(false)}
                className="self-end mb-8"
              >
                <X className="w-6 h-6" />
              </button>
              
              <nav className="flex flex-col gap-4">
                <Link
                  href="/"
                  className="text-lg hover:text-primary py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Início
                </Link>
                <Link
                  href="/imoveis"
                  className="text-lg hover:text-primary py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Imóveis
                </Link>
                <Link
                  href="/contato"
                  className="text-lg hover:text-primary py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Contato
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setIsOpen(false)}
                >
                  <Button variant="outline" className="w-full mt-4">
                    Painel Admin
                  </Button>
                </Link>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  )
}
