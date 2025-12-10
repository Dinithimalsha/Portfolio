// src/data/projects.js

export const projects = [
    {
        id: "strategist-ai",
        title: "Strategist.AI v2.0",
        category: "AI Race Engineer",
        tech: ["Python", "React", "FastAPI", "WebSockets"],
        description: "Cognitive teammate for Sim Racing. Analyzes F1 telemetry in real-time.",
        longDescription: "Strategist.AI is a cognitive teammate that listens to your voice, analyzes telemetry in real-time, and provides strategic advice. Features a dark glassmorphism dashboard, circular fuel gauge, and 4-tire wear visualization.",
        links: { demo: "#", repo: "#" },
        featured: true
    },
    {
        id: "vehicle-digital-twin",
        title: "Vehicle Digital Twin",
        category: "Simulation",
        tech: ["Python", "UE5", "Physics"],
        description: "Real-time F1 vehicle simulation with advanced tire thermodynamics.",
        longDescription: "Creates a digital twin of a Formula 1-style racing vehicle with advanced telemetry, tire physics, thermodynamics, wear modeling, and aerodynamics. Uses WebSocket communication for 60FPS data streaming.",
        links: { demo: "#", repo: "#" },
        featured: true
    },
    {
        id: "cortex-link",
        title: "Cortex-Link",
        category: "Bio-Adaptive Interface",
        tech: ["React", "Three.js", "WebBluetooth", "Eye Tracking"],
        description: "HUD that adapts UI complexity based on operator stress levels.",
        longDescription: "Solves 'Analysis Paralysis' in high-stakes environments. Uses eye tracking and heart rate variability to detect stress, automatically simplifying the UI and filtering data when the operator is overwhelmed.",
        links: { demo: "#", repo: "#" },
        featured: true
    },
    {
        id: "neuro-apex",
        title: "Neuro Apex Copilot",
        category: "Autonomous AI",
        tech: ["PPO RL", "Python", "Stable-Baselines3"],
        description: "Autonomous racing agent using Deep Reinforcement Learning.",
        longDescription: "Built with PPO (Proximal Policy Optimization) and Monte Carlo simulation. Predicts failures in real-time and provides strategic oracle capabilities for F1 2026 regulations.",
        links: { demo: "#", repo: "#" },
        featured: false
    },
    {
        id: "gameplay-ui",
        title: "Gameplay User Interface",
        category: "UE5 Framework",
        tech: ["Unreal Engine 5", "Blueprints", "UMG"],
        description: "Robust, open-source game menu framework with comprehensive settings.",
        longDescription: "Includes settings for TSR/DLSS/FSR/XeSS, audio, and input mapping. Optimized for performance using minimal canvas panels. Features a save system and animated character selection.",
        links: { demo: "#", repo: "#" },
        featured: false
    },
    {
        id: "greenbin",
        title: "Greenbin Smart Sort",
        category: "Web App",
        tech: ["React", "Vite", "Tailwind", "Shadcn"],
        description: "Modern recycling assistant application built for speed.",
        longDescription: "A Lovable project built with Vite and Shadcn-UI. Focuses on user education for recycling sorting using a clean, accessible interface.",
        links: { demo: "https://lovable.dev/projects/5dfc06fd-453a-4636-ac9f-79721f44f1a6", repo: "#" },
        featured: false
    },
    {
        id: "inventory-pro",
        title: "Inventory Pro",
        category: "SaaS Dashboard",
        tech: ["React", "TypeScript", "Vite"],
        description: "High-performance inventory management system.",
        longDescription: "Built for scalability using React and Tailwind CSS. Features efficient state management and a responsive design for warehouse operations.",
        links: { demo: "https://lovable.dev/projects/04ab26d5-49b0-4a08-a672-2ff2b0b8b816", repo: "#" },
        featured: false
    },
    {
        id: "ability-system",
        title: "Gameplay Ability System",
        category: "Game Mechanics",
        tech: ["Unreal Engine", "GAS"],
        description: "Modular ability system for complex RPG character mechanics.",
        longDescription: "Enables easy creation of character abilities, buffs, and effects. Supports animations, input binding, and multiplayer replication.",
        links: { demo: "#", repo: "#" },
        featured: false
    }
];
