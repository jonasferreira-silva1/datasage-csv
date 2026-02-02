"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(100,200,180,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(100,200,180,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-chart-2/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-sm text-primary font-medium">
              Ferramenta gratuita
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="text-foreground">Análise de</span>
            <br />
            <span className="text-primary">Dados</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Envie qualquer arquivo CSV e receba{" "}
            <span className="text-primary font-medium">tabela dos dados</span>,
            <span className="text-primary font-medium">
              {" "}
              gráficos automáticos
            </span>{" "}
            e{" "}
            <span className="text-primary font-medium">
              resumo em linguagem simples
            </span>
            . Análise exploratória para qualquer tipo de dado.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
              asChild
            >
              <a href="#upload">
                <ChevronDown className="w-4 h-4" />
                Comecar Analise
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 border-border hover:bg-secondary bg-transparent"
              asChild
            >
              <a
                href="https://github.com/jonasferreira-silva1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4" />
                Ver Projeto
              </a>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="gap-2 hover:bg-secondary"
              asChild
            >
              <a
                href="https://www.linkedin.com/in/jonas-silva01/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="w-4 h-4" />
                Autor
              </a>
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
            {[
              { value: "CSV", label: "Qualquer dado" },
              { value: "Tabela", label: "Dados em colunas" },
              { value: "Gráficos", label: "Visualizações" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
}
