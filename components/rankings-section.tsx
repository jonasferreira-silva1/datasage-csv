"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useData, toFriendlyName } from "@/lib/data-context";
import { TrendingUp, TrendingDown, Award, Minus } from "lucide-react";

export function RankingsSection() {
  const { analysis, hasAnalysis } = useData();

  if (!hasAnalysis || !analysis?.rankings?.length) return null;

  const formatNum = (n: number) => n.toLocaleString("pt-BR");

  return (
    <section id="rankings" className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            <span className="text-foreground">Rankings </span>
            <span className="text-primary">inteligentes</span>
          </h2>
          <p className="text-muted-foreground">
            Top e menos frequentes por categoria; maior e menor impacto em
            valor.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {analysis.rankings.map((r, idx) => {
            const nomeCol = toFriendlyName(r.columnName);
            return (
              <Card key={idx} className="bg-card border-border">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{nomeCol}</CardTitle>
                  <CardDescription>
                    Top 5 e menos frequentes; maior e menor soma.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      Top 5 mais frequentes
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {r.topByFrequency.map((item, i) => (
                        <li key={i}>
                          <span className="text-foreground font-medium">
                            {item.name}
                          </span>{" "}
                          — {item.value} registro(s)
                          {item.percent != null &&
                            ` (${item.percent.toFixed(0)}%)`}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-1">
                      <TrendingDown className="w-4 h-4 text-primary" />
                      Top 5 menos frequentes
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {r.bottomByFrequency.map((item, i) => (
                        <li key={i}>
                          <span className="text-foreground font-medium">
                            {item.name}
                          </span>{" "}
                          — {item.value} registro(s)
                        </li>
                      ))}
                    </ul>
                  </div>
                  {r.topBySum.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-1">
                        <Award className="w-4 h-4 text-primary" />
                        Maior soma (valor)
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {r.topBySum.map((item, i) => (
                          <li key={i}>
                            <span className="text-foreground font-medium">
                              {item.name}
                            </span>{" "}
                            — {formatNum(item.value)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {r.lowRelevance.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-1">
                        <Minus className="w-4 h-4 text-primary" />
                        Itens com pouca ocorrência
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {r.lowRelevance.join(", ")}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
