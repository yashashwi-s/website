import { arrasCanonicalUrl, arrasProduct } from "./arras-product";

export const projects = [
  {
    title: "SonoKeep",
    description:
      "A free, open-source music player for Mac. Play lossless audio and organize your albums without moving or rewriting your files.",
    tags: ["Swift", "Core Audio", "SQLite", "macOS"],
    github: "https://github.com/yashashwi-s/sonokeep",
    live: "https://sonokeep.com/",
    type: "personal",
    featured: true,
    order: 2,
  },
  {
    title: "Fadeo",
    archived: true,
    description:
      "A Mac menu bar app that switched or faded audio when you changed apps, moved between desktops or joined a meeting.",
    tags: ["Swift", "SwiftUI", "macOS", "Audio"],
    github: "https://github.com/yashashwi-s/Fadeo",
    live: "https://puremac.yashashwi.me/fadeo",
    type: "personal",
    featured: false,
    emoji: "🔊",
    color: "#67e4d2", // Fadeo's own accent teal
    image: "/puremac/fadeo/screenshot-workspaces.png",
    order: 5,
  },
  {
    title: arrasProduct.name,
    description:
      "Mac photo widgets and editable desktop collages at each image’s true aspect ratio. Arras is free on the Mac App Store, with open source code and optional Arras Pro. Link Photos albums or Finder folders, add GIFs or muted videos, reuse appearance, keep reference notes and save desktop setups.",
    tags: ["Swift", "SwiftUI", "AppKit", "Core Animation"],
    github: arrasProduct.repositoryUrl,
    live: arrasCanonicalUrl,
    type: "personal",
    featured: true,
    emoji: "🖼️",
    color: "#ff6b6b", // Coral
    image: "/puremac/arras/features/collages.webp",
    order: 1,
  },
  {
    title: "CodeForge",
    description:
      "A competitive programming platform with Codeforces integration. Host custom contests, track performance analytics, get personalized problem recommendations, and compete on ICPC-style leaderboards.",
    tags: ["React", "Node.js", "MongoDB", "Codeforces API"],
    github: "https://github.com/yashashwi-s/CodeForge",
    live: "https://code-forge-one.vercel.app/",
    type: "personal",
    featured: true,
    emoji: "🔥",
    color: "#feca57", // Yellow
    order: 60,
  },
  {
    title: "FFA-Pacman",
    description:
      "Custom multi-agent Pacman environment built from scratch using PettingZoo. Agents compete to collect energy, eliminate each other, and survive — trained with DQN via Stable Baselines3.",
    tags: ["Python", "Deep RL", "PettingZoo", "SB3"],
    github: "https://github.com/yashashwi-s/FFA-Pacman",
    live: null,
    type: "personal",
    featured: true,
    emoji: "👾",
    color: "#ff9ff3", // Pink
    order: 70,
  },
  {
    title: "OMR-Checker",
    description:
      "A plug-and-play OMR sheet scanner and grader. Generate printable templates, scan filled sheets, and auto-grade them against an answer key.",
    tags: ["Python", "OpenCV", "Computer Vision"],
    github: "https://github.com/yashashwi-s/OMR-Checker",
    live: "https://omr-checker-orcin.vercel.app",
    type: "personal",
    featured: false,
    emoji: "📝",
    color: "#48dbfb", // Cyan
    order: 20,
  },
  {
    title: "chess-mcts",
    description:
      "A chess engine powered by Monte Carlo Tree Search. Currently under active development.",
    tags: ["Python", "MCTS", "Game AI"],
    github: "https://github.com/yashashwi-s/chess-mtcs",
    live: null,
    type: "personal",
    featured: false,
    wip: true,
    emoji: "♟️",
    color: "#1dd1a1", // Mint
    order: 30,
  },
  {
    title: "Multi-Agent-RL",
    description:
      "Research notes and presentation on multi-agent reinforcement learning, based on foundational IEEE publications.",
    tags: ["TeX", "Research", "MARL"],
    github: "https://github.com/yashashwi-s/Multi-Agent-RL",
    live: null,
    type: "personal",
    featured: false,
    emoji: "🤖",
    color: "#54a0ff", // Light Blue
    order: 80,
  },
  {
    title: "pyFOOMB",
    description:
      "Fork of pyFOOMB — a Python framework for object-oriented modelling of bioprocesses. Contributed as part of my undergraduate project.",
    tags: ["Python", "Bioprocess", "ODE Solvers"],
    github: "https://github.com/yashashwi-s/pyFOOMB",
    live: null,
    type: "personal",
    featured: false,
    emoji: "🧪",
    color: "#00d2d3", // Teal
    order: 40,
  },
  {
    title: "TDigest",
    description:
      "High-performance C++17 streaming quantile estimator. Features concurrent ingestion, adaptive summarization, and benchmarking for real-time data processing.",
    tags: ["C++", "Algorithms", "Multithreading"],
    github: "https://github.com/Grimreaper00025/TDigest",
    live: null,
    type: "personal", // changed
    featured: false,
    emoji: "📈",
    color: "#ff9f43", // Orange
    order: 50,
  },
  {
    title: "EduBridge",
    description: "An educational platform connecting learners and educators.",
    tags: ["JavaScript", "Web App"],
    github: "https://github.com/conjectureguy/EduBridge",
    live: null,
    type: "personal", // changed
    featured: false,
    emoji: "🎓",
    color: "#5f27cd", // Purple
    order: 90,
  },
  {
    title: "DIAMBRA Docs",
    description:
      "Contributed RLInduction — documentation for a reinforcement learning project where a agents are made to learn how to fight in a game like TEKKEN.",
    tags: ["Documentation", "RL", "Open Source"],
    github: "https://github.com/diambra/docs",
    live: "https://docs.diambra.ai",
    type: "contribution",
    featured: false,
    emoji: "📚",
    color: "#c8d6e5", // Grey
    order: 100,
  },
];
