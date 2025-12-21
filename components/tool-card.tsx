"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Tool } from "@/src/data/tools";
import { Badge } from "@/components/ui/badge";

interface ToolCardProps {
    tool: Tool;
    index: number;
}

/**
 * Premium glassmorphism tool card with hover effects,
 * gradient border glow, and smooth animations.
 */
export function ToolCard({ tool, index }: ToolCardProps) {
    const IconComponent = Icons[tool.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;

    const pricingColors = {
        free: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
        freemium: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
        paid: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    };

    return (
        <motion.a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group relative block"
        >
            {/* Gradient border glow on hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />

            {/* Card content */}
            <div className="relative flex flex-col h-full p-6 rounded-2xl bg-card/80 backdrop-blur-md border border-border/50 transition-all duration-300 group-hover:border-transparent group-hover:bg-card">
                {/* Header with icon and external link */}
                <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 border border-purple-500/10">
                        {IconComponent && (
                            <IconComponent className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                        )}
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Title and featured badge */}
                <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-lg group-hover:text-foreground transition-colors">
                        {tool.name}
                    </h3>
                    {tool.featured && (
                        <Badge variant="secondary" className="text-xs">
                            Featured
                        </Badge>
                    )}
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                    {tool.description}
                </p>

                {/* Footer with pricing and tags */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                    <Badge
                        variant="outline"
                        className={cn("capitalize text-xs", pricingColors[tool.pricing])}
                    >
                        {tool.pricing}
                    </Badge>
                    <div className="flex items-center gap-1">
                        {tool.tags.slice(0, 2).map((tag) => (
                            <span
                                key={tag}
                                className="text-xs text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.a>
    );
}
