import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getPosTagResult } from "@/data/pos-tagger";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRightIcon, LoaderIcon } from "lucide-react";
import React from "react";

export const Route = createFileRoute("/demo/tagger/")({
  component: RouteComponent,
});

function RouteComponent() {
  const [value, setValue] = React.useState("");
  const predict = useQuery({
    enabled: false,
    queryKey: ["pos-tag"],
    gcTime: 0,
    queryFn: async () => {
      return await getPosTagResult(value);
    },
  });

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-10 sm:px-6 sm:py-16">
      <div>
        <p className="eyebrow">Demo · 2024</p>
        <h1 className="mt-2 font-serif text-4xl leading-[1.05] tracking-tight text-balance">
          POS Tagging for Informal Data in Platform X Using Word2Vec and
          Bidirectional LSTM
        </h1>
        <a
          target="_blank"
          rel="noreferrer"
          href="https://ieeexplore.ieee.org/document/10845574"
          className="text-brand mt-3 inline-block text-sm font-medium hover:underline"
        >
          IEEE Xplore ↗
        </a>
      </div>
      <p className="text-muted-foreground text-pretty">
        Unstructured and informal Indonesian text poses challenges for NLP tasks
        like POS tagging. This study applies a Bidirectional LSTM with Skip-Gram
        word embeddings to capture contextual and semantic meaning, achieving a
        94.52% F1 score. The approach shows strong potential for improving
        linguistic analysis and broader NLP applications in Indonesian.
      </p>
      <div>
        <div className="space-y-2">
          <p className="eyebrow">Insert your text (max 74 tokens)</p>
          <div className="flex items-center gap-2">
            <Input
              value={value}
              onChange={(v) => setValue(v.target.value)}
              className="bg-surface border-line h-10 rounded-[4px] shadow-none"
              placeholder="Aku suka makan nasi goreng"
            />
            <Button
              onClick={() => {
                predict.refetch();
              }}
              disabled={predict.isFetching}
              size="icon"
              className="bg-brand text-background size-10 rounded-[4px] hover:opacity-90"
            >
              {predict.isFetching ? (
                <LoaderIcon className="animate-spin" />
              ) : (
                <ArrowRightIcon />
              )}
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {predict.data?.result.map(([word, tag], i) => {
              return (
                <p
                  key={i}
                  className="panel flex items-baseline gap-1.5 px-2 py-1"
                >
                  <span>{word}</span>
                  <span className="text-brand font-mono text-[11px]">
                    {tag}
                  </span>
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
