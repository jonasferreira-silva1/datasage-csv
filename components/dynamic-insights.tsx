"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useData, toFriendlyName } from "@/lib/data-context";
import { BarChart3, FileText, Lightbulb, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DynamicInsights() {
  const { analysis, rawRows, hasAnalysis } = useData();

  if (!hasAnalysis || !analysis || rawRows.length === 0) return null;

  const formatNum = (value: number) => value.toLocaleString("pt-BR");

  return (
    <section id="insights" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">Resumo dos </span>
            <span className="text-primary">Dados</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            O que os dados representam, em linguagem simples: tipo de cada
            coluna e estatísticas principais.
          </p>
        </div>

        {/* Cards por coluna */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {analysis.columns.map((col, index) => (
            <Card key={index} className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  {toFriendlyName(col.name)}
                </CardTitle>
                <CardDescription>
                  {col.type === "number" && "Coluna numérica"}
                  {col.type === "text" &&
                    "Coluna de texto (categorias ou nomes)"}
                  {col.type === "date" && "Coluna de data"}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-1">
                {col.type === "number" && col.stats && (
                  <>
                    <p>Mínimo: {formatNum(col.stats.min ?? 0)}</p>
                    <p>Máximo: {formatNum(col.stats.max ?? 0)}</p>
                    <p>Média: {formatNum(col.stats.mean ?? 0)}</p>
                    <p>Total: {formatNum(col.stats.sum ?? 0)}</p>
                    <p>{col.stats.uniqueCount} valores únicos</p>
                  </>
                )}
                {col.type === "text" && col.stats && (
                  <p>
                    {col.stats.uniqueCount} valores únicos (ex.:{" "}
                    {col.sampleValues?.slice(0, 2).join(", ")}...)
                  </p>
                )}
                {col.type === "date" && col.stats && (
                  <p>{col.stats.uniqueCount} datas distintas</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Resumo em texto */}
        <Card className="bg-card border-border mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />O que esses dados
              representam
            </CardTitle>
            <CardDescription>
              Resumo em linguagem simples para qualquer pessoa entender
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-muted-foreground">
              {analysis.summaries.map((line, i) => (
                <li
                  key={i}
                  className="leading-relaxed"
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

        {/* Exportar relatório */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Exportar relatório
            </CardTitle>
            <CardDescription>
              Baixe um arquivo de texto com o resumo das colunas e estatísticas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="default"
              className="gap-2"
              onClick={() => {
                const lines = [
                  "RELATÓRIO DE ANÁLISE EXPLORATÓRIA DE DADOS",
                  "===========================================",
                  `Gerado em: ${new Date().toLocaleString("pt-BR")}`,
                  "",
                  `Total de linhas: ${analysis.totalRows}`,
                  `Total de colunas: ${analysis.columns.length}`,
                  "",
                  "COLUNAS E ESTATÍSTICAS",
                  "----------------------",
                  ...analysis.columns.map((c) => {
                    if (c.type === "number" && c.stats)
                      return `${c.name} (numérico): min=${c.stats.min}, max=${c.stats.max}, média=${c.stats.mean}, total=${c.stats.sum}`;
                    if (c.type === "text")
                      return `${c.name} (texto): ${c.stats?.uniqueCount} valores únicos`;
                    if (c.type === "date")
                      return `${c.name} (data): ${c.stats?.uniqueCount} datas`;
                    return `${c.name}: ${c.type}`;
                  }),
                  "",
                  "RESUMO",
                  "------",
                  ...analysis.summaries.map((s) => s.replace(/\*\*/g, "")),
                ];
                const blob = new Blob([lines.join("\n")], {
                  type: "text/plain;charset=utf-8",
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `relatorio_analise_${new Date()
                  .toISOString()
                  .slice(0, 10)}.txt`;
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              <Download className="w-4 h-4" />
              Baixar relatório
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
