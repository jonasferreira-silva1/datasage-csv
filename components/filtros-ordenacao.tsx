"use client";

import {
  useData,
  toFriendlyName,
  type DataFilters,
  type DataSort,
} from "@/lib/data-context";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Filter, X } from "lucide-react";
import { useMemo } from "react";

export function FiltrosOrdenacao() {
  const {
    analysis,
    hasAnalysis,
    filters,
    setFilters,
    sort,
    setSort,
    rawRows,
    displayRows,
  } = useData();

  if (!hasAnalysis || !analysis) return null;

  const textCols = analysis.columns.filter((c) => c.type === "text");
  const dateCols = analysis.columns.filter((c) => c.type === "date");
  const numCols = analysis.columns.filter((c) => c.type === "number");

  const categoryValues = useMemo(() => {
    if (!filters.categoryCol) return [];
    const set = new Set<string>();
    rawRows.forEach((r) => {
      const v = String(r[filters.categoryCol!] ?? "").trim();
      if (v) set.add(v);
    });
    return Array.from(set).sort();
  }, [rawRows, filters.categoryCol]);

  const hasActiveFilters =
    !!filters.categoryValue ||
    !!filters.dateMin ||
    !!filters.dateMax ||
    filters.numMin != null ||
    filters.numMax != null;

  const clearFilters = () => {
    setFilters({
      categoryCol: null,
      categoryValue: null,
      dateCol: null,
      dateMin: null,
      dateMax: null,
      numCol: null,
      numMin: null,
      numMax: null,
    });
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary" />
          Filtros e ordenação
        </CardTitle>
        <CardDescription>
          <strong className="text-foreground">O que é isso:</strong> aqui você
          pode &quot;ver só parte&quot; dos dados (filtrar por categoria, data
          ou valor) ou mudar a ordem das linhas (ordenar). A tabela abaixo passa
          a mostrar só o que você escolheu. Tudo no seu navegador.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm">Filtrar por categoria</Label>
            <div className="flex gap-2 mt-1">
              <Select
                value={filters.categoryCol ?? ""}
                onValueChange={(v) =>
                  setFilters((f) => ({
                    ...f,
                    categoryCol: v || null,
                    categoryValue: null,
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Coluna" />
                </SelectTrigger>
                <SelectContent>
                  {textCols.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {toFriendlyName(c.name)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={filters.categoryValue ?? ""}
                onValueChange={(v) =>
                  setFilters((f) => ({ ...f, categoryValue: v || null }))
                }
                disabled={!filters.categoryCol}
              >
                <SelectTrigger className="min-w-[120px]">
                  <SelectValue placeholder="Valor" />
                </SelectTrigger>
                <SelectContent>
                  {categoryValues.map((v) => (
                    <SelectItem key={v} value={v}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="text-sm">Filtrar por data</Label>
            <div className="flex gap-2 mt-1">
              <Select
                value={filters.dateCol ?? ""}
                onValueChange={(v) =>
                  setFilters((f) => ({
                    ...f,
                    dateCol: v || null,
                    dateMin: null,
                    dateMax: null,
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Coluna data" />
                </SelectTrigger>
                <SelectContent>
                  {dateCols.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {toFriendlyName(c.name)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="date"
                placeholder="De"
                value={filters.dateMin ?? ""}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, dateMin: e.target.value || null }))
                }
                className="max-w-[140px]"
              />
              <Input
                type="date"
                placeholder="Até"
                value={filters.dateMax ?? ""}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, dateMax: e.target.value || null }))
                }
                className="max-w-[140px]"
              />
            </div>
          </div>

          <div>
            <Label className="text-sm">Filtrar por valor (mín/máx)</Label>
            <div className="flex gap-2 mt-1">
              <Select
                value={filters.numCol ?? ""}
                onValueChange={(v) =>
                  setFilters((f) => ({
                    ...f,
                    numCol: v || null,
                    numMin: null,
                    numMax: null,
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Coluna numérica" />
                </SelectTrigger>
                <SelectContent>
                  {numCols.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {toFriendlyName(c.name)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                placeholder="Mín"
                value={filters.numMin ?? ""}
                onChange={(e) =>
                  setFilters((f) => ({
                    ...f,
                    numMin:
                      e.target.value === "" ? null : Number(e.target.value),
                  }))
                }
                className="max-w-[100px]"
              />
              <Input
                type="number"
                placeholder="Máx"
                value={filters.numMax ?? ""}
                onChange={(e) =>
                  setFilters((f) => ({
                    ...f,
                    numMax:
                      e.target.value === "" ? null : Number(e.target.value),
                  }))
                }
                className="max-w-[100px]"
              />
            </div>
          </div>

          <div>
            <Label className="text-sm">Ordenar</Label>
            <div className="flex gap-2 mt-1">
              <Select
                value={sort.column ?? ""}
                onValueChange={(v) =>
                  setSort((s) => ({ ...s, column: v || null }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Coluna" />
                </SelectTrigger>
                <SelectContent>
                  {analysis.columns.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {toFriendlyName(c.name)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={sort.direction}
                onValueChange={(v: "asc" | "desc") =>
                  setSort((s) => ({ ...s, direction: v }))
                }
              >
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="asc">Crescente (A→Z)</SelectItem>
                  <SelectItem value="desc">Decrescente (Z→A)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Exibindo {displayRows.length} de {rawRows.length} linhas
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="gap-1"
            >
              <X className="w-4 h-4" />
              Limpar filtros
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
