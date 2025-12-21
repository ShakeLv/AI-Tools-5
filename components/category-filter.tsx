"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import { categories, type Category } from "@/src/data/tools";

interface CategoryFilterProps {
    selectedCategory: Category;
    onCategoryChange: (category: Category) => void;
}

/**
 * Horizontal scrollable category filter with animated active state.
 * Features pill-style buttons with smooth transitions.
 */
export function CategoryFilter({
    selectedCategory,
    onCategoryChange,
}: CategoryFilterProps) {
    return (
        <div className="w-full overflow-x-auto scrollbar-hide py-4">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-2 px-6 min-w-max mx-auto max-w-7xl"
            >
                {categories.map((category, index) => {
                    const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
                    const isActive = selectedCategory === category.id;

                    return (
                        <motion.button
                            key={category.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            onClick={() => onCategoryChange(category.id)}
                            className={cn(
                                "relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap",
                                "border border-transparent",
                                isActive
                                    ? "bg-foreground text-background shadow-lg"
                                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground hover:border-border/50"
                            )}
                        >
                            {IconComponent && <IconComponent className="w-4 h-4" />}
                            {category.label}
                            {isActive && (
                                <motion.div
                                    layoutId="activeCategory"
                                    className="absolute inset-0 rounded-full bg-foreground -z-10"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </motion.button>
                    );
                })}
            </motion.div>
        </div>
    );
}
