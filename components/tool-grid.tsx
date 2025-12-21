"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ToolCard } from "@/components/tool-card";
import { type Tool } from "@/src/data/tools";

interface ToolGridProps {
    tools: Tool[];
}

/**
 * Responsive grid layout for tool cards with animated
 * entry/exit transitions using Framer Motion.
 */
export function ToolGrid({ tools }: ToolGridProps) {
    return (
        <section className="px-6 py-8 max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
                {tools.length > 0 ? (
                    <motion.div
                        key="grid"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        {tools.map((tool, index) => (
                            <ToolCard key={tool.id} tool={tool} index={index} />
                        ))}
                    </motion.div>
                ) : (
                    <motion.div
                        key="empty"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col items-center justify-center py-20 text-center"
                    >
                        <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                            <span className="text-2xl">🔍</span>
                        </div>
                        <h3 className="text-lg font-medium mb-2">No tools found</h3>
                        <p className="text-muted-foreground text-sm">
                            Try selecting a different category
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
