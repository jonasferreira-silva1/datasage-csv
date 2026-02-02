"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useData } from "@/lib/data-context";
import { AlertTriangle } from "lucide-react";

export function MereceAtencao() {
  const { analysis, hasAnalysis } = useData();

  if (!hasAnalysis || !analysis?.attentionItems?.length) return null;

  return (
    <section id="merece-atencao" className="py-12 px-4 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-card border-border border-amber-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />O que merece
              sua atenção
            </CardTitle>
            <CardDescription>
              Pontos que podem ser importantes para sua decisão: concentração,
              baixo desempenho ou oportunidades.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {analysis.attentionItems.map((line, i) => (
                <li
                  key={i}
                  className="text-muted-foreground leading-relaxed pl-4 border-l-2 border-amber-500/50"
                  dangerouslySetInnerHTML={{
                    __html: line.replace(
                      /\*\*(.*?)\*\*/g,
                      "<strong class='text-foreground'>$1</strong>"
                    ),
                  }}
                />
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
