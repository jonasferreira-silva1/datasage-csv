"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useData } from "@/lib/data-context";

/** Cores que aparecem bem em fundo escuro (eixo, grade, rótulos) */
const AXIS_COLOR = "#94a3b8";
const GRID_COLOR = "#475569";
const TOOLTIP_BG = "#1e293b";
const TOOLTIP_TEXT = "#f1f5f9";
const TOOLTIP_BORDER = "#334155";

const CORES_BARRAS_PIZZA = [
  "#2dd4bf",
  "#a78bfa",
  "#fbbf24",
  "#f472b6",
  "#60a5fa",
  "#34d399",
  "#f97316",
  "#8b5cf6",
];

export function DynamicCharts() {
  const { analysis, hasAnalysis } = useData();

  if (!hasAnalysis || !analysis || analysis.chartData.length === 0) {
    return null;
  }

  const formatNumber = (value: number) => {
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
    return value.toLocaleString("pt-BR");
  };

  return (
    <section id="visualizacoes" className="py-20 px-4 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">Gráficos </span>
            <span className="text-primary">Gerados</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-4">
            Visualizações em português: barras e pizza para facilitar o
            entendimento.
          </p>
          <p className="text-sm text-muted-foreground/90 max-w-2xl mx-auto">
            <strong className="text-foreground">O que você está vendo:</strong>{" "}
            os cards &quot;Resumo: Prata/Ouro/Platina&quot; mostram a{" "}
            <strong className="text-foreground">soma</strong> e a{" "}
            <strong className="text-foreground">média</strong> dos números
            daquela coluna no seu arquivo. O gráfico de pizza mostra a proporção
            entre elas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {analysis.chartData.map((series) => {
            const labelPt = series.labelPt ?? series.dataKey;

            if (series.type === "number") {
              const val = (series.data[0] as { value?: number })?.value ?? 0;
              return (
                <Card key={series.id} className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{series.title}</CardTitle>
                    <CardDescription
                      className="whitespace-normal"
                      dangerouslySetInnerHTML={{
                        __html: (series.description ?? "").replace(
                          /\*\*(.*?)\*\*/g,
                          "<strong class='text-foreground'>$1</strong>"
                        ),
                      }}
                    />
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl text-muted-foreground mb-1">
                      Valor médio:
                    </p>
                    <p className="text-3xl font-bold text-primary">
                      {val.toLocaleString("pt-BR")}
                    </p>
                  </CardContent>
                </Card>
              );
            }

            if (series.type === "bar") {
              const dataKey = series.dataKey;
              const nameKey = series.nameKey ?? "name";
              return (
                <Card key={series.id} className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{series.title}</CardTitle>
                    <CardDescription>{series.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 rounded-lg bg-white/5 p-2">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={series.data}
                          layout={
                            series.data.length > 8 ? "vertical" : "horizontal"
                          }
                          margin={{ left: 20, right: 20, top: 10, bottom: 10 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={GRID_COLOR}
                            vertical={false}
                          />
                          {series.data.length > 8 ? (
                            <>
                              <XAxis
                                type="number"
                                stroke={AXIS_COLOR}
                                tick={{ fill: AXIS_COLOR, fontSize: 12 }}
                                tickFormatter={formatNumber}
                              />
                              <YAxis
                                dataKey={nameKey}
                                type="category"
                                width={120}
                                stroke={AXIS_COLOR}
                                tick={{ fill: AXIS_COLOR, fontSize: 11 }}
                              />
                            </>
                          ) : (
                            <>
                              <XAxis
                                dataKey={nameKey}
                                stroke={AXIS_COLOR}
                                tick={{ fill: AXIS_COLOR, fontSize: 11 }}
                              />
                              <YAxis
                                stroke={AXIS_COLOR}
                                tick={{ fill: AXIS_COLOR, fontSize: 12 }}
                                tickFormatter={formatNumber}
                              />
                            </>
                          )}
                          <Tooltip
                            contentStyle={{
                              backgroundColor: TOOLTIP_BG,
                              border: `1px solid ${TOOLTIP_BORDER}`,
                              borderRadius: "8px",
                              color: TOOLTIP_TEXT,
                            }}
                            formatter={(value: number) => [
                              formatNumber(value),
                              labelPt,
                            ]}
                            labelStyle={{ color: TOOLTIP_TEXT }}
                          />
                          <Bar
                            dataKey={dataKey}
                            radius={[4, 4, 0, 0]}
                            fill={CORES_BARRAS_PIZZA[0]}
                            name={labelPt}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              );
            }

            if (series.type === "line") {
              const dataKey = series.dataKey;
              const nameKey = series.nameKey ?? "name";
              return (
                <Card key={series.id} className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{series.title}</CardTitle>
                    <CardDescription>{series.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 rounded-lg bg-white/5 p-2">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={series.data}
                          margin={{ left: 20, right: 20, top: 10, bottom: 10 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={GRID_COLOR}
                          />
                          <XAxis
                            dataKey={nameKey}
                            stroke={AXIS_COLOR}
                            tick={{ fill: AXIS_COLOR, fontSize: 10 }}
                          />
                          <YAxis
                            stroke={AXIS_COLOR}
                            tick={{ fill: AXIS_COLOR, fontSize: 12 }}
                            tickFormatter={formatNumber}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: TOOLTIP_BG,
                              border: `1px solid ${TOOLTIP_BORDER}`,
                              borderRadius: "8px",
                              color: TOOLTIP_TEXT,
                            }}
                            formatter={(value: number) => [
                              formatNumber(value),
                              labelPt,
                            ]}
                            labelStyle={{ color: TOOLTIP_TEXT }}
                          />
                          <Line
                            type="monotone"
                            dataKey={dataKey}
                            stroke={CORES_BARRAS_PIZZA[0]}
                            strokeWidth={2}
                            dot={{ fill: CORES_BARRAS_PIZZA[0], r: 4 }}
                            name={labelPt}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              );
            }

            if (series.type === "pie") {
              const dataKey = series.dataKey;
              const nameKey = series.nameKey ?? "name";
              return (
                <Card key={series.id} className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{series.title}</CardTitle>
                    <CardDescription>{series.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 rounded-lg bg-white/5 p-2">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={series.data.slice(0, 8)}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={90}
                            paddingAngle={4}
                            dataKey={dataKey}
                            nameKey={nameKey}
                            label={({ [nameKey]: name }) =>
                              String(name).slice(0, 14)
                            }
                            labelLine={{ stroke: AXIS_COLOR }}
                          >
                            {series.data.slice(0, 8).map((_, index) => (
                              <Cell
                                key={index}
                                fill={
                                  CORES_BARRAS_PIZZA[
                                    index % CORES_BARRAS_PIZZA.length
                                  ]
                                }
                              />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              backgroundColor: TOOLTIP_BG,
                              border: `1px solid ${TOOLTIP_BORDER}`,
                              borderRadius: "8px",
                              color: TOOLTIP_TEXT,
                            }}
                            formatter={(value: number) => [
                              formatNumber(value),
                              labelPt,
                            ]}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              );
            }

            return null;
          })}
        </div>
      </div>
    </section>
  );
}
