import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Label } from '@/components/ui/label.jsx'
import { 
  Shield, 
  Heart, 
  Users, 
  Award, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X,
  CheckCircle,
  Star,
  ArrowRight,
  Clock,
  TrendingUp
} from 'lucide-react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    assunto: '',
    mensagem: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aqui seria implementada a lógica de envio do formulário
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.')
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      assunto: '',
      mensagem: ''
    })
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-red-600 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Del Nunes</h1>
                <p className="text-sm text-gray-600">Seguros</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('institucional')}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                Institucional
              </button>
              <button 
                onClick={() => scrollToSection('produtos')}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                Produtos
              </button>
              <button 
                onClick={() => scrollToSection('utilidade')}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                Utilidade
              </button>
              <button 
                onClick={() => scrollToSection('contato')}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                Contato
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col space-y-3">
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('institucional')}
                  className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
                >
                  Institucional
                </button>
                <button 
                  onClick={() => scrollToSection('produtos')}
                  className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
                >
                  Produtos
                </button>
                <button 
                  onClick={() => scrollToSection('utilidade')}
                  className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
                >
                  Utilidade
                </button>
                <button 
                  onClick={() => scrollToSection('contato')}
                  className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
                >
                  Contato
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Protegendo o que é mais importante para você
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Há mais de 16 anos oferecendo soluções em seguros com atendimento personalizado e profissionais qualificados
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100"
              onClick={() => scrollToSection('contato')}
            >
              Solicitar Cotação
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-blue-600"
              onClick={() => scrollToSection('produtos')}
            >
              Nossos Produtos
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Por que escolher a Del Nunes?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferecemos um atendimento diferenciado com foco na sua necessidade
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Atendimento</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  100% personalizado para você se sentir à vontade
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-xl">Profissionais</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Altamente treinados e qualificados para melhor lhe atender
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Diversidade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Em opções de seguros que se encaixam de acordo com sua necessidade
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-yellow-600" />
                </div>
                <CardTitle className="text-xl">Credibilidade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  E confiança que só a Del Nunes oferece há mais de uma década
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Institutional Section */}
      <section id="institucional" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Você em primeiro lugar
              </h2>
              <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">A Del Nunes</h3>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Atuamos no mercado segurador há mais de 16 anos oferecendo proteção para você, 
                    sua empresa e sua família, contando com profissionais altamente qualificados e 
                    grandes parceiros no segmento de seguros, tendo em carteira mais de 75 mil vidas seguradas.
                  </p>
                  <p>
                    Temos a missão de levar um atendimento diferenciado a todos os nossos clientes, 
                    e entendemos que cada um deles tem uma necessidade e expectativa diferente e por 
                    isso nos adaptamos a cada um para melhor atender.
                  </p>
                  <p>
                    Estaremos à sua disposição caso precise de um atendimento especializado, 
                    caso tenha alguma dúvida ou deseje receber uma cotação. Será um prazer poder atendê-lo!
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">16+ Anos</h4>
                    <p className="text-gray-600">de experiência no mercado</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">75+ Mil</h4>
                    <p className="text-gray-600">vidas seguradas</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Qualidade</h4>
                    <p className="text-gray-600">profissionais qualificados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produtos" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Nossos Produtos
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Temos uma variedade de seguros que possibilitam ao nosso cliente escolher a melhor opção, 
              sempre de acordo com as condições financeiras, expectativas de futuro e manutenção da 
              segurança em qualquer tempo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-red-600" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">Seguro Saúde</CardTitle>
                    <CardDescription>Cuidando da sua saúde e bem-estar</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Bem estar é fundamental! Por isto cuidar da sua saúde, daqueles que ama e deixar 
                  a todos protegidos na sua ausência é promover também o bem estar.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Atendimento médico sem burocracia
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Extensa rede credenciada
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Assistência 24 horas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Atendimento ágil e qualificado
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <Shield className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">Seguro de Vida</CardTitle>
                    <CardDescription>Protegendo o que é mais importante</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Desde o momento em que nascemos estamos permanentemente expostos a inúmeros riscos, 
                  são problemas de saúde, perdas financeiras e até acidentes e eventos fatais.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Cobertura individual e empresarial
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Diversas opções de cobertura
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Proteção para sua família
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Planos personalizados
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              onClick={() => scrollToSection('contato')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Solicitar Cotação
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Utility Section */}
      <section id="utilidade" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Links Úteis
            </h2>
            <p className="text-lg text-gray-600">
              Acesso rápido aos principais órgãos reguladores e serviços
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-2">ANS</h3>
                <p className="text-sm text-gray-600 mb-4">Agência Nacional de Saúde Suplementar</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => window.open('https://www.ans.gov.br', '_blank')}
                  className="w-full"
                >
                  Acessar
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-2">SUSEP</h3>
                <p className="text-sm text-gray-600 mb-4">Superintendência de Seguros Privados</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => window.open('https://www.susep.gov.br', '_blank')}
                  className="w-full"
                >
                  Acessar
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-2">SSP-SP</h3>
                <p className="text-sm text-gray-600 mb-4">Secretaria de Segurança Pública de SP</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => window.open('https://www.ssp.sp.gov.br', '_blank')}
                  className="w-full"
                >
                  Acessar
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-2">Fazenda SP</h3>
                <p className="text-sm text-gray-600 mb-4">Secretaria da Fazenda de São Paulo</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => window.open('https://www.fazenda.sp.gov.br', '_blank')}
                  className="w-full"
                >
                  Acessar
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Entre em Contato
            </h2>
            <p className="text-lg text-gray-600">
              Solicite uma cotação, tire dúvidas ou dê sugestões. Entraremos em contato o mais rápido possível.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Informações de Contato</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Endereço</h4>
                    <p className="text-gray-600">
                      Rua Major Sertório, 200, Conjunto 201<br />
                      Vila Buarque – São Paulo – SP<br />
                      CEP 01222-000
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Telefones</h4>
                    <p className="text-gray-600">
                      (11) 3159-1414<br />
                      (11) 3159-3150
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">E-mail</h4>
                    <p className="text-gray-600">contato@delnunesseguros.com.br</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Envie sua Mensagem</CardTitle>
                <CardDescription>
                  Preencha o formulário abaixo e entraremos em contato
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="nome">Nome *</Label>
                    <Input
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      required
                      placeholder="Seu nome completo"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">E-mail *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input
                      id="telefone"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleInputChange}
                      placeholder="(11) 99999-9999"
                    />
                  </div>

                  <div>
                    <Label htmlFor="assunto">Assunto *</Label>
                    <Input
                      id="assunto"
                      name="assunto"
                      value={formData.assunto}
                      onChange={handleInputChange}
                      required
                      placeholder="Assunto da sua mensagem"
                    />
                  </div>

                  <div>
                    <Label htmlFor="mensagem">Mensagem *</Label>
                    <Textarea
                      id="mensagem"
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleInputChange}
                      required
                      placeholder="Descreva sua necessidade ou dúvida"
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    Enviar Mensagem
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-red-600 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Del Nunes Seguros</h3>
                </div>
              </div>
              <p className="text-gray-300">
                Corretora e Consultoria de Seguros com mais de 16 anos de experiência, 
                oferecendo proteção e tranquilidade para você e sua família.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => scrollToSection('home')}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('institucional')}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Institucional
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('produtos')}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Produtos
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('contato')}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Contato
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-gray-300">
                <p className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  (11) 3159-1414 / (11) 3159-3150
                </p>
                <p className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  contato@delnunesseguros.com.br
                </p>
                <p className="flex items-start">
                  <MapPin className="w-4 h-4 mr-2 mt-1" />
                  Rua Major Sertório, 200, Conjunto 201<br />
                  Vila Buarque – São Paulo – SP
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Del Nunes Seguros. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="bg-green-500 hover:bg-green-600 rounded-full w-14 h-14 shadow-lg"
          onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
          </svg>
        </Button>
      </div>
    </div>
  )
}

export default App

