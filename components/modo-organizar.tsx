"use client";

import { useState, useMemo } from "react";
import { useData, toFriendlyName } from "@/lib/data-context";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { LayoutGrid, Play } from "lucide-react";

const AXIS_COLOR = "#94a3b8";
const GRID_COLOR = "#475569";
const CORES_PIZZA = [
  "#2dd4bf",
  "#a78bfa",
  "#fbbf24",
  "#f472b6",
  "#60a5fa",
  "#34d399",
  "#f97316",
  "#8b5cf6",
];

export function ModoOrganizar() {
  const { analysis, hasAnalysis, displayRows } = useData();
  const [baseCol, setBaseCol] = useState<string | null>(null);
  const [metricCol, setMetricCol] = useState<string | null>(null);
  const [applied, setApplied] = useState(false);

  if (!hasAnalysis || !analysis) return null;

  // Coluna base: texto OU data (para CSVs só com datas + números, ex.: joias)
  const baseCols = analysis.columns.filter(
    (c) => c.type === "text" || c.type === "date"
  );
  const numCols = analysis.columns.filter((c) => c.type === "number");

  const groupedData = useMemo(() => {
    if (!baseCol || !metricCol || !applied) return [];
    const agg: Record<string, number> = {};
    for (const row of displayRows) {
      const key = String(row[baseCol] ?? "").trim();
      const val = Number(row[metricCol]);
      if (key && !Number.isNaN(val)) agg[key] = (agg[key] || 0) + val;
    }
    return Object.entries(agg)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name, value]) => ({ name, value }));
  }, [displayRows, baseCol, metricCol, applied]);

  const handleApply = () => {
    if (baseCol && metricCol) setApplied(true);
  };

  const explanation =
    applied && baseCol && metricCol && groupedData.length > 0
      ? `Os dados foram agrupados por **${toFriendlyName(
          baseCol
        )}** e somamos **${toFriendlyName(
          metricCol
        )}**. Abaixo: gráfico de barras e de pizza para você identificar melhor.`
      : null;

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LayoutGrid className="w-5 h-5 text-primary" />
          Organizar dados
        </CardTitle>
        <CardDescription>
          <strong className="text-foreground">Em linguagem simples:</strong>{" "}
          escolha &quot;Agrupar por&quot; (ex.: data ou categoria) e &quot;Somar
          qual número&quot; (ex.: valor, quantidade). O sistema junta os dados e
          mostra em barras e pizza.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">
              1. Agrupar por (coluna de texto ou data)
            </Label>
            <Select
              value={baseCol ?? ""}
              onValueChange={(v) => {
                setBaseCol(v || null);
                setApplied(false);
              }}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Selecione a coluna para agrupar" />
              </SelectTrigger>
              <SelectContent>
                {baseCols.length === 0 ? (
                  <div className="px-2 py-4 text-sm text-muted-foreground text-center">
                    Seu arquivo não tem coluna de texto ou data para agrupar.
                    Adicione uma coluna com categorias (ex.: Produto) ou datas.
                  </div>
                ) : (
                  baseCols.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {toFriendlyName(c.name)}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
            {baseCols.length === 0 && (
              <p className="text-xs text-muted-foreground mt-1">
                Sem opções: o arquivo precisa de pelo menos uma coluna de texto
                ou data.
              </p>
            )}
          </div>
          <div>
            <Label className="text-sm font-medium">2. Somar qual número?</Label>
            <Select
              value={metricCol ?? ""}
              onValueChange={(v) => {
                setMetricCol(v || null);
                setApplied(false);
              }}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Selecione a coluna numérica" />
              </SelectTrigger>
              <SelectContent>
                {numCols.map((c) => (
                  <SelectItem key={c.name} value={c.name}>
                    {toFriendlyName(c.name)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button
          onClick={handleApply}
          disabled={!baseCol || !metricCol || baseCols.length === 0}
          className="gap-2"
        >
          <Play className="w-4 h-4" />
          Gerar gráficos
        </Button>

        {explanation && (
          <p
            className="text-sm text-muted-foreground leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: explanation.replace(
                /\*\*(.*?)\*\*/g,
                "<strong class='text-foreground'>$1</strong>"
              ),
            }}
          />
        )}

        {groupedData.length > 0 && (
          <div className="space-y-6">
            <div className="h-80 rounded-lg bg-white/5 p-2">
              <p className="text-sm font-medium text-foreground mb-2">
                Gráfico de barras (totais)
              </p>
              <ResponsiveContainer width="100%" height="90%">
                <BarChart
                  data={groupedData}
                  layout="vertical"
                  margin={{ left: 20, right: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
                  <XAxis
                    type="number"
                    stroke={AXIS_COLOR}
                    tick={{ fill: AXIS_COLOR }}
                    tickFormatter={(v) => v.toLocaleString("pt-BR")}
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={120}
                    stroke={AXIS_COLOR}
                    tick={{ fill: AXIS_COLOR, fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                      color: "#f1f5f9",
                    }}
                    formatter={(v: number) => [
                      v.toLocaleString("pt-BR"),
                      metricCol ? toFriendlyName(metricCol) : "Valor",
                    ]}
                  />
                  <Bar
                    dataKey="value"
                    fill="#2dd4bf"
                    radius={[0, 4, 4, 0]}
                    name={metricCol ? toFriendlyName(metricCol) : "Total"}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="h-80 rounded-lg bg-white/5 p-2">
              <p className="text-sm font-medium text-foreground mb-2">
                Gráfico de pizza (proporção — mais fácil de identificar)
              </p>
              <ResponsiveContainer width="100%" height="90%">
                <PieChart>
                  <Pie
                    data={groupedData.slice(0, 8)}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, value }) =>
                      `${name}: ${value.toLocaleString("pt-BR")}`
                    }
                    labelLine={{ stroke: AXIS_COLOR }}
                  >
                    {groupedData.slice(0, 8).map((_, i) => (
                      <Cell
                        key={i}
                        fill={CORES_PIZZA[i % CORES_PIZZA.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                      color: "#f1f5f9",
                    }}
                    formatter={(v: number) => [
                      v.toLocaleString("pt-BR"),
                      metricCol ? toFriendlyName(metricCol) : "Total",
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
