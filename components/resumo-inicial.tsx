"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useData, toFriendlyName } from "@/lib/data-context";
import { FileText, Hash, Type, Calendar } from "lucide-react";

export function ResumoInicial() {
  const { analysis, hasAnalysis } = useData();

  if (!hasAnalysis || !analysis?.firstRead) return null;

  const fr = analysis.firstRead;

  return (
    <section id="primeira-leitura" className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-card border-border border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <FileText className="w-5 h-5 text-primary" />
              Primeira leitura do seu arquivo
            </CardTitle>
            <CardDescription>
              Resumo rápido para você entender do que se trata antes de ver
              tabelas e gráficos.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-lg bg-muted/50 p-3 text-center">
                <p className="text-2xl font-bold text-foreground">
                  {fr.totalRows.toLocaleString("pt-BR")}
                </p>
                <p className="text-xs text-muted-foreground">
                  linhas (registros)
                </p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3 text-center">
                <p className="text-2xl font-bold text-foreground">
                  {fr.totalCols}
                </p>
                <p className="text-xs text-muted-foreground">colunas</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3 text-center flex items-center gap-2 justify-center">
                <Hash className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xl font-bold text-foreground">
                    {fr.numNumeric}
                  </p>
                  <p className="text-xs text-muted-foreground">numéricas</p>
                </div>
              </div>
              <div className="rounded-lg bg-muted/50 p-3 text-center flex items-center gap-2 justify-center">
                <Type className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xl font-bold text-foreground">
                    {fr.numText}
                  </p>
                  <p className="text-xs text-muted-foreground">texto</p>
                </div>
              </div>
              <div className="rounded-lg bg-muted/50 p-3 text-center flex items-center gap-2 justify-center sm:col-span-2">
                <Calendar className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xl font-bold text-foreground">
                    {fr.numDate}
                  </p>
                  <p className="text-xs text-muted-foreground">datas</p>
                </div>
              </div>
            </div>

            {(fr.mainColumn || fr.valueColumn) && (
              <div className="rounded-lg bg-primary/10 border border-primary/20 p-4">
                <p className="text-sm font-medium text-foreground mb-1">
                  O sistema identificou:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {fr.mainColumn && (
                    <li>
                      <strong className="text-foreground">
                        Coluna principal (categoria/item):
                      </strong>{" "}
                      {toFriendlyName(fr.mainColumn)}
                    </li>
                  )}
                  {fr.valueColumn && (
                    <li>
                      <strong className="text-foreground">
                        Coluna de valor (números):
                      </strong>{" "}
                      {toFriendlyName(fr.valueColumn)}
                    </li>
                  )}
                </ul>
              </div>
            )}

            <div className="rounded-lg bg-secondary/30 p-4">
              <p
                className="text-sm text-muted-foreground leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: fr.whatItRepresents.replace(
                    /\*\*(.*?)\*\*/g,
                    "<strong class='text-foreground'>$1</strong>"
                  ),
                }}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
