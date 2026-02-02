"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useData, toFriendlyName } from "@/lib/data-context";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Table as TableIcon } from "lucide-react";

const PAGE_SIZE = 10;

export function DataTableSection() {
  const { rawRows, displayRows, columnNames, hasAnalysis } = useData();
  const [page, setPage] = useState(0);

  if (!hasAnalysis || displayRows.length === 0) return null;

  const totalPages = Math.ceil(displayRows.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const pageRows = displayRows.slice(start, start + PAGE_SIZE);
  const isFiltered = displayRows.length !== rawRows.length;

  return (
    <section id="tabela-dados" className="py-20 px-4 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">Tabela dos </span>
            <span className="text-primary">Dados</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Visualização dos dados brutos do seu arquivo. Cada coluna representa
            um campo e cada linha um registro.
          </p>
        </div>

        <Card className="bg-card border-border overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TableIcon className="w-5 h-5 text-primary" />
              Dados carregados ({displayRows.length} linhas
              {isFiltered ? " (filtradas)" : ""} · {columnNames.length} colunas)
            </CardTitle>
            <CardDescription>
              Use a paginação abaixo para navegar.{" "}
              {isFiltered && "Filtros e ordenação estão aplicados."} Os números
              são exibidos no formato do arquivo; textos e datas aparecem como
              estão.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-12 text-center font-bold">
                      #
                    </TableHead>
                    {columnNames.map((col) => (
                      <TableHead
                        key={col}
                        className="font-bold whitespace-nowrap"
                        title={col}
                      >
                        {toFriendlyName(col)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pageRows.map((row, idx) => (
                    <TableRow key={start + idx}>
                      <TableCell className="text-center text-muted-foreground font-medium">
                        {start + idx + 1}
                      </TableCell>
                      {columnNames.map((col) => (
                        <TableCell
                          key={col}
                          className="whitespace-nowrap max-w-[200px] truncate"
                        >
                          {row[col] !== undefined && row[col] !== null
                            ? String(row[col])
                            : "—"}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/20">
                <p className="text-sm text-muted-foreground">
                  Página {page + 1} de {totalPages} · linhas {start + 1} a{" "}
                  {Math.min(start + PAGE_SIZE, displayRows.length)} de{" "}
                  {displayRows.length}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={page === 0}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Anterior
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setPage((p) => Math.min(totalPages - 1, p + 1))
                    }
                    disabled={page >= totalPages - 1}
                  >
                    Próxima
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
