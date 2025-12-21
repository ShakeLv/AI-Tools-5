"use client";

import { useState } from "react";
import { Hero } from "@/components/hero";
import { CategoryFilter } from "@/components/category-filter";
import { ToolGrid } from "@/components/tool-grid";
import { tools, filterToolsByCategory, type Category } from "@/src/data/tools";

/**
 * AI Tools Directory - Main Page
 * Features premium design with functional category filtering
 */
export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const filteredTools = filterToolsByCategory(tools, selectedCategory);

  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <ToolGrid tools={filteredTools} />

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-sm text-muted-foreground border-t border-border/50">
        <p>© 2024 AI Tools Directory. Curated with ❤️</p>
      </footer>
    </main>
  );
}

