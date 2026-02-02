"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useData } from "@/lib/data-context";
import { Lightbulb } from "lucide-react";

export function InsightsAutomaticos() {
  const { analysis, hasAnalysis } = useData();

  if (!hasAnalysis || !analysis?.autoInsights?.length) return null;

  return (
    <section id="insights-auto" className="py-12 px-4 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              Insights automáticos
            </CardTitle>
            <CardDescription>
              Frases geradas a partir dos seus dados para ajudar a entender o
              que mais importa.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {analysis.autoInsights.map((line, i) => (
                <li
                  key={i}
                  className="text-muted-foreground leading-relaxed pl-4 border-l-2 border-primary/30"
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
      </div>
    </section>
  );
}
