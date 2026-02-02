"use client";

import {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
} from "react";

/** Uma linha de dados genérica: chave = nome da coluna, valor = string ou número */
export type DataRow = Record<string, string | number>;

/** Tipo inferido de uma coluna */
export type ColumnType = "text" | "number" | "date";

export interface ColumnMeta {
  name: string;
  type: ColumnType;
  /** Estatísticas (para numéricas): min, max, média, etc. */
  stats?: {
    min?: number;
    max?: number;
    mean?: number;
    sum?: number;
    count?: number;
    uniqueCount?: number;
  };
  /** Para texto: valores únicos e contagem (top) */
  sampleValues?: string[];
}

/** Resumo da primeira leitura (antes de gráficos/tabela) */
export interface FirstReadSummary {
  totalRows: number;
  totalCols: number;
  numNumeric: number;
  numText: number;
  numDate: number;
  /** Coluna principal identificada (ex: Produto, Categoria) */
  mainColumn: string | null;
  /** Coluna de valor identificada (ex: Preço, Total) */
  valueColumn: string | null;
  /** Frase em linguagem natural explicando o que o conjunto representa */
  whatItRepresents: string;
}

/** Um item de ranking: nome + valor (frequência ou soma) */
export interface RankingItem {
  name: string;
  value: number;
  percent?: number;
}

/** Rankings por coluna categórica */
export interface RankingsByColumn {
  columnName: string;
  topByFrequency: RankingItem[];
  bottomByFrequency: RankingItem[];
  topBySum: RankingItem[];
  bottomBySum: RankingItem[];
  lowRelevance: string[];
}

/** Filtros aplicados (client-side) */
export interface DataFilters {
  categoryCol: string | null;
  categoryValue: string | null;
  dateCol: string | null;
  dateMin: string | null;
  dateMax: string | null;
  numCol: string | null;
  numMin: number | null;
  numMax: number | null;
}

/** Ordenação */
export interface DataSort {
  column: string | null;
  direction: "asc" | "desc";
}

/** Resultado da análise exploratória genérica */
export interface ExploratoryResult {
  columns: ColumnMeta[];
  totalRows: number;
  chartData: ChartSeries[];
  summaries: string[];
  /** Resumo inicial para primeira leitura */
  firstRead: FirstReadSummary;
  /** Insights em texto (frases automáticas) */
  autoInsights: string[];
  /** Rankings por coluna categórica */
  rankings: RankingsByColumn[];
  /** Textos "o que merece sua atenção" */
  attentionItems: string[];
}

/** Série para um gráfico: label + pontos { name, value, [outros] } */
export interface ChartSeries {
  id: string;
  title: string;
  description: string;
  type: "bar" | "line" | "pie" | "number";
  dataKey: string;
  nameKey?: string;
  /** Nome em português para exibir no eixo/tooltip (ex: "Quantidade", "Total") */
  labelPt?: string;
  data: Record<string, unknown>[];
}

interface DataContextType {
  rawRows: DataRow[];
  columnNames: string[];
  /** Linhas após filtros e ordenação (para tabela e opcionalmente gráficos) */
  displayRows: DataRow[];
  analysis: ExploratoryResult | null;
  hasAnalysis: boolean;
  isLoading: boolean;
  error: string | null;
  filters: DataFilters;
  sort: DataSort;
  setFilters: (f: DataFilters | ((prev: DataFilters) => DataFilters)) => void;
  setSort: (s: DataSort | ((prev: DataSort) => DataSort)) => void;
  loadData: (rows: DataRow[], columns: string[]) => void;
  runAnalysis: () => void;
  clearData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

/** Mapa de nomes técnicos em inglês para português (joias, vendas, datas, etc.) */
const NOMES_PT: Record<string, string> = {
  forecast_date: "Data da previsão",
  forecast: "Previsão",
  date: "Data",
  data: "Data",
  silver: "Prata",
  gold: "Ouro",
  platinum: "Platina",
  price: "Preço",
  preco: "Preço",
  quantity: "Quantidade",
  quantidade: "Quantidade",
  product: "Produto",
  produto: "Produto",
  customer: "Cliente",
  cliente: "Cliente",
  total: "Total",
  name: "Nome",
  nome: "Nome",
  type: "Tipo",
  tipo: "Tipo",
  category: "Categoria",
  categoria: "Categoria",
  count: "Quantidade",
  value: "Valor",
  valor: "Valor",
  amount: "Valor",
  item: "Item",
  descricao: "Descrição",
  description: "Descrição",
};

/** Converte nome de coluna para português amigável (ex: Forecast_Date → Data da previsão). Exportado para uso na tabela e insights. */
export function toFriendlyName(colName: string): string {
  const lower = colName.toLowerCase().trim();
  const direct = NOMES_PT[lower];
  if (direct) return direct;
  const withUnderscore = lower.replace(/_/g, " ");
  const parts = withUnderscore.split(/\s+/);
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (NOMES_PT[p]) parts[i] = NOMES_PT[p];
    else parts[i] = p.charAt(0).toUpperCase() + p.slice(1);
  }
  return parts.join(" ");
}

function inferType(values: (string | number)[]): ColumnType {
  let numbers = 0;
  let dates = 0;
  for (const v of values) {
    const s = String(v).trim();
    if (s === "" || s === "null" || s === "undefined") continue;
    if (!Number.isNaN(Number(s)) && s !== "") numbers++;
    if (/^\d{4}-\d{2}-\d{2}/.test(s) || /^\d{2}\/\d{2}\/\d{4}/.test(s)) dates++;
  }
  const valid = values.filter((v) => String(v).trim() !== "").length;
  if (valid === 0) return "text";
  if (dates / valid > 0.5) return "date";
  if (numbers / valid > 0.5) return "number";
  return "text";
}

function analyzeColumn(
  name: string,
  values: (string | number)[],
  type: ColumnType
): ColumnMeta {
  const meta: ColumnMeta = { name, type };
  const clean = values.map((v) => String(v).trim()).filter((s) => s !== "");

  if (type === "number") {
    const numValues = clean
      .map((s) => Number(s))
      .filter((n) => !Number.isNaN(n));
    if (numValues.length > 0) {
      const sum = numValues.reduce((a, b) => a + b, 0);
      meta.stats = {
        min: Math.min(...numValues),
        max: Math.max(...numValues),
        mean: sum / numValues.length,
        sum,
        count: numValues.length,
        uniqueCount: new Set(numValues).size,
      };
    }
  }

  if (type === "text" || type === "date") {
    meta.stats = { uniqueCount: new Set(clean).size };
    meta.sampleValues = [...new Set(clean)].slice(0, 5);
  }

  return meta;
}

function buildChartSeries(
  rows: DataRow[],
  columns: ColumnMeta[]
): ChartSeries[] {
  const series: ChartSeries[] = [];

  // 1) Colunas numéricas: resumo (média) em card
  const numericCols = columns.filter((c) => c.type === "number");
  for (const col of numericCols) {
    const values = rows
      .map((r) => r[col.name])
      .filter((v) => v !== "" && v !== undefined) as number[];
    if (values.length === 0) continue;
    const sum = values.reduce((a, b) => a + b, 0);
    const nome = toFriendlyName(col.name);
    series.push({
      id: `num-${col.name}`,
      title: `Resumo: ${nome}`,
      description: `Soma de todos os valores da coluna "${nome}" no arquivo: **${sum.toLocaleString(
        "pt-BR"
      )}**. Valor médio por linha: **${(sum / values.length).toLocaleString(
        "pt-BR"
      )}**.`,
      type: "number",
      dataKey: "value",
      labelPt: "Média",
      data: [{ label: nome, value: sum / values.length }],
    });
  }

  // 1b) Gráfico de PIZZA: proporção entre colunas numéricas (ex.: Prata, Ouro, Platina) — mais fácil de identificar
  if (numericCols.length >= 2 && numericCols.length <= 10) {
    const totals: { name: string; value: number }[] = [];
    let totalGeral = 0;
    for (const col of numericCols) {
      const values = rows
        .map((r) => r[col.name])
        .filter((v) => v !== "" && v !== undefined) as number[];
      const sum = values.reduce((a, b) => a + b, 0);
      totals.push({ name: toFriendlyName(col.name), value: sum });
      totalGeral += sum;
    }
    if (totalGeral > 0) {
      series.push({
        id: "pie-numeric-proportion",
        title: "Proporção entre as colunas numéricas (pizza)",
        description:
          "Cada fatia mostra quanto cada coluna representa do total. Assim fica fácil ver qual tem mais peso.",
        type: "pie",
        dataKey: "value",
        nameKey: "name",
        labelPt: "Total",
        data: totals,
      });
    }
  }

  // 2) Coluna de texto/categórica: gráfico de BARRAS e gráfico de PIZZA
  const textCols = columns.filter(
    (c) => c.type === "text" && (c.stats?.uniqueCount ?? 0) <= 20
  );
  for (const col of textCols) {
    const count: Record<string, number> = {};
    for (const row of rows) {
      const v = String(row[col.name] ?? "").trim();
      if (v) count[v] = (count[v] || 0) + 1;
    }
    const sorted = Object.entries(count)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12);
    const nome = toFriendlyName(col.name);
    series.push({
      id: `cat-bar-${col.name}`,
      title: `Quantidade por ${nome} (barras)`,
      description: `Cada barra mostra quantos registros existem para cada valor de "${nome}".`,
      type: "bar",
      dataKey: "count",
      nameKey: "name",
      labelPt: "Quantidade",
      data: sorted.map(([name, count]) => ({ name, count })),
    });
    if (sorted.length >= 2 && sorted.length <= 10) {
      series.push({
        id: `cat-pie-${col.name}`,
        title: `Proporção por ${nome} (pizza)`,
        description: `Cada fatia mostra a proporção de registros para cada valor.`,
        type: "pie",
        dataKey: "count",
        nameKey: "name",
        labelPt: "Quantidade",
        data: sorted.map(([name, count]) => ({ name, count })),
      });
    }
  }

  // 3) Coluna de data: BARRAS + PIZZA (pizza quando poucas datas, para identificar melhor)
  const dateCols = columns.filter((c) => c.type === "date");
  for (const col of dateCols) {
    const count: Record<string, number> = {};
    for (const row of rows) {
      const v = String(row[col.name] ?? "").trim();
      if (v) count[v] = (count[v] || 0) + 1;
    }
    const sorted = Object.entries(count)
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .slice(-30);
    if (sorted.length > 0) {
      const nome = toFriendlyName(col.name);
      series.push({
        id: `date-${col.name}`,
        title: `Quantidade de registros por data`,
        description: `Cada barra representa quantos registros existem em cada data (coluna "${nome}").`,
        type: "bar",
        dataKey: "count",
        nameKey: "name",
        labelPt: "Quantidade",
        data: sorted.map(([name, count]) => ({ name, count })),
      });
      if (sorted.length >= 2 && sorted.length <= 10) {
        series.push({
          id: `date-pie-${col.name}`,
          title: `Proporção de registros por data (pizza)`,
          description: `Cada fatia é uma data. Assim você vê facilmente em quais datas há mais registros.`,
          type: "pie",
          dataKey: "count",
          nameKey: "name",
          labelPt: "Quantidade",
          data: sorted.map(([name, count]) => ({ name, count })),
        });
      }
    }
  }

  // 4) Soma de coluna numérica por categoria: barras e pizza
  const catForAgg = columns.find(
    (c) => c.type === "text" && (c.stats?.uniqueCount ?? 0) <= 15
  );
  const numForAgg = columns.find((c) => c.type === "number");
  if (catForAgg && numForAgg && catForAgg !== numForAgg) {
    const agg: Record<string, number> = {};
    for (const row of rows) {
      const cat = String(row[catForAgg.name] ?? "").trim();
      const num = Number(row[numForAgg.name]);
      if (cat && !Number.isNaN(num)) agg[cat] = (agg[cat] || 0) + num;
    }
    const sorted = Object.entries(agg)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
    if (sorted.length > 0) {
      const nomeCat = toFriendlyName(catForAgg.name);
      const nomeNum = toFriendlyName(numForAgg.name);
      series.push({
        id: `agg-bar-${catForAgg.name}-${numForAgg.name}`,
        title: `Total de "${nomeNum}" por ${nomeCat} (barras)`,
        description: `Soma dos valores numéricos agrupados por categoria.`,
        type: "bar",
        dataKey: "value",
        nameKey: "name",
        labelPt: "Total",
        data: sorted.map(([name, value]) => ({ name, value })),
      });
      if (sorted.length <= 8) {
        series.push({
          id: `agg-pie-${catForAgg.name}-${numForAgg.name}`,
          title: `Proporção de "${nomeNum}" por ${nomeCat} (pizza)`,
          description: `Cada fatia mostra a proporção do total por categoria.`,
          type: "pie",
          dataKey: "value",
          nameKey: "name",
          labelPt: "Total",
          data: sorted.map(([name, value]) => ({ name, value })),
        });
      }
    }
  }

  return series;
}

function buildSummaries(columns: ColumnMeta[], totalRows: number): string[] {
  const lines: string[] = [];
  lines.push(
    `O conjunto tem **${totalRows}** linhas e **${columns.length}** colunas.`
  );
  for (const col of columns) {
    const nome = toFriendlyName(col.name);
    if (col.type === "number" && col.stats) {
      const s = col.stats;
      lines.push(
        `**${nome}** (numérico): mínimo ${
          s.min?.toLocaleString("pt-BR") ?? "-"
        }, ` +
          `máximo ${s.max?.toLocaleString("pt-BR") ?? "-"}, média ${
            s.mean?.toLocaleString("pt-BR") ?? "-"
          }, ` +
          `total ${s.sum?.toLocaleString("pt-BR") ?? "-"}.`
      );
    } else if (col.type === "text" && col.stats) {
      lines.push(
        `**${nome}** (texto/categoria): ${
          col.stats.uniqueCount ?? 0
        } valores únicos.`
      );
    } else if (col.type === "date") {
      lines.push(
        `**${nome}** (data): ${col.stats?.uniqueCount ?? 0} datas distintas.`
      );
    }
  }
  return lines;
}

/** Identifica coluna principal (categoria/item) e coluna de valor */
function identifyMainAndValueColumns(columns: ColumnMeta[]): {
  main: string | null;
  value: string | null;
} {
  const textCols = columns.filter((c) => c.type === "text");
  const numCols = columns.filter((c) => c.type === "number");
  const mainKeywords = [
    "produto",
    "product",
    "categoria",
    "category",
    "item",
    "nome",
    "name",
    "tipo",
    "type",
  ];
  const valueKeywords = [
    "preco",
    "price",
    "total",
    "valor",
    "value",
    "amount",
    "quantidade",
    "quantity",
  ];
  let main: string | null = null;
  let value: string | null = numCols[0]?.name ?? null;
  for (const c of textCols) {
    const lower = c.name.toLowerCase();
    if (mainKeywords.some((k) => lower.includes(k))) {
      main = c.name;
      break;
    }
  }
  if (!main && textCols.length > 0) main = textCols[0].name;
  for (const c of numCols) {
    const lower = c.name.toLowerCase();
    if (valueKeywords.some((k) => lower.includes(k))) {
      value = c.name;
      break;
    }
  }
  return { main, value };
}

function buildFirstRead(
  columns: ColumnMeta[],
  totalRows: number
): FirstReadSummary {
  const numNumeric = columns.filter((c) => c.type === "number").length;
  const numText = columns.filter((c) => c.type === "text").length;
  const numDate = columns.filter((c) => c.type === "date").length;
  const { main: mainColumn, value: valueColumn } =
    identifyMainAndValueColumns(columns);
  const mainNome = mainColumn ? toFriendlyName(mainColumn) : "categoria/item";
  const valueNome = valueColumn ? toFriendlyName(valueColumn) : "valor";
  let whatItRepresents = `Este arquivo tem **${totalRows}** registros e **${columns.length}** colunas. `;
  if (mainColumn && valueColumn) {
    whatItRepresents += `Parece tratar de **${mainNome}** com informações de **${valueNome}**. `;
  }
  whatItRepresents += `Há ${numNumeric} coluna(s) numérica(s), ${numText} de texto e ${numDate} de data.`;
  return {
    totalRows,
    totalCols: columns.length,
    numNumeric,
    numText,
    numDate,
    mainColumn,
    valueColumn,
    whatItRepresents,
  };
}

function buildAutoInsights(rows: DataRow[], columns: ColumnMeta[]): string[] {
  const insights: string[] = [];
  const total = rows.length;

  for (const col of columns) {
    if (col.type !== "text" || (col.stats?.uniqueCount ?? 0) > 50) continue;
    const count: Record<string, number> = {};
    for (const row of rows) {
      const v = String(row[col.name] ?? "").trim();
      if (v) count[v] = (count[v] || 0) + 1;
    }
    const entries = Object.entries(count).sort((a, b) => b[1] - a[1]);
    if (entries.length === 0) continue;
    const nome = toFriendlyName(col.name);
    const top = entries[0];
    const topPct = ((top[1] / total) * 100).toFixed(0);
    insights.push(
      `A **${nome}** "${top[0]}" representa **${topPct}%** dos registros.`
    );
    if (entries.length >= 2) {
      const second = entries[1];
      const secondPct = ((second[1] / total) * 100).toFixed(0);
      insights.push(
        `O item mais frequente é **${top[0]}** (${top[1]} vezes), seguido de **${second[0]}** (${second[1]} vezes).`
      );
    }
    const top3Sum = entries.slice(0, 3).reduce((s, [, n]) => s + n, 0);
    const top3Pct = ((top3Sum / total) * 100).toFixed(0);
    if (Number(top3Pct) >= 60) {
      insights.push(
        `Há forte concentração: as 3 categorias mais frequentes somam **${top3Pct}%** dos dados.`
      );
    }
  }

  for (const col of columns) {
    if (col.type !== "number" || !col.stats) continue;
    const values = rows
      .map((r) => Number(r[col.name]))
      .filter((n) => !Number.isNaN(n));
    if (values.length < 2) continue;
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const above = values.filter((v) => v > mean * 1.5).length;
    if (above > 0) {
      const nome = toFriendlyName(col.name);
      insights.push(
        `Alguns valores de **${nome}** estão bem acima da média (${above} registro(s)).`
      );
    }
  }

  return insights.slice(0, 12);
}

function buildRankings(
  rows: DataRow[],
  columns: ColumnMeta[]
): RankingsByColumn[] {
  const result: RankingsByColumn[] = [];
  const total = rows.length;
  const textCols = columns.filter(
    (c) => c.type === "text" && (c.stats?.uniqueCount ?? 0) <= 30
  );
  const numCol = columns.find((c) => c.type === "number");

  for (const col of textCols) {
    const count: Record<string, number> = {};
    const sum: Record<string, number> = {};
    for (const row of rows) {
      const v = String(row[col.name] ?? "").trim();
      if (!v) continue;
      count[v] = (count[v] || 0) + 1;
      if (numCol) {
        const n = Number(row[numCol.name]);
        if (!Number.isNaN(n)) sum[v] = (sum[v] || 0) + n;
      }
    }
    const byFreq = Object.entries(count).sort((a, b) => b[1] - a[1]);
    const topByFrequency: RankingItem[] = byFreq
      .slice(0, 5)
      .map(([name, value]) => ({
        name,
        value,
        percent: total > 0 ? (value / total) * 100 : 0,
      }));
    const bottomByFrequency: RankingItem[] = byFreq
      .slice(-5)
      .reverse()
      .map(([name, value]) => ({
        name,
        value,
        percent: total > 0 ? (value / total) * 100 : 0,
      }));
    const bySum = Object.entries(sum).sort((a, b) => b[1] - a[1]);
    const topBySum: RankingItem[] = bySum
      .slice(0, 5)
      .map(([name, value]) => ({ name, value }));
    const bottomBySum: RankingItem[] = bySum
      .slice(-5)
      .reverse()
      .map(([name, value]) => ({ name, value }));
    const lowRelevance: string[] = byFreq
      .filter(([, v]) => v <= 1)
      .map(([name]) => name)
      .slice(0, 5);
    result.push({
      columnName: col.name,
      topByFrequency,
      bottomByFrequency,
      topBySum,
      bottomBySum,
      lowRelevance,
    });
  }
  return result;
}

function buildAttentionItems(rows: DataRow[], columns: ColumnMeta[]): string[] {
  const items: string[] = [];
  const total = rows.length;

  for (const col of columns) {
    if (col.type !== "text" || (col.stats?.uniqueCount ?? 0) > 30) continue;
    const count: Record<string, number> = {};
    for (const row of rows) {
      const v = String(row[col.name] ?? "").trim();
      if (v) count[v] = (count[v] || 0) + 1;
    }
    const entries = Object.entries(count).sort((a, b) => b[1] - a[1]);
    const top2Sum = entries.slice(0, 2).reduce((s, [, n]) => s + n, 0);
    const pct = total > 0 ? (top2Sum / total) * 100 : 0;
    if (pct >= 70) {
      const nome = toFriendlyName(col.name);
      items.push(
        `⚠️ **Maior concentração:** a maior parte dos dados está em poucas opções de **${nome}** (${pct.toFixed(
          0
        )}% em apenas 2). Isso pode indicar dependência em poucas categorias.`
      );
    }
  }

  for (const col of columns) {
    if (col.type !== "text" || (col.stats?.uniqueCount ?? 0) > 20) continue;
    const count: Record<string, number> = {};
    for (const row of rows) {
      const v = String(row[col.name] ?? "").trim();
      if (v) count[v] = (count[v] || 0) + 1;
    }
    const entries = Object.entries(count).sort((a, b) => a[1] - b[1]);
    const low = entries
      .filter(([, n]) => n <= 2)
      .slice(0, 3)
      .map(([name]) => name);
    if (low.length > 0) {
      const nome = toFriendlyName(col.name);
      items.push(
        `📉 **Baixa frequência:** em **${nome}**, estes itens aparecem muito pouco: ${low.join(
          ", "
        )}. Vale revisar se fazem sentido ou se há erros.`
      );
    }
  }

  for (const col of columns) {
    if (col.type !== "number" || !col.stats) continue;
    const values = rows
      .map((r) => Number(r[col.name]))
      .filter((n) => !Number.isNaN(n));
    if (values.length < 10) continue;
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const high = values.filter((v) => v > mean * 2);
    if (high.length > 0) {
      const nome = toFriendlyName(col.name);
      items.push(
        `💡 **Possível oportunidade:** existem **${high.length}** registro(s) de **${nome}** bem acima da média. Podem ser destaques ou outliers para investigar.`
      );
      break;
    }
  }

  return items.slice(0, 6);
}

const defaultFilters: DataFilters = {
  categoryCol: null,
  categoryValue: null,
  dateCol: null,
  dateMin: null,
  dateMax: null,
  numCol: null,
  numMin: null,
  numMax: null,
};

const defaultSort: DataSort = { column: null, direction: "asc" };

function applyFiltersAndSort(
  rows: DataRow[],
  filters: DataFilters,
  sort: DataSort
): DataRow[] {
  let result = [...rows];
  if (filters.categoryCol && filters.categoryValue) {
    result = result.filter(
      (r) =>
        String(r[filters.categoryCol!] ?? "").trim() === filters.categoryValue
    );
  }
  if (filters.dateCol && (filters.dateMin || filters.dateMax)) {
    result = result.filter((r) => {
      const v = String(r[filters.dateCol!] ?? "").trim();
      if (!v) return false;
      const t = new Date(v).getTime();
      if (filters.dateMin && t < new Date(filters.dateMin).getTime())
        return false;
      if (filters.dateMax && t > new Date(filters.dateMax).getTime())
        return false;
      return true;
    });
  }
  if (
    filters.numCol != null &&
    (filters.numMin != null || filters.numMax != null)
  ) {
    result = result.filter((r) => {
      const n = Number(r[filters.numCol!]);
      if (Number.isNaN(n)) return false;
      if (filters.numMin != null && n < filters.numMin) return false;
      if (filters.numMax != null && n > filters.numMax) return false;
      return true;
    });
  }
  if (sort.column) {
    const col = sort.column;
    const dir = sort.direction === "asc" ? 1 : -1;
    result.sort((a, b) => {
      const va = a[col];
      const vb = b[col];
      const na = Number(va);
      const nb = Number(vb);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return dir * (na - nb);
      const sa = String(va ?? "");
      const sb = String(vb ?? "");
      return dir * sa.localeCompare(sb);
    });
  }
  return result;
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [rawRows, setRawRows] = useState<DataRow[]>([]);
  const [columnNames, setColumnNames] = useState<string[]>([]);
  const [analysis, setAnalysis] = useState<ExploratoryResult | null>(null);
  const [hasAnalysis, setHasAnalysis] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<DataFilters>(defaultFilters);
  const [sort, setSort] = useState<DataSort>(defaultSort);

  const displayRows = useMemo(
    () => applyFiltersAndSort(rawRows, filters, sort),
    [rawRows, filters, sort]
  );

  const loadData = (rows: DataRow[], columns: string[]) => {
    setError(null);
    setRawRows(rows);
    setColumnNames(columns);
    setAnalysis(null);
    setHasAnalysis(false);
    setFilters(defaultFilters);
    setSort(defaultSort);
  };

  const runAnalysis = () => {
    if (rawRows.length === 0) {
      setError("Carregue um arquivo CSV antes de iniciar a análise.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const columns: ColumnMeta[] = [];
      for (const colName of columnNames) {
        const values = rawRows.map((r) => r[colName] ?? "");
        const type = inferType(values);
        columns.push(analyzeColumn(colName, values, type));
      }
      const chartData = buildChartSeries(rawRows, columns);
      const summaries = buildSummaries(columns, rawRows.length);
      const firstRead = buildFirstRead(columns, rawRows.length);
      const autoInsights = buildAutoInsights(rawRows, columns);
      const rankings = buildRankings(rawRows, columns);
      const attentionItems = buildAttentionItems(rawRows, columns);
      setAnalysis({
        columns,
        totalRows: rawRows.length,
        chartData,
        summaries,
        firstRead,
        autoInsights,
        rankings,
        attentionItems,
      });
      setHasAnalysis(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao analisar os dados.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearData = () => {
    setRawRows([]);
    setColumnNames([]);
    setAnalysis(null);
    setHasAnalysis(false);
    setError(null);
    setFilters(defaultFilters);
    setSort(defaultSort);
  };

  return (
    <DataContext.Provider
      value={{
        rawRows,
        columnNames,
        displayRows,
        analysis,
        hasAnalysis,
        isLoading,
        error,
        filters,
        sort,
        setFilters,
        setSort,
        loadData,
        runAnalysis,
        clearData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
