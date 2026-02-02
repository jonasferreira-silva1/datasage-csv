"use client";

import { useState } from "react";
import { useData } from "@/lib/data-context";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { DataTableSection } from "@/components/data-table-section";
import { DynamicInsights } from "@/components/dynamic-insights";

export function VerDetalhesSection() {
  const { hasAnalysis } = useData();
  const [open, setOpen] = useState(false);

  if (!hasAnalysis) return null;

  return (
    <section id="ver-detalhes" className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <Collapsible open={open} onOpenChange={setOpen}>
          <div className="flex justify-center">
            <CollapsibleTrigger asChild>
              <Button variant="outline" size="lg" className="gap-2">
                {open ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Ocultar detalhes
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Ver detalhes (tabela e resumo das colunas)
                  </>
                )}
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent>
            <div className="pt-8 space-y-12">
              <DataTableSection />
              <DynamicInsights />
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </section>
  );
}
