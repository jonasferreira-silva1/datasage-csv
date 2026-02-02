"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Upload,
  BarChart3, 
  FileText, 
  Zap,
  Github,
  Linkedin,
  Mail,
  ChevronRight,
  CheckCircle2
} from "lucide-react"

const howItWorks = [
  { 
    step: 1, 
    icon: Upload, 
    title: "Envie seu CSV", 
    desc: "Faca upload do arquivo com seus dados de vendas. Suportamos colunas como data, produto, quantidade, preco e cliente." 
  },
  { 
    step: 2, 
    icon: Zap, 
    title: "Processamento Automatico", 
    desc: "Nosso sistema analisa automaticamente seus dados, calculando metricas e identificando padroes." 
  },
  { 
    step: 3, 
    icon: BarChart3, 
    title: "Visualize os Graficos", 
    desc: "Graficos interativos mostram evolucao de vendas, produtos mais vendidos, melhores dias e top clientes." 
  },
  { 
    step: 4, 
    icon: FileText, 
    title: "Exporte o Relatorio", 
    desc: "Baixe um relatorio completo com todas as analises e recomendacoes personalizadas." 
  },
]

const features = [
  "Analise de faturamento total e ticket medio",
  "Identificacao do produto mais vendido",
  "Ranking de produtos por receita",
  "Vendas por dia da semana",
  "Taxa de retencao de clientes",
  "Top 10 clientes por valor gasto",
  "Evolucao temporal das vendas",
  "Insights automaticos com recomendacoes"
]

export function ProjectSection() {
  return (
    <section className="py-24 px-6 relative bg-secondary/20" id="projeto">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Como Funciona
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Analise Completa em<br />
            <span className="text-primary">4 Passos Simples</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Transforme seus dados de vendas em insights acionaveis sem precisar 
            de conhecimento tecnico. E rapido, facil e gratuito.
          </p>
        </div>

        {/* How it works */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {howItWorks.map((item) => (
            <Card key={item.step} className="bg-card border-border relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="absolute top-4 right-4 text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                {item.step}
              </div>
              <CardContent className="p-6 pt-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features and About */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Features */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <ChevronRight className="w-5 h-5 text-primary" />
                O que Voce Recebe
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* About the creator */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <ChevronRight className="w-5 h-5 text-primary" />
                Sobre o Projeto
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Esta ferramenta foi desenvolvida como parte de um projeto de analise de dados 
                para demonstrar como Python, Pandas e visualizacao de dados podem transformar 
                informacoes brutas em insights estrategicos para negocios.
              </p>
              
              <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                <p className="font-medium text-foreground mb-1">Desenvolvido por Jonas Silva</p>
                <p className="text-sm text-muted-foreground mb-4">Analista de Dados Junior</p>
                
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" className="gap-2 border-border hover:bg-secondary bg-transparent" asChild>
                    <a href="https://github.com/jonasferreira-silva1" target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" className="gap-2 border-border hover:bg-secondary bg-transparent" asChild>
                    <a href="https://www.linkedin.com/in/jonas-silva01/" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" className="gap-2 border-border hover:bg-secondary bg-transparent" asChild>
                    <a href="mailto:jonas.fsilva1@hotmail.com">
                      <Mail className="w-4 h-4" />
                      Email
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
