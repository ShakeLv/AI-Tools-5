/**
 * Centralized AI Tools Data Layer
 * Contains all tool definitions, categories, and TypeScript interfaces
 */

// ============================================================================
// Type Definitions
// ============================================================================

export interface Tool {
    id: string;
    name: string;
    description: string;
    category: Category;
    url: string;
    icon: string;  // Lucide icon name
    featured?: boolean;
    pricing: "free" | "freemium" | "paid";
    tags: string[];
}

export type Category =
    | "all"
    | "text-generation"
    | "image"
    | "code"
    | "audio"
    | "video"
    | "productivity";

export interface CategoryInfo {
    id: Category;
    label: string;
    icon: string;  // Lucide icon name
}

// ============================================================================
// Categories Configuration
// ============================================================================

export const categories: CategoryInfo[] = [
    { id: "all", label: "All Tools", icon: "LayoutGrid" },
    { id: "text-generation", label: "Text Generation", icon: "MessageSquare" },
    { id: "image", label: "Image", icon: "Image" },
    { id: "code", label: "Code", icon: "Code" },
    { id: "audio", label: "Audio", icon: "AudioLines" },
    { id: "video", label: "Video", icon: "Video" },
    { id: "productivity", label: "Productivity", icon: "Zap" },
];

// ============================================================================
// Tools Data
// ============================================================================

export const tools: Tool[] = [
    {
        id: "chatgpt",
        name: "ChatGPT",
        description: "Advanced conversational AI for content creation, analysis, and problem-solving with natural language understanding.",
        category: "text-generation",
        url: "https://chat.openai.com",
        icon: "MessageCircle",
        featured: true,
        pricing: "freemium",
        tags: ["conversation", "writing", "analysis"],
    },
    {
        id: "claude",
        name: "Claude",
        description: "Anthropic's AI assistant known for nuanced understanding, safety, and long-context conversations.",
        category: "text-generation",
        url: "https://claude.ai",
        icon: "Brain",
        featured: true,
        pricing: "freemium",
        tags: ["conversation", "writing", "research"],
    },
    {
        id: "midjourney",
        name: "Midjourney",
        description: "Create stunning, artistic images from text descriptions with unparalleled aesthetic quality.",
        category: "image",
        url: "https://midjourney.com",
        icon: "Palette",
        featured: true,
        pricing: "paid",
        tags: ["art", "design", "creative"],
    },
    {
        id: "dall-e",
        name: "DALL·E 3",
        description: "OpenAI's latest image generation model with improved accuracy and creative capabilities.",
        category: "image",
        url: "https://openai.com/dall-e-3",
        icon: "Sparkles",
        featured: false,
        pricing: "paid",
        tags: ["art", "design", "photorealistic"],
    },
    {
        id: "github-copilot",
        name: "GitHub Copilot",
        description: "AI-powered code completion and suggestion tool that helps developers write code faster.",
        category: "code",
        url: "https://github.com/features/copilot",
        icon: "GitBranch",
        featured: true,
        pricing: "paid",
        tags: ["coding", "autocomplete", "productivity"],
    },
    {
        id: "cursor",
        name: "Cursor",
        description: "AI-first code editor built for pair programming with AI, featuring intelligent code generation.",
        category: "code",
        url: "https://cursor.sh",
        icon: "Terminal",
        featured: false,
        pricing: "freemium",
        tags: ["coding", "editor", "AI pair programming"],
    },
    {
        id: "elevenlabs",
        name: "ElevenLabs",
        description: "Create natural-sounding voiceovers and clone voices with cutting-edge speech synthesis.",
        category: "audio",
        url: "https://elevenlabs.io",
        icon: "Mic",
        featured: true,
        pricing: "freemium",
        tags: ["voice", "speech", "synthesis"],
    },
    {
        id: "suno",
        name: "Suno",
        description: "Generate original music and songs from text prompts with AI-powered composition.",
        category: "audio",
        url: "https://suno.ai",
        icon: "Music",
        featured: false,
        pricing: "freemium",
        tags: ["music", "generation", "creative"],
    },
    {
        id: "runway",
        name: "Runway",
        description: "Next-generation video creation suite with AI-powered editing, effects, and generation.",
        category: "video",
        url: "https://runwayml.com",
        icon: "Film",
        featured: true,
        pricing: "freemium",
        tags: ["video", "editing", "effects"],
    },
    {
        id: "pika",
        name: "Pika",
        description: "Create and edit videos with AI, featuring text-to-video and image-to-video capabilities.",
        category: "video",
        url: "https://pika.art",
        icon: "Clapperboard",
        featured: false,
        pricing: "freemium",
        tags: ["video", "generation", "creative"],
    },
    {
        id: "notion-ai",
        name: "Notion AI",
        description: "AI-powered writing assistant integrated into Notion for drafting, summarizing, and brainstorming.",
        category: "productivity",
        url: "https://notion.so/product/ai",
        icon: "FileText",
        featured: false,
        pricing: "paid",
        tags: ["writing", "notes", "organization"],
    },
    {
        id: "perplexity",
        name: "Perplexity",
        description: "AI-powered search engine that provides direct answers with cited sources and real-time information.",
        category: "productivity",
        url: "https://perplexity.ai",
        icon: "Search",
        featured: true,
        pricing: "freemium",
        tags: ["search", "research", "answers"],
    },
    {
        id: "grok",
        name: "Grok",
        description: "xAI's witty and rebellious AI assistant with real-time knowledge from X.",
        category: "text-generation",
        url: "https://grok.com/",
        icon: "MessageSquareQuote",
        featured: false,
        pricing: "paid",
        tags: ["chat", "real-time", "xai"],
    },
    {
        id: "gemini",
        name: "Gemini",
        description: "Google's most capable AI model, built from the ground up to be multimodal.",
        category: "text-generation",
        url: "https://gemini.google.com/app",
        icon: "Sparkles",
        featured: true,
        pricing: "freemium",
        tags: ["multimodal", "google", "chat"],
    },
    {
        id: "deepseek",
        name: "DeepSeek",
        description: "An advanced LLM focused on coding and reasoning capabilities.",
        category: "text-generation",
        url: "https://chat.deepseek.com/",
        icon: "Code",
        featured: false,
        pricing: "freemium",
        tags: ["coding", "reasoning", "open-source"],
    },
    {
        id: "tongyi",
        name: "Tongyi Qianwen",
        description: "Alibaba Cloud's large language model with strong multilingual and reasoning abilities.",
        category: "text-generation",
        url: "https://www.qianwen.com/",
        icon: "Globe",
        featured: false,
        pricing: "freemium",
        tags: ["multilingual", "alibaba", "chat"],
    },
    {
        id: "kimi",
        name: "Kimi",
        description: "Moonshot AI's assistant with massive context window capabilities for research and analysis.",
        category: "text-generation",
        url: "https://www.kimi.com/ok-computer",
        icon: "FileText",
        featured: false,
        pricing: "freemium",
        tags: ["long-context", "research", "chat"],
    },
    {
        id: "openrouter",
        name: "OpenRouter",
        description: "A unified interface to access and compare the world's best AI models.",
        category: "productivity",
        url: "https://openrouter.ai/",
        icon: "Network",
        featured: false,
        pricing: "paid",
        tags: ["api", "aggregator", "developer"],
    },
    {
        id: "coze",
        name: "Coze",
        description: "No-code platform for building, debugging, and publishing AI bots.",
        category: "productivity",
        url: "https://www.coze.com/",
        icon: "Bot",
        featured: false,
        pricing: "freemium",
        tags: ["bots", "no-code", "platform"],
    },
    {
        id: "napkin",
        name: "Napkin",
        description: "Visual AI that turns text into storytelling visuals and diagrams.",
        category: "productivity",
        url: "https://app.napkin.ai/signin",
        icon: "PenTool",
        featured: false,
        pricing: "freemium",
        tags: ["visuals", "diagrams", "storytelling"],
    },
    {
        id: "notebooklm",
        name: "NotebookLM",
        description: "AI research assistant that grounds its answers in your own documents.",
        category: "productivity",
        url: "https://notebooklm.google.com/",
        icon: "Book",
        featured: true,
        pricing: "free",
        tags: ["research", "notes", "rag"],
    },
    {
        id: "remio",
        name: "Remio",
        description: "Local-first AI memory and personal knowledge base that parses files, webpages, recordings, emails, messages, images, and notes into local indexes for focused context retrieval.",
        category: "productivity",
        url: "https://remio.ai/",
        icon: "Database",
        featured: false,
        pricing: "freemium",
        tags: ["memory", "knowledge-base", "local-first"],
    },
    {
        id: "zenmux",
        name: "ZenMux",
        description: "Unified API gateway and orchestration platform for accessing and co-scheduling multiple AI models.",
        category: "productivity",
        url: "https://zenmux.ai/",
        icon: "Layers",
        featured: false,
        pricing: "paid",
        tags: ["api", "orchestration", "developer"],
    },
    {
        id: "n8n",
        name: "n8n",
        description: "Workflow automation tool with AI capabilities for connecting apps and data.",
        category: "productivity",
        url: "https://n8n.io/",
        icon: "Workflow",
        featured: false,
        pricing: "freemium",
        tags: ["automation", "workflow", "low-code"],

        
    },

    {
  id: "beautiful-ai",
  name: "Beautiful.ai",
  description: "An AI-powered presentation tool that automatically applies design rules to your slides in real-time.",
  category: "productivity",
  url: "https://www.beautiful.ai/",
  icon: "Presentation",
  featured: true,
  pricing: "freemium",
  tags: ["Presentations", "AI Design", "Automation"]
}
];

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Filter tools by category
 */
export function filterToolsByCategory(toolList: Tool[], category: Category): Tool[] {
    if (category === "all") return toolList;
    return toolList.filter((tool) => tool.category === category);
}

/**
 * Get featured tools
 */
export function getFeaturedTools(toolList: Tool[]): Tool[] {
    return toolList.filter((tool) => tool.featured);
}

/**
 * Search tools by name or description
 */
export function searchTools(toolList: Tool[], query: string): Tool[] {
    const lowerQuery = query.toLowerCase();
    return toolList.filter(
        (tool) =>
            tool.name.toLowerCase().includes(lowerQuery) ||
            tool.description.toLowerCase().includes(lowerQuery) ||
            tool.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
}
