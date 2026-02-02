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
import { FiltrosOrdenacao } from "@/components/filtros-ordenacao";
import { ModoOrganizar } from "@/components/modo-organizar";

export function ExplorarMaisSection() {
  const { hasAnalysis } = useData();
  const [open, setOpen] = useState(false);

  if (!hasAnalysis) return null;

  return (
    <section id="explorar-mais" className="py-8 px-4 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <Collapsible open={open} onOpenChange={setOpen}>
          <div className="flex justify-center mb-6">
            <CollapsibleTrigger asChild>
              <Button variant="outline" size="lg" className="gap-2">
                {open ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Ocultar
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Explorar mais (filtros, ordenação e organizar dados)
                  </>
                )}
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent>
            <div className="space-y-8">
              <FiltrosOrdenacao />
              <ModoOrganizar />
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </section>
  );
}
