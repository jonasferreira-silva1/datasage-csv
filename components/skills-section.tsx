"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Database, BarChart, Brain, GitBranch, Layers } from "lucide-react"

const skillCategories = [
  {
    icon: Code2,
    title: "Linguagens",
    skills: ["Python", "SQL", "R"],
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Database,
    title: "Banco de Dados",
    skills: ["PostgreSQL", "MySQL", "SQLite"],
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    icon: BarChart,
    title: "Visualizacao",
    skills: ["Power BI", "Tableau", "Matplotlib", "Seaborn"],
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: Layers,
    title: "Bibliotecas",
    skills: ["Pandas", "NumPy", "Scikit-learn"],
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
  {
    icon: GitBranch,
    title: "Ferramentas",
    skills: ["Git", "GitHub", "Jupyter", "VS Code"],
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
  },
  {
    icon: Brain,
    title: "Conceitos",
    skills: ["EDA", "ETL", "Machine Learning", "Estatistica"],
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
]

export function SkillsSection() {
  return (
    <section className="py-24 px-6 bg-secondary/20" id="skills">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            <Code2 className="w-3 h-3 mr-1" />
            Stack Tecnica
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Habilidades <span className="text-primary">Tecnicas</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Ferramentas e tecnologias que utilizo para transformar dados 
            em decisoes estrategicas.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <Card 
              key={i} 
              className="bg-card border-border group hover:border-primary/30 transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className={`inline-flex p-3 rounded-xl ${category.bgColor} mb-4`}>
                  <category.icon className={`w-6 h-6 ${category.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
