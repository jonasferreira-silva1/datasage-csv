"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Upload,
  FileSpreadsheet,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Play,
} from "lucide-react";
import { useData, type DataRow } from "@/lib/data-context";

function parseCSVLine(line: string): string[] {
  const values: string[] = [];
  let current = "";
  let insideQuotes = false;
  for (let j = 0; j < line.length; j++) {
    const char = line[j];
    if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === "," && !insideQuotes) {
      values.push(current.trim().replace(/^["']|["']$/g, ""));
      current = "";
    } else {
      current += char;
    }
  }
  values.push(current.trim().replace(/^["']|["']$/g, ""));
  return values;
}

/** Converte valor para número se parecer número, senão mantém string */
function toCellValue(s: string): string | number {
  const t = s.trim();
  if (t === "") return t;
  const num = Number(t.replace(",", "."));
  if (!Number.isNaN(num) && t !== "") return num;
  return t;
}

function parseCSVToRows(text: string): { columns: string[]; rows: DataRow[] } {
  const lines = text
    .trim()
    .split("\n")
    .filter((line) => line.trim().length > 0);
  if (lines.length < 2) {
    throw new Error(
      "O arquivo CSV deve ter pelo menos uma linha de cabeçalho e uma linha de dados."
    );
  }
  const headers = parseCSVLine(lines[0]).map(
    (h, j) => h.trim() || `Coluna_${j}`
  );
  const rows: DataRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    const row: DataRow = {};
    headers.forEach((h, j) => {
      row[h] = toCellValue(values[j] ?? "");
    });
    rows.push(row);
  }
  return { columns: headers, rows };
}

export function UploadSection() {
  const {
    rawRows,
    columnNames,
    loadData,
    runAnalysis,
    clearData,
    isLoading,
    error,
    hasAnalysis,
  } = useData();
  const [fileName, setFileName] = useState<string | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;
      setFileName(file.name);
      setParseError(null);
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = (e.target?.result as string) || "";
        try {
          const { columns, rows } = parseCSVToRows(text);
          if (rows.length === 0)
            throw new Error("Nenhuma linha de dados encontrada no arquivo.");
          setParseError(null);
          loadData(rows, columns);
        } catch (err) {
          const msg =
            err instanceof Error ? err.message : "Erro ao processar o CSV.";
          setParseError(msg);
          loadData([], []);
        }
      };
      reader.onerror = () => {
        setParseError("Erro ao ler o arquivo.");
      };
      reader.readAsText(file, "UTF-8");
    },
    [loadData]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"], "application/vnd.ms-excel": [".csv"] },
    maxFiles: 1,
  });

  const hasData = rawRows.length > 0;

  return (
    <section id="upload" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">Faça sua </span>
            <span className="text-primary">Análise de Dados</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Envie qualquer arquivo CSV. O sistema identifica as colunas
            automaticamente e gera tabelas, gráficos e insights em linguagem
            simples.
          </p>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-primary" />
              Upload de Dados
            </CardTitle>
            <CardDescription>
              Arraste um arquivo CSV ou clique para selecionar. Qualquer
              conjunto de dados com cabeçalho na primeira linha funciona.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!hasData ? (
              <>
                <div
                  {...getRootProps()}
                  className={`
                    border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
                    transition-all duration-300
                    ${
                      isDragActive
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50 hover:bg-secondary/30"
                    }
                  `}
                >
                  <input {...getInputProps()} />
                  <Upload
                    className={`w-12 h-12 mx-auto mb-4 ${
                      isDragActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                  {isDragActive ? (
                    <p className="text-primary font-medium">
                      Solte o arquivo aqui...
                    </p>
                  ) : (
                    <>
                      <p className="text-foreground font-medium mb-2">
                        Arraste e solte seu arquivo CSV aqui
                      </p>
                      <p className="text-muted-foreground text-sm">
                        ou clique para selecionar
                      </p>
                    </>
                  )}
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-primary/10 border border-primary/30">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">{fileName}</p>
                      <p className="text-sm text-muted-foreground">
                        {rawRows.length} linhas · {columnNames.length} colunas
                        carregadas
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      clearData();
                      setFileName(null);
                      setParseError(null);
                    }}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Limpar
                  </Button>
                </div>

                {!hasAnalysis && (
                  <div className="flex flex-col items-center gap-3 p-4 rounded-xl bg-secondary/30 border border-border">
                    <p className="text-foreground font-medium text-center">
                      Dados carregados. Clique no botão abaixo para iniciar a
                      análise exploratória.
                    </p>
                    <Button
                      size="lg"
                      className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={runAnalysis}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                          Analisando...
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5" />
                          Iniciar Análise
                        </>
                      )}
                    </Button>
                  </div>
                )}

                {hasAnalysis && (
                  <p className="text-center text-muted-foreground text-sm">
                    Análise concluída. Role para baixo para ver a tabela dos
                    dados, os insights e os gráficos.
                  </p>
                )}
              </div>
            )}

            {(error || parseError) && (
              <div className="flex items-start gap-2 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive">
                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-medium mb-1">Erro ao processar</p>
                  <p className="text-sm whitespace-pre-line">
                    {parseError || error}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
