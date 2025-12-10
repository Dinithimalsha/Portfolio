// src/data/tech.js

export const techStack = [
    // Frontend
    { name: "React", category: "Frontend", icon: "⚛️" },
    { name: "Next.js", category: "Frontend", icon: "▲" },
    { name: "TypeScript", category: "Frontend", icon: "📘" },
    { name: "Tailwind CSS", category: "Frontend", icon: "🎨" },
    { name: "Framer Motion", category: "Frontend", icon: "✨" },
    { name: "Shadcn-ui", category: "Frontend", icon: "🎭" },

    // Game Dev & Simulation
    { name: "Unreal Engine 5", category: "Simulation", icon: "🎮" },
    { name: "C++", category: "Simulation", icon: "⚙️" },
    { name: "Blueprints", category: "Simulation", icon: "📐" },
    { name: "GAS", category: "Simulation", icon: "⚡" },
    { name: "UMG", category: "Simulation", icon: "🖼️" },

    // AI & Data Science
    { name: "Python", category: "AI", icon: "🐍" },
    { name: "PyTorch", category: "AI", icon: "🔥" },
    { name: "Stable-Baselines3", category: "AI", icon: "🤖" },
    { name: "SHAP", category: "AI", icon: "📊" },

    // Backend & Real-Time
    { name: "FastAPI", category: "Backend", icon: "⚡" },
    { name: "Node.js", category: "Backend", icon: "💚" },
    { name: "WebSockets", category: "Backend", icon: "🔌" },
    { name: "UDP", category: "Backend", icon: "📡" },

    // Tools & DevOps
    { name: "Docker", category: "DevOps", icon: "🐳" },
    { name: "GitHub Actions", category: "DevOps", icon: "🔄" },
    { name: "Vite", category: "Tools", icon: "⚡" },
    { name: "Figma", category: "Tools", icon: "🎨" },
];

// Get tech by category
export const getTechByCategory = (category) =>
    techStack.filter(tech => tech.category === category);

// Get all categories
export const getCategories = () =>
    [...new Set(techStack.map(tech => tech.category))];

// Core specializations for quick display
export const coreSpecializations = {
    frontend: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    simulation: ["Unreal Engine 5", "C++", "Blueprints", "GAS"],
    ai: ["Python", "PyTorch", "Reinforcement Learning", "SHAP"],
    realtime: ["WebSockets", "UDP", "60Hz Telemetry", "FastAPI"]
};
