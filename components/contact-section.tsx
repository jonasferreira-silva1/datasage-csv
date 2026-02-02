"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Github, Linkedin, MessageCircle, ArrowUpRight, Send } from "lucide-react"

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/jonasferreira-silva1",
    username: "@jonasferreira-silva1",
    description: "Veja meus projetos e contribuicoes",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jonas-silva01/",
    username: "Jonas Silva",
    description: "Conecte-se profissionalmente",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:jonas.fsilva1@hotmail.com",
    username: "jonas.fsilva1@hotmail.com",
    description: "Entre em contato diretamente",
  },
]

export function ContactSection() {
  return (
    <section className="py-24 px-6" id="contato">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            <MessageCircle className="w-3 h-3 mr-1" />
            Contato
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Vamos <span className="text-primary">Conversar?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Estou aberto a oportunidades como Analista de Dados Junior. 
            Ficarei feliz em discutir como posso agregar valor ao seu time.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {socialLinks.map((link, i) => (
            <Card 
              key={i} 
              className="bg-card border-border group hover:border-primary/30 transition-all duration-300 cursor-pointer"
            >
              <CardContent className="p-6 text-center">
                <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                  <link.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {link.label}
                </h3>
                <p className="text-primary text-sm font-medium mb-2">
                  {link.username}
                </p>
                <p className="text-muted-foreground text-sm">
                  {link.description}
                </p>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground mx-auto mt-4 group-hover:text-primary transition-colors" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <Card className="bg-card border-border overflow-hidden">
          <CardContent className="p-0">
            <div className="relative p-8 md:p-12 text-center">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(100,200,180,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(100,200,180,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
              
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Pronto para transformar dados em resultados?
                </h3>
                <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                  Se voce esta procurando um profissional dedicado e apaixonado por dados, 
                  vamos conversar sobre como posso contribuir para sua equipe.
                </p>
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <Send className="w-4 h-4" />
                  Enviar Mensagem
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
