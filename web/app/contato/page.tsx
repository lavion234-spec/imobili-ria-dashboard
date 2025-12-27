'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { MobileMenu } from '@/components/mobile-menu'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { useState } from 'react'

export default function ContatoPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulação de envio (em produção, conectar com a API)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setForm({ name: '', email: '', phone: '', message: '' })
      
      setTimeout(() => setSuccess(false), 5000)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            Imobiliária Premium
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="hover:text-primary">
              Início
            </Link>
            <Link href="/imoveis" className="hover:text-primary">
              Imóveis
            </Link>
            <Link href="/contato" className="text-primary font-semibold">
              Contato
            </Link>
            <Link href="/admin">
              <Button variant="outline" size="sm">
                Painel Admin
              </Button>
            </Link>
          </nav>
          <MobileMenu />
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Título */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Entre em Contato</h1>
          <p className="text-gray-600 text-lg">
            Estamos aqui para ajudar você a encontrar o imóvel perfeito
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Informações de Contato */}
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Nossas Informações</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Telefone</h3>
                    <p className="text-gray-600">(11) 3000-0000</p>
                    <p className="text-gray-600">(11) 99999-9999</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">E-mail</h3>
                    <p className="text-gray-600">contato@imobiliariapremium.com.br</p>
                    <p className="text-gray-600">vendas@imobiliariapremium.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Endereço</h3>
                    <p className="text-gray-600">Av. Paulista, 1000 - Sala 200</p>
                    <p className="text-gray-600">Bela Vista, São Paulo - SP</p>
                    <p className="text-gray-600">CEP: 01310-100</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Horário de Atendimento</h3>
                    <p className="text-gray-600">Segunda a Sexta: 9h às 18h</p>
                    <p className="text-gray-600">Sábado: 9h às 13h</p>
                    <p className="text-gray-600">Domingo: Fechado</p>
                  </div>
                </div>
              </div>

              {/* Redes Sociais */}
              <div className="mt-8 pt-6 border-t">
                <h3 className="font-semibold mb-4">Siga-nos nas redes</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
                    <span className="text-sm font-semibold">fb</span>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
                    <span className="text-sm font-semibold">ig</span>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
                    <span className="text-sm font-semibold">in</span>
                  </a>
                </div>
              </div>
            </Card>

            {/* Mapa */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Localização</h2>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <MapPin className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Estamos localizados no coração da Av. Paulista, com fácil acesso por metrô e ônibus.
              </p>
            </Card>
          </div>

          {/* Formulário de Contato */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">Envie sua Mensagem</h2>
            
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-semibold">✓ Mensagem enviada com sucesso!</p>
                <p className="text-green-700 text-sm mt-1">Entraremos em contato em breve.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Nome Completo *</Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <Label htmlFor="email">E-mail *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <Label htmlFor="phone">Telefone *</Label>
                <Input
                  id="phone"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div>
                <Label htmlFor="message">Mensagem *</Label>
                <textarea
                  id="message"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Como podemos ajudar?"
                  className="w-full min-h-32 px-3 py-2 rounded-md border border-input bg-background text-sm"
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={loading}
              >
                {loading ? (
                  'Enviando...'
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Mensagem
                  </>
                )}
              </Button>

              <p className="text-sm text-gray-600 text-center">
                * Campos obrigatórios
              </p>
            </form>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Imobiliária Premium</h3>
              <p className="text-gray-400">
                Os melhores imóveis de São Paulo
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/imoveis" className="text-gray-400 hover:text-white">
                    Imóveis
                  </Link>
                </li>
                <li>
                  <Link href="/contato" className="text-gray-400 hover:text-white">
                    Contato
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li>(11) 3000-0000</li>
                <li>contato@imobiliariapremium.com.br</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Endereço</h4>
              <p className="text-gray-400">
                Av. Paulista, 1000<br />
                São Paulo - SP
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Imobiliária Premium. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
