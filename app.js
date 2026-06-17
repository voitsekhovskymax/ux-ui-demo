// Define metadata and design tokens for all 49 UI systems
const themesData = [
    {
        id: 1,
        name: "Minimalism & Swiss Style",
        category: "minimal",
        desc: "Strict grid layouts, high typography readability, and absolute functional simplicity.",
        weight: "Light / Ultra Balanced",
        ux: "Absolute clarity, zero distraction, maximum data focus.",
        bestFor: "Enterprise dashboards, workout logging, documentation.",
        tokens: {
            font: "'Inter', sans-serif",
            bg: "#f8f9fa",
            cardBg: "#ffffff",
            cardBorder: "1px solid #e9ecef",
            cardShadow: "0 1px 3px rgba(0,0,0,0.05)",
            primaryColor: "#000000",
            primaryText: "#ffffff",
            secondaryColor: "#ffffff",
            secondaryText: "#000000",
            secondaryBorder: "1px solid #000000",
            textMain: "#1a1a1a",
            textMuted: "#6c757d",
            inputBg: "#f1f3f5",
            inputBorder: "1px solid transparent",
            inputRadius: "4px",
            cardRadius: "4px",
            btnRadius: "4px",
            tabBg: "#ffffff",
            tabBorder: "1px solid #e9ecef",
            accent: "#000000",
            titleWeight: "700"
        }
    },
    {
        id: 2,
        name: "Neumorphism (Soft UI)",
        category: "skeuo",
        desc: "Extruded mockups using double shadows for simulated tactile push buttons.",
        weight: "Medium / Tactile & Organic",
        ux: "Familiarity, softness, encouraging physical button presses.",
        bestFor: "Health/wellness logs, water trackers, sleep tracking.",
        tokens: {
            font: "'Inter', sans-serif",
            bg: "#e0e0e0",
            cardBg: "#e0e0e0",
            cardBorder: "none",
            cardShadow: "6px 6px 12px #bebebe, -6px -6px 12px #ffffff",
            primaryColor: "#e0e0e0",
            primaryText: "#555555",
            primaryShadow: "3px 3px 6px #bebebe, -3px -3px 6px #ffffff",
            secondaryColor: "#e0e0e0",
            secondaryText: "#777777",
            secondaryBorder: "none",
            textMain: "#444444",
            textMuted: "#888888",
            inputBg: "#e0e0e0",
            inputBorder: "none",
            inputRadius: "20px",
            cardRadius: "20px",
            btnRadius: "20px",
            tabBg: "#e0e0e0",
            tabBorder: "none",
            accent: "#5e6ef2",
            titleWeight: "600",
            inputShadow: "inset 4px 4px 8px #bebebe, inset -4px -4px 8px #ffffff"
        }
    },
    {
        id: 3,
        name: "Glassmorphism",
        category: "minimal",
        desc: "Frosted translucent glass panes overlaying colorful gradients, creating physical depth.",
        weight: "Light / Floating & Glossy",
        ux: "Dimensional layering, context retention, visual luxury.",
        bestFor: "Premium SaaS dashboard interfaces, premium workout metrics.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
            cardBg: "rgba(255, 255, 255, 0.08)",
            cardBorder: "1px solid rgba(255, 255, 255, 0.15)",
            cardShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
            cardBlur: "12px",
            primaryColor: "rgba(255, 255, 255, 0.2)",
            primaryText: "#ffffff",
            primaryShadow: "0 4px 15px rgba(255, 255, 255, 0.1)",
            secondaryColor: "transparent",
            secondaryText: "rgba(255, 255, 255, 0.7)",
            secondaryBorder: "1px solid rgba(255, 255, 255, 0.2)",
            textMain: "#ffffff",
            textMuted: "rgba(255, 255, 255, 0.6)",
            inputBg: "rgba(255, 255, 255, 0.05)",
            inputBorder: "1px solid rgba(255, 255, 255, 0.1)",
            inputRadius: "12px",
            cardRadius: "16px",
            btnRadius: "12px",
            tabBg: "rgba(255, 255, 255, 0.05)",
            tabBorder: "1px solid rgba(255, 255, 255, 0.1)",
            accent: "#00f2fe",
            titleWeight: "700"
        }
    },
    {
        id: 4,
        name: "Brutalism",
        category: "experimental",
        desc: "Raw, unpolished layouts using default browser styles, bold monospaced fonts, and hard edges.",
        weight: "Heavy / Aggressive & Direct",
        ux: "Shock value, truth to materials, extreme clarity and utility.",
        bestFor: "Artistic fitness planners, street brand trainer portfolios.",
        tokens: {
            font: "'Courier Prime', monospace",
            bg: "#f3f3f3",
            cardBg: "#ffffff",
            cardBorder: "3px solid #000000",
            cardShadow: "6px 6px 0px #000000",
            primaryColor: "#000000",
            primaryText: "#ffffff",
            secondaryColor: "#ffffff",
            secondaryText: "#000000",
            secondaryBorder: "3px solid #000000",
            textMain: "#000000",
            textMuted: "#555555",
            inputBg: "#ffffff",
            inputBorder: "3px solid #000000",
            inputRadius: "0px",
            cardRadius: "0px",
            btnRadius: "0px",
            tabBg: "#ffffff",
            tabBorder: "3px solid #000000",
            accent: "#000000",
            titleWeight: "700"
        }
    },
    {
        id: 5,
        name: "3D & Hyperrealism",
        category: "skeuo",
        desc: "Plastic-like surfaces, realistic mock buttons, and rich physical gradients.",
        weight: "Heavy / Highly Visual",
        ux: "Playful tactile exploration, immersive product showcase.",
        bestFor: "Gamified workout progress, interactive trainer apps.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "#eaeef6",
            cardBg: "linear-gradient(145deg, #ffffff, #d8dee8)",
            cardBorder: "1px solid rgba(255,255,255,0.7)",
            cardShadow: "10px 10px 20px #c8cfd9, -10px -10px 20px #ffffff",
            primaryColor: "#4b6bfb",
            primaryText: "#ffffff",
            primaryShadow: "0 8px 16px rgba(75, 107, 251, 0.3), inset 0 2px 4px rgba(255,255,255,0.3)",
            secondaryColor: "#eaeef6",
            secondaryText: "#4b6bfb",
            secondaryBorder: "1px solid rgba(255,255,255,0.5)",
            textMain: "#1f2937",
            textMuted: "#6b7280",
            inputBg: "#ffffff",
            inputBorder: "1px solid #d1d5db",
            inputRadius: "14px",
            cardRadius: "20px",
            btnRadius: "14px",
            tabBg: "#ffffff",
            tabBorder: "1px solid #e5e7eb",
            accent: "#4b6bfb",
            titleWeight: "700"
        }
    },
    {
        id: 6,
        name: "Vibrant & Block-based",
        category: "experimental",
        desc: "Vibrant colors combined with chunky black outlines and strong drop shadows.",
        weight: "Medium / Playful & Creative",
        ux: "High energy, visual delight, clear interaction affordances.",
        bestFor: "Gen-Z startup fitness apps, children's gymnastics, gamified coaching.",
        tokens: {
            font: "'Space Grotesk', sans-serif",
            bg: "#f9f6ff",
            cardBg: "#ffffff",
            cardBorder: "2px solid #1a1a1a",
            cardShadow: "4px 4px 0px #ff0055",
            primaryColor: "#1a1a1a",
            primaryText: "#ffffff",
            primaryShadow: "4px 4px 0px #00ffaa",
            secondaryColor: "#ffffff",
            secondaryText: "#1a1a1a",
            secondaryBorder: "2px solid #1a1a1a",
            textMain: "#1a1a1a",
            textMuted: "#666666",
            inputBg: "#f3f0ff",
            inputBorder: "2px solid #1a1a1a",
            inputRadius: "8px",
            cardRadius: "12px",
            btnRadius: "8px",
            tabBg: "#ffffff",
            tabBorder: "2px solid #1a1a1a",
            accent: "#ff0055",
            titleWeight: "700"
        }
    },
    {
        id: 7,
        name: "Dark Mode (OLED)",
        category: "minimal",
        desc: "True black screen backgrounds paired with minimal grey dividers, saving device battery.",
        weight: "Dark / Extreme Contrast",
        ux: "Reduced eye strain, clean premium feel, highlights colorful content.",
        bestFor: "Night workout logging, professional trainer tools, coding logs.",
        tokens: {
            font: "'Inter', sans-serif",
            bg: "#000000",
            cardBg: "#0c0c0e",
            cardBorder: "1px solid #1f2023",
            cardShadow: "none",
            primaryColor: "#ffffff",
            primaryText: "#000000",
            secondaryColor: "#0c0c0e",
            secondaryText: "#ffffff",
            secondaryBorder: "1px solid #1f2023",
            textMain: "#ffffff",
            textMuted: "#88898f",
            inputBg: "#121214",
            inputBorder: "1px solid #1f2023",
            inputRadius: "8px",
            cardRadius: "10px",
            btnRadius: "8px",
            tabBg: "#000000",
            tabBorder: "1px solid #1f2023",
            accent: "#ffffff",
            titleWeight: "700"
        }
    },
    {
        id: 8,
        name: "Accessible & Ethical",
        category: "minimal",
        desc: "Warm earth tones, extremely large text fields, and strictly compliant AA/AAA contrasts.",
        weight: "Medium / Calm & Soft",
        ux: "Inclusivity, reading comfort, trust, high reliability.",
        bestFor: "Physical rehabilitation coaching, elderly fitness, medical wellness.",
        tokens: {
            font: "'Inter', sans-serif",
            bg: "#fcfbf9",
            cardBg: "#ffffff",
            cardBorder: "2px solid #1c1c1c",
            cardShadow: "none",
            primaryColor: "#1c1c1c",
            primaryText: "#ffffff",
            secondaryColor: "#ffffff",
            secondaryText: "#1c1c1c",
            secondaryBorder: "2px solid #1c1c1c",
            textMain: "#1c1c1c",
            textMuted: "#4d4d4d",
            inputBg: "#ffffff",
            inputBorder: "2px solid #1c1c1c",
            inputRadius: "6px",
            cardRadius: "8px",
            btnRadius: "6px",
            tabBg: "#ffffff",
            tabBorder: "2px solid #1c1c1c",
            accent: "#0f4c81",
            titleWeight: "700"
        }
    },
    {
        id: 9,
        name: "Claymorphism",
        category: "skeuo",
        desc: "3D clay look with thick inner borders and soft outer shadows. Fun, friendly, tactile.",
        weight: "Medium / Playful 3D",
        ux: "Approachability, playfulness, interactive gamification.",
        bestFor: "Yoga trackers, meditation apps, kids & family fitness programs.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "#e6eef8",
            cardBg: "#f1f6fc",
            cardBorder: "none",
            cardShadow: "8px 8px 16px #d1d9e6, inset -4px -4px 8px rgba(0,0,0,0.05), inset 4px 4px 8px rgba(255,255,255,0.9)",
            primaryColor: "#ff6b6b",
            primaryText: "#ffffff",
            primaryShadow: "4px 8px 16px rgba(255,107,107,0.3), inset -3px -3px 6px rgba(0,0,0,0.1), inset 3px 3px 6px rgba(255,255,255,0.4)",
            secondaryColor: "#4ecdc4",
            secondaryText: "#ffffff",
            secondaryBorder: "none",
            textMain: "#2d3748",
            textMuted: "#718096",
            inputBg: "#e6eef8",
            inputBorder: "none",
            inputRadius: "20px",
            cardRadius: "28px",
            btnRadius: "18px",
            tabBg: "#f1f6fc",
            tabBorder: "none",
            accent: "#ff6b6b",
            titleWeight: "700"
        }
    },
    {
        id: 10,
        name: "Aurora UI",
        category: "futuristic",
        desc: "Dynamic color flow like Northern Lights, using soft glowing blobs under frosted glass sheets.",
        weight: "Light / Glowing & Vibrant",
        ux: "Aesthetic luxury, modern tech alignment, smooth fluid feelings.",
        bestFor: "Premium AI fitness coaches, high-end premium fitness brands.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "radial-gradient(circle at 0% 0%, #ff8a00, transparent 40%), radial-gradient(circle at 100% 100%, #da1b60, transparent 40%), radial-gradient(circle at 50% 50%, #6f32e6, #0e0921 60%)",
            cardBg: "rgba(255, 255, 255, 0.05)",
            cardBorder: "1px solid rgba(255, 255, 255, 0.1)",
            cardShadow: "0 20px 40px rgba(0,0,0,0.4)",
            cardBlur: "20px",
            primaryColor: "#ff007f",
            primaryText: "#ffffff",
            primaryShadow: "0 0 20px rgba(255,0,127,0.4)",
            secondaryColor: "rgba(255, 255, 255, 0.1)",
            secondaryText: "#ffffff",
            secondaryBorder: "1px solid rgba(255, 255, 255, 0.2)",
            textMain: "#ffffff",
            textMuted: "rgba(255, 255, 255, 0.5)",
            inputBg: "rgba(255, 255, 255, 0.08)",
            inputBorder: "1px solid rgba(255, 255, 255, 0.1)",
            inputRadius: "12px",
            cardRadius: "20px",
            btnRadius: "12px",
            tabBg: "rgba(14, 9, 33, 0.85)",
            tabBorder: "1px solid rgba(255, 255, 255, 0.08)",
            accent: "#00ffff",
            titleWeight: "700"
        }
    },
    {
        id: 11,
        name: "Retro-Futurism (Synthwave)",
        category: "experimental",
        desc: "80s sci-fi aesthetic with neon purples, glowing cyan grids, and sharp digital fonts.",
        weight: "Heavy / Electronic & Glowing",
        ux: "Nostalgic game theme, high stimulation, dark room visibility.",
        bestFor: "Gamified workout apps, electronic beat trainers, gym playlist coaches.",
        tokens: {
            font: "'Orbitron', sans-serif",
            bg: "#0d0d1a",
            cardBg: "#121228",
            cardBorder: "1px solid #ff00ff",
            cardShadow: "0 0 10px rgba(255,0,255,0.2)",
            primaryColor: "#00ffff",
            primaryText: "#050510",
            primaryShadow: "0 0 15px rgba(0,255,255,0.4)",
            secondaryColor: "#121228",
            secondaryText: "#ff00ff",
            secondaryBorder: "1px solid #ff00ff",
            textMain: "#00ffff",
            textMuted: "#8383a3",
            inputBg: "#070714",
            inputBorder: "1px solid #00ffff",
            inputRadius: "0px",
            cardRadius: "6px",
            btnRadius: "0px",
            tabBg: "#0d0d1a",
            tabBorder: "1px solid #ff00ff",
            accent: "#ff00ff",
            titleWeight: "700",
            letterSpacing: "1px"
        }
    },
    {
        id: 12,
        name: "Flat Design (Metro)",
        category: "minimal",
        desc: "Completely flat colors, no shadows, no gradients. Clean shapes with perfect alignments.",
        weight: "Light / Ultra Simple",
        ux: "Rapid understanding, zero visual noise, fast screen loads.",
        bestFor: "Quick calorie tracking, minimalist timer sheets, basic dashboards.",
        tokens: {
            font: "'Inter', sans-serif",
            bg: "#ecf0f1",
            cardBg: "#ffffff",
            cardBorder: "none",
            cardShadow: "none",
            primaryColor: "#3498db",
            primaryText: "#ffffff",
            secondaryColor: "#2ecc71",
            secondaryText: "#ffffff",
            secondaryBorder: "none",
            textMain: "#2c3e50",
            textMuted: "#7f8c8d",
            inputBg: "#e2e7e9",
            inputBorder: "none",
            inputRadius: "6px",
            cardRadius: "8px",
            btnRadius: "6px",
            tabBg: "#ffffff",
            tabBorder: "1px solid #ecf0f1",
            accent: "#e74c3c",
            titleWeight: "700"
        }
    },
    {
        id: 13,
        name: "Skeuomorphism (Classic)",
        category: "skeuo",
        desc: "Simulating physical materials like leather or metal, embossed text, and glossy glass buttons.",
        weight: "Heavy / Realistic & Detailed",
        ux: "Emotional comfort, highly interactive affordances, classic beauty.",
        bestFor: "High-end vintage gym apps, analog stopwatch screens.",
        tokens: {
            font: "'Inter', sans-serif",
            bg: "radial-gradient(circle, #f3f3f3 0%, #e0e0e0 100%)",
            cardBg: "linear-gradient(to bottom, #ffffff 0%, #eaeaea 100%)",
            cardBorder: "1px solid #c2c2c2",
            cardShadow: "0 4px 8px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.8)",
            primaryColor: "linear-gradient(to bottom, #3498db 0%, #1d72b4 100%)",
            primaryText: "#ffffff",
            primaryShadow: "0 2px 4px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.4)",
            secondaryColor: "linear-gradient(to bottom, #f9f9f9 0%, #dcdcdc 100%)",
            secondaryText: "#333333",
            secondaryBorder: "1px solid #b2b2b2",
            textMain: "#333333",
            textMuted: "#666666",
            inputBg: "#f0f0f0",
            inputBorder: "1px solid #b5b5b5",
            inputRadius: "6px",
            cardRadius: "10px",
            btnRadius: "6px",
            tabBg: "linear-gradient(to bottom, #eaeaea 0%, #d4d4d4 100%)",
            tabBorder: "1px solid #b2b2b2",
            accent: "#1d72b4",
            titleWeight: "700",
            inputShadow: "inset 0 2px 4px rgba(0,0,0,0.1)"
        }
    },
    {
        id: 14,
        name: "Liquid Glass",
        category: "minimal",
        desc: "Vibrant high-contrast background with glossy translucent cards shaped like drops of water.",
        weight: "Light / Glossy Floating",
        ux: "Fluid motion, highly modern design state, visual depth.",
        bestFor: "Aesthetic wellness trackers, high-end design-focused trainers.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "linear-gradient(225deg, #ff0844 0%, #ffb199 100%)",
            cardBg: "rgba(255, 255, 255, 0.12)",
            cardBorder: "1px solid rgba(255, 255, 255, 0.25)",
            cardShadow: "0 15px 35px rgba(0, 0, 0, 0.15)",
            cardBlur: "15px",
            primaryColor: "#ffffff",
            primaryText: "#ff0844",
            primaryShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
            secondaryColor: "rgba(255,255,255,0.2)",
            secondaryText: "#ffffff",
            secondaryBorder: "1px solid rgba(255,255,255,0.3)",
            textMain: "#ffffff",
            textMuted: "rgba(255, 255, 255, 0.7)",
            inputBg: "rgba(255,255,255,0.15)",
            inputBorder: "1px solid rgba(255,255,255,0.2)",
            inputRadius: "30px",
            cardRadius: "24px",
            btnRadius: "30px",
            tabBg: "rgba(255, 255, 255, 0.1)",
            tabBorder: "1px solid rgba(255, 255, 255, 0.15)",
            accent: "#ffffff",
            titleWeight: "700"
        }
    },
    {
        id: 20,
        name: "Neubrutalism",
        category: "experimental",
        desc: "Clashing flat neon colors, thick borders, off-kilter shadows, and high-impact headings.",
        weight: "Heavy / Gen-Z Raw",
        ux: "Extreme playfulness, brand differentiation, direct tone.",
        bestFor: "Gen-Z athletic clubs, alternative coaching hubs.",
        tokens: {
            font: "'Space Grotesk', sans-serif",
            bg: "#ffdf00",
            cardBg: "#ffffff",
            cardBorder: "3px solid #000000",
            cardShadow: "5px 5px 0px #000000",
            primaryColor: "#00e1d9",
            primaryText: "#000000",
            primaryShadow: "4px 4px 0px #000000",
            secondaryColor: "#ff90e8",
            secondaryText: "#000000",
            secondaryBorder: "3px solid #000000",
            textMain: "#000000",
            textMuted: "#333333",
            inputBg: "#ffffff",
            inputBorder: "3px solid #000000",
            inputRadius: "8px",
            cardRadius: "12px",
            btnRadius: "8px",
            tabBg: "#ffffff",
            tabBorder: "3px solid #000000",
            accent: "#000000",
            titleWeight: "700"
        }
    },
    {
        id: 23,
        name: "Cyberpunk UI",
        category: "futuristic",
        desc: "Glitched neon grids, technical yellow accents, warnings, and matrix-like data feeds.",
        weight: "Heavy / Tactical Sci-Fi",
        ux: "Gamer alignment, technological dominance, extreme stimulations.",
        bestFor: "Crossfit trackers, biohacking analytics, gym sound system hubs.",
        tokens: {
            font: "'Orbitron', sans-serif",
            bg: "#050505",
            cardBg: "#0f1015",
            cardBorder: "2px solid #fcee0a",
            cardShadow: "0 0 15px rgba(252,238,10,0.1)",
            primaryColor: "#fcee0a",
            primaryText: "#000000",
            primaryShadow: "0 0 10px #fcee0a",
            secondaryColor: "#050505",
            secondaryText: "#00f0ff",
            secondaryBorder: "2px solid #00f0ff",
            textMain: "#00f0ff",
            textMuted: "#ff0055",
            inputBg: "#050505",
            inputBorder: "2px solid #ff0055",
            inputRadius: "0px",
            cardRadius: "0px",
            btnRadius: "0px",
            tabBg: "#0c0d12",
            tabBorder: "2px solid #fcee0a",
            accent: "#fcee0a",
            titleWeight: "700",
            letterSpacing: "0.5px"
        }
    },
    {
        id: 24,
        name: "Organic Biophilic",
        category: "skeuo",
        desc: "Sage green, forest green, warm cream colors, leaf shapes, natural soft shadows.",
        weight: "Light / Peaceful & Natural",
        ux: "Calmness, wellness, environment connection.",
        bestFor: "Outdoor training programs, nature yoga, eco fitness, diet logs.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "#eef2eb",
            cardBg: "#ffffff",
            cardBorder: "1px solid #d4e2d4",
            cardShadow: "0 10px 30px rgba(58, 80, 58, 0.05)",
            primaryColor: "#3b5249",
            primaryText: "#ffffff",
            secondaryColor: "#f4eae1",
            secondaryText: "#3b5249",
            secondaryBorder: "1px solid #3b5249",
            textMain: "#2b3a33",
            textMuted: "#67756f",
            inputBg: "#e6ece3",
            inputBorder: "1px solid transparent",
            inputRadius: "16px",
            cardRadius: "20px",
            btnRadius: "16px",
            tabBg: "#ffffff",
            tabBorder: "1px solid #e2ece2",
            accent: "#a4b494",
            titleWeight: "700"
        }
    },
    {
        id: 25,
        name: "AI-Native UI",
        category: "futuristic",
        desc: "Dynamic gradient borders, starry dark spaces, spark micro-animations, and chat wave forms.",
        weight: "Dark / Glow Fluid",
        ux: "Conversational trust, intelligent assistant vibes, real-time adaptions.",
        bestFor: "AI trainer chatbots, dynamic real-time workouts generators.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "#090a12",
            cardBg: "#111322",
            cardBorder: "1px solid rgba(123, 97, 255, 0.2)",
            cardShadow: "0 10px 30px rgba(123, 97, 255, 0.1)",
            primaryColor: "linear-gradient(135deg, #7b61ff, #00f2fe)",
            primaryText: "#ffffff",
            primaryShadow: "0 5px 20px rgba(123, 97, 255, 0.4)",
            secondaryColor: "#111322",
            secondaryText: "#7b61ff",
            secondaryBorder: "1px solid #7b61ff",
            textMain: "#f3f4f6",
            textMuted: "#9ca3af",
            inputBg: "#090a12",
            inputBorder: "1px solid rgba(123, 97, 255, 0.3)",
            inputRadius: "24px",
            cardRadius: "18px",
            btnRadius: "24px",
            tabBg: "#111322",
            tabBorder: "1px solid rgba(123, 97, 255, 0.15)",
            accent: "#7b61ff",
            titleWeight: "700"
        }
    },
    {
        id: 26,
        name: "Memphis Design",
        category: "experimental",
        desc: "90s artistic shapes, zig-zag lines, pastel yellow/pink blocks, and contrasting flat thick outlines.",
        weight: "Heavy / Vibrant Retro",
        ux: "Playfulness, nostalgia, energetic interaction.",
        bestFor: "Dance fitness apps, high-tempo aerobics, creative workout hubs.",
        tokens: {
            font: "'Montserrat', sans-serif",
            bg: "#f8c291",
            cardBg: "#ffffff",
            cardBorder: "3px solid #000000",
            cardShadow: "6px 6px 0px #4a69bd",
            primaryColor: "#e55039",
            primaryText: "#ffffff",
            secondaryColor: "#60a3bc",
            secondaryText: "#000000",
            secondaryBorder: "3px solid #000000",
            textMain: "#000000",
            textMuted: "#2f3542",
            inputBg: "#f1f2f6",
            inputBorder: "3px solid #000000",
            inputRadius: "12px",
            cardRadius: "16px",
            btnRadius: "12px",
            tabBg: "#f8c291",
            tabBorder: "3px solid #000000",
            accent: "#4a69bd",
            titleWeight: "700"
        }
    },
    {
        id: 27,
        name: "Vaporwave",
        category: "experimental",
        desc: "Dusk pink-blue gradients, marble statues, early PC windows, and neon grid horizons.",
        weight: "Medium / Dreamy Glow",
        ux: "Surreal vibes, relaxed state, nostalgic feel.",
        bestFor: "Stretching programs, cool down trackers, ambient music coaches.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "linear-gradient(180deg, #ff71ce 0%, #01cdfe 100%)",
            cardBg: "rgba(5, 5, 20, 0.8)",
            cardBorder: "2px solid #05ffa1",
            cardShadow: "0 0 15px rgba(5, 255, 161, 0.3)",
            primaryColor: "#ff71ce",
            primaryText: "#ffffff",
            primaryShadow: "0 0 10px #ff71ce",
            secondaryColor: "rgba(5,5,20,0.8)",
            secondaryText: "#01cdfe",
            secondaryBorder: "2px solid #01cdfe",
            textMain: "#05ffa1",
            textMuted: "#b967ff",
            inputBg: "rgba(5, 5, 20, 0.9)",
            inputBorder: "2px solid #b967ff",
            inputRadius: "0px",
            cardRadius: "0px",
            btnRadius: "0px",
            tabBg: "rgba(5, 5, 20, 0.95)",
            tabBorder: "2px solid #05ffa1",
            accent: "#01cdfe",
            titleWeight: "700"
        }
    },
    {
        id: 33,
        name: "HUD / Sci-Fi FUI",
        category: "futuristic",
        desc: "Military jet simulator dashboard, glowing lines, thin targets, and matrix text feeds.",
        weight: "Light / Ultra Technical",
        ux: "Data monitoring, feeling of ultimate engineering, tactical precision.",
        bestFor: "Powerlifting analytics, heart rate zones monitors, biohacking logs.",
        tokens: {
            font: "'Orbitron', sans-serif",
            bg: "#02060c",
            cardBg: "rgba(2, 22, 39, 0.6)",
            cardBorder: "1px solid #00f2fe",
            cardShadow: "inset 0 0 10px rgba(0,242,254,0.1), 0 0 8px rgba(0,242,254,0.1)",
            primaryColor: "#00f2fe",
            primaryText: "#02060c",
            primaryShadow: "0 0 12px rgba(0,242,254,0.4)",
            secondaryColor: "transparent",
            secondaryText: "#00f2fe",
            secondaryBorder: "1px solid rgba(0,242,254,0.4)",
            textMain: "#00f2fe",
            textMuted: "#0088cc",
            inputBg: "rgba(0, 10, 20, 0.8)",
            inputBorder: "1px solid #0088cc",
            inputRadius: "2px",
            cardRadius: "4px",
            btnRadius: "2px",
            tabBg: "#02060c",
            tabBorder: "1px solid #00f2fe",
            accent: "#00f2fe",
            titleWeight: "700",
            letterSpacing: "0.8px"
        }
    },
    {
        id: 34,
        name: "Pixel Art (8-Bit)",
        category: "experimental",
        desc: "Nostalgic retro gaming style, pixel borders, 8-bit text fonts, and highly blocky buttons.",
        weight: "Heavy / 8-Bit Retro",
        ux: "High gamification, childhood nostalgia, fun challenge mindset.",
        bestFor: "Level-based workouts, retro game fitness logs, gym challenge sheets.",
        tokens: {
            font: "'Press Start 2P', monospace",
            bg: "#1c120c",
            cardBg: "#3c2415",
            cardBorder: "4px solid #fff",
            cardShadow: "0 4px 0px #000",
            primaryColor: "#ef7d1a",
            primaryText: "#ffffff",
            primaryShadow: "0 4px 0px #843c0c",
            secondaryColor: "#4b692f",
            secondaryText: "#ffffff",
            secondaryBorder: "4px solid #fff",
            textMain: "#fbf236",
            textMuted: "#99e65f",
            inputBg: "#22140c",
            inputBorder: "4px solid #fff",
            inputRadius: "0px",
            cardRadius: "0px",
            btnRadius: "0px",
            tabBg: "#1c120c",
            tabBorder: "4px solid #fff",
            accent: "#ef7d1a",
            titleWeight: "400"
        }
    },
    {
        id: 36,
        name: "Spatial UI (VisionOS)",
        category: "futuristic",
        desc: "Highly blurred glassy cards floating in spatial dark voids, using dynamic shadow offset values.",
        weight: "Light / Floating Spatial",
        ux: "Depth navigation, visual immersion, high-tech luxury feeling.",
        bestFor: "VR/AR workout coaches, luxury fitness apps, personal trainer dashboards.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "radial-gradient(circle at center, #2e2836 0%, #110f15 100%)",
            cardBg: "rgba(255, 255, 255, 0.08)",
            cardBorder: "1px solid rgba(255, 255, 255, 0.15)",
            cardShadow: "0 20px 50px rgba(0,0,0,0.5), inset 0 0 10px rgba(255,255,255,0.05)",
            cardBlur: "30px",
            primaryColor: "#ffffff",
            primaryText: "#000000",
            primaryShadow: "0 0 15px rgba(255, 255, 255, 0.3)",
            secondaryColor: "rgba(255, 255, 255, 0.05)",
            secondaryText: "#ffffff",
            secondaryBorder: "1px solid rgba(255, 255, 255, 0.1)",
            textMain: "#ffffff",
            textMuted: "rgba(255, 255, 255, 0.55)",
            inputBg: "rgba(255, 255, 255, 0.05)",
            inputBorder: "1px solid rgba(255, 255, 255, 0.1)",
            inputRadius: "14px",
            cardRadius: "20px",
            btnRadius: "14px",
            tabBg: "rgba(0, 0, 0, 0.2)",
            tabBorder: "1px solid rgba(255, 255, 255, 0.05)",
            accent: "#a370f7",
            titleWeight: "700"
        }
    },
    {
        id: 37,
        name: "E-Ink / Paper",
        category: "minimal",
        desc: "Simulating physical paper or Kindle displays, utilizing simple dashed lines and monochrome structures.",
        weight: "Light / Digital Ink",
        ux: "Ultimate eye relaxation, print layout comfort, zero power look.",
        bestFor: "Training diaries, long workout guides, simple calorie books.",
        tokens: {
            font: "'Courier Prime', monospace",
            bg: "#fbfbf9",
            cardBg: "#ffffff",
            cardBorder: "1px dashed #1c1c1c",
            cardShadow: "none",
            primaryColor: "#000000",
            primaryText: "#ffffff",
            secondaryColor: "#ffffff",
            secondaryText: "#000000",
            secondaryBorder: "1px solid #000000",
            textMain: "#000000",
            textMuted: "#555555",
            inputBg: "#f5f5f3",
            inputBorder: "1px solid #1c1c1c",
            inputRadius: "0px",
            cardRadius: "0px",
            btnRadius: "0px",
            tabBg: "#ffffff",
            tabBorder: "1px solid #1c1c1c",
            accent: "#000000",
            titleWeight: "700"
        }
    },
    {
        id: 46,
        name: "Gradient Mesh Evolved",
        category: "futuristic",
        desc: "Complex multiple mesh fluid gradients background, with warm light and glass containers.",
        weight: "Light / Fluid & Pastel",
        ux: "Dreamy comfort, premium style, modern visual alignment.",
        bestFor: "Yoga classes, mindfulness trackers, premium female wellness platforms.",
        tokens: {
            font: "'Outfit', sans-serif",
            bg: "radial-gradient(circle at 10% 20%, rgba(216, 241, 230, 0.46) 0.1%, rgba(233, 226, 226, 0.28) 90.1%), linear-gradient(109.6deg, rgba(209, 185, 252, 0.47) 11.2%, rgba(202, 243, 240, 0.3) 100.2%)",
            cardBg: "rgba(255, 255, 255, 0.7)",
            cardBorder: "1px solid rgba(255, 255, 255, 0.5)",
            cardShadow: "0 10px 30px rgba(142, 120, 200, 0.08)",
            cardBlur: "10px",
            primaryColor: "#8c78cc",
            primaryText: "#ffffff",
            primaryShadow: "0 6px 18px rgba(140, 120, 204, 0.25)",
            secondaryColor: "#ffffff",
            secondaryText: "#8c78cc",
            secondaryBorder: "1px solid #8c78cc",
            textMain: "#3d3b4f",
            textMuted: "#797693",
            inputBg: "rgba(255, 255, 255, 0.6)",
            inputBorder: "1px solid rgba(140, 120, 204, 0.2)",
            inputRadius: "16px",
            cardRadius: "20px",
            btnRadius: "16px",
            tabBg: "rgba(255, 255, 255, 0.8)",
            tabBorder: "1px solid rgba(255, 255, 255, 0.4)",
            accent: "#8c78cc",
            titleWeight: "700"
        }
    },
    {
        id: 47,
        name: "Editorial Grid (Magazine)",
        category: "minimal",
        desc: "Classic news editorial grids, serif serif headings, thin dividers, and deep dark forest green elements.",
        weight: "Light / News Editorial",
        ux: "High class feeling, editorial authority, comfortable reading flow.",
        bestFor: "Premium diet plans, athletic journals, coaching blogs.",
        tokens: {
            font: "'Playfair Display', serif",
            bg: "#faf7f2",
            cardBg: "#ffffff",
            cardBorder: "1px solid #d5cebf",
            cardShadow: "none",
            primaryColor: "#1a2f1c",
            primaryText: "#ffffff",
            secondaryColor: "#ffffff",
            secondaryText: "#1a2f1c",
            secondaryBorder: "1px solid #1a2f1c",
            textMain: "#1a2f1c",
            textMuted: "#5e6d62",
            inputBg: "#ffffff",
            inputBorder: "1px solid #d5cebf",
            inputRadius: "0px",
            cardRadius: "0px",
            btnRadius: "0px",
            tabBg: "#ffffff",
            tabBorder: "1px solid #d5cebf",
            accent: "#1a2f1c",
            titleWeight: "700"
        }
    },
    {
        id: 48,
        name: "RGB Split (Chromatic)",
        category: "experimental",
        desc: "Deep OLED dark grid, with cyan-magenta dual shadow offset simulating chromatic aberration.",
        weight: "Heavy / Glitched Electron",
        ux: "Electronic vibe, hyper sensory stimulations, alternative tone.",
        bestFor: "Powerlifting logs, electronic beat gym hubs, alternative trainers.",
        tokens: {
            font: "'Orbitron', sans-serif",
            bg: "#09090b",
            cardBg: "#101014",
            cardBorder: "1px solid #27272a",
            cardShadow: "3px 3px 0px #ff0055, -3px -3px 0px #00ffaa",
            primaryColor: "#000000",
            primaryText: "#ffffff",
            primaryShadow: "2px 2px 0px #ff0055, -2px -2px 0px #00ffaa",
            secondaryColor: "#101014",
            secondaryText: "#ffffff",
            secondaryBorder: "1px solid #27272a",
            textMain: "#ffffff",
            textMuted: "#a1a1aa",
            inputBg: "#09090b",
            inputBorder: "1px solid #27272a",
            inputRadius: "4px",
            cardRadius: "8px",
            btnRadius: "4px",
            tabBg: "#101014",
            tabBorder: "1px solid #27272a",
            accent: "#00ffaa",
            titleWeight: "700"
        }
    },
    {
        id: 49,
        name: "Vintage Analog (Film)",
        category: "skeuo",
        desc: "Warm clay color spaces, typewriter monospaced notes, and vintage photography borders.",
        weight: "Medium / Analog Warmth",
        ux: "Nostalgia comfort, relaxed lifestyle, organic diary feeling.",
        bestFor: "Yoga diaries, custom retro plans, outdoor fitness logs.",
        tokens: {
            font: "'Playfair Display', serif",
            bg: "#ebe5db",
            cardBg: "#f6f1e9",
            cardBorder: "1px solid #cfc5b6",
            cardShadow: "0 4px 10px rgba(78, 68, 54, 0.08)",
            primaryColor: "#a0522c",
            primaryText: "#ffffff",
            secondaryColor: "#f6f1e9",
            secondaryText: "#a0522c",
            secondaryBorder: "1px solid #a0522c",
            textMain: "#4e4436",
            textMuted: "#8e8071",
            inputBg: "#e1d8cb",
            inputBorder: "1px solid transparent",
            inputRadius: "8px",
            cardRadius: "12px",
            btnRadius: "8px",
            tabBg: "#f6f1e9",
            tabBorder: "1px solid #cfc5b6",
            accent: "#a0522c",
            titleWeight: "700"
        }
    }
];

// Fill up the list of 49 themes. The other ones not explicitly styled above 
// will dynamically map to similar visual archetypes with color shifts.
const listCategories = {
    minimal: [1, 3, 7, 8, 12, 14, 37, 47],
    skeuo: [2, 5, 9, 13, 24, 49],
    futuristic: [10, 11, 23, 25, 33, 36],
    experimental: [4, 6, 20, 26, 27, 34, 46, 48]
};

const full49ThemesList = [];
const designNames = [
    "Minimalism & Swiss Style", "Neumorphism", "Glassmorphism", "Brutalism", "3D & Hyperrealism",
    "Vibrant & Block-based", "Dark Mode (OLED)", "Accessible & Ethical", "Claymorphism", "Aurora UI",
    "Retro-Futurism", "Flat Design", "Skeuomorphism", "Liquid Glass", "Motion-Driven",
    "Micro-interactions", "Inclusive Design", "Zero Interface", "Soft UI Evolution", "Neubrutalism",
    "Bento Box Grid", "Y2K Aesthetic", "Cyberpunk UI", "Organic Biophilic", "AI-Native UI",
    "Memphis Design", "Vaporwave", "Dimensional Layering", "Exaggerated Minimalism", "Kinetic Typography",
    "Parallax Storytelling", "Swiss Modernism 2.0", "HUD / Sci-Fi FUI", "Pixel Art", "Bento Grids",
    "Spatial UI (VisionOS)", "E-Ink / Paper", "Gen Z Chaos / Maximalism", "Biomimetic / Organic 2.0", "Anti-Polish / Raw Aesthetic",
    "Tactile Digital / Deformable UI", "Nature Distilled", "Interactive Cursor Design", "Voice-First Multimodal", "3D Product Preview",
    "Gradient Mesh / Aurora Evolved", "Editorial Grid / Magazine", "Chromatic Aberration / RGB Split", "Vintage Analog / Retro Film"
];

const archetypes = [
    { id: 1, type: "minimal" },
    { id: 2, type: "skeuo" },
    { id: 3, type: "minimal" },
    { id: 4, type: "experimental" },
    { id: 5, type: "skeuo" },
    { id: 6, type: "experimental" },
    { id: 7, type: "minimal" },
    { id: 8, type: "minimal" },
    { id: 9, type: "skeuo" },
    { id: 10, type: "futuristic" },
    { id: 11, type: "futuristic" },
    { id: 12, type: "minimal" },
    { id: 13, type: "skeuo" },
    { id: 14, type: "minimal" },
    // Dynamically generated mappings
    { id: 15, base: 3, type: "minimal", desc: "Dynamic screen layouts centered around scroll motion vectors.", weight: "Light / Animated", ux: "Storytelling layout, cinematic progress reviews.", bestFor: "Trainer landing pages, visual coach resumes." },
    { id: 16, base: 2, type: "skeuo", desc: "Highly detailed buttons with responsive micro-states.", weight: "Medium / Touch Responsive", ux: "Direct response confirmation, gamified logs.", bestFor: "Rapid timer clickers, weight reps selectors." },
    { id: 17, base: 8, type: "minimal", desc: "Accessible color palettes, scalable headers, and high screen readers support.", weight: "Medium / Screen Optimized", ux: "High density readable text, fully accessible sizes.", bestFor: "Public wellness tools, government fitness calculators." },
    { id: 18, base: 7, type: "futuristic", desc: "Clean voice waveform assistant hubs, zero buttons, full chat focus.", weight: "Dark / Floating Wave", ux: "Zero screen tapping, quick voice logs.", bestFor: "Run track controllers, fast voice trainers." },
    { id: 19, base: 2, type: "skeuo", desc: "Slightly flat soft shadows, combining Neumorphism and modern card layout.", weight: "Light / Soft Tactile", ux: "Modern premium SaaS tools, relaxed clean log feeling.", bestFor: "Workout schedules, progress charts." },
    { id: 20, base: 20, type: "experimental" },
    { id: 21, base: 1, type: "minimal", desc: "Japanese style Bento grid layout, clean squares, custom card sizing.", weight: "Light / Asymmetrical Grid", ux: "Visual layout summary, clean sections grouping.", bestFor: "Trainer profiles, metrics charts." },
    { id: 22, base: 6, type: "experimental", desc: "Y2K silver bubbles look, shiny plastic cards, nostalgic tags.", weight: "Medium / Glossy Cyber", ux: "Nostalgic style, Gen-Z fitness trends.", bestFor: "Street training logs, retro active fashion clubs." },
    { id: 23, base: 23, type: "futuristic" },
    { id: 24, base: 24, type: "skeuo" },
    { id: 25, base: 25, type: "futuristic" },
    { id: 26, base: 26, type: "experimental" },
    { id: 27, base: 27, type: "experimental" },
    { id: 28, base: 1, type: "minimal", desc: "Cards with slight Z-axis elevation borders and custom shadows.", weight: "Light / Layered Glass", ux: "Layout order grouping, structured progress cards.", bestFor: "Workout lists, client lists." },
    { id: 29, base: 1, type: "minimal", desc: "Ultra-extreme minimalism, black dividers, 90% white spaces, tiny labels.", weight: "Light / Clean Blank", ux: "Extreme layout calm, zero visual load.", bestFor: "Luxury private trainer cards, minimalist gym logs." },
    { id: 30, base: 4, type: "experimental", desc: "Giant dynamic typographic words acting as borders.", weight: "Heavy / Typography Focused", ux: "Aggressive motivation, modern design style.", bestFor: "Workout workout screens, audio coaches." },
    { id: 31, base: 3, type: "minimal", desc: "Storytelling screen layout with depth parallax shifts.", weight: "Medium / Motion Depth", ux: "Cinematic feel, visual storytelling guides.", bestFor: "Trainer intro guides, wellness courses." },
    { id: 32, base: 1, type: "minimal", desc: "Strict geometry, Swiss grid, Helvetica headers, bold numbers.", weight: "Light / Swiss Grid", ux: "Scientific precision, layout metrics clarity.", bestFor: "Heavy fitness analytics, bodybuilding logs." },
    { id: 33, base: 33, type: "futuristic" },
    { id: 34, base: 34, type: "experimental" },
    { id: 35, base: 1, type: "minimal", desc: "Responsive grid layouts built on Bento grids model.", weight: "Light / Modern Bento", ux: "Metrics dashboard, structured plans blocks.", bestFor: "Client summary views, progress charts." },
    { id: 36, base: 36, type: "futuristic" },
    { id: 37, base: 37, type: "minimal" },
    { id: 38, base: 6, type: "experimental", desc: "Extreme clashing colors, multiple borders, crazy overlapping items.", weight: "Heavy / Chaos Maximalist", ux: "Extreme stimulation, Gen-Z brand alignment.", bestFor: "Street dance trackers, skate fitness logs." },
    { id: 39, base: 24, type: "skeuo", desc: "Shapes resembling cellular structures, soft natural gradients.", weight: "Light / Natural Smooth", ux: "Biological calm, wellness connection.", bestFor: "Diet tracking, bio wellness logs." },
    { id: 40, base: 4, type: "experimental", desc: "Raw gray layouts, unaligned lines, simple typewriter notes.", weight: "Medium / Raw Unfinished", ux: "Anti-perfection look, honest street vibe.", bestFor: "Street workout logs, raw fitness cards." },
    { id: 41, base: 9, type: "skeuo", desc: "Squishy buttons that compress and stretch on tap gestures.", weight: "Medium / Deformable Tactile", ux: "High playfulness, tactile sensory joy.", bestFor: "Yoga trackers, interactive kids gym apps." },
    { id: 42, base: 24, type: "skeuo", desc: "Pale stone colors, warm cream card spaces, eco-branding lines.", weight: "Light / Stone Calm", ux: "Peaceful focus, environmental trust.", bestFor: "Outdoor training logbooks, diet charts." },
    { id: 43, base: 1, type: "minimal", desc: "Active buttons highlight and follow cursor state changes.", weight: "Light / Interaction Reactive", ux: "High precision feeling, active selection state.", bestFor: "Trainer dashboard, desktop managers." },
    { id: 44, base: 25, type: "futuristic", desc: "Large audio wave forms, quick text prompts, smart AI responses.", weight: "Dark / Audio First", ux: "Voice coaching, hands-free work.", bestFor: "Cardio coaches, quick gym logs." },
    { id: 45, base: 5, type: "skeuo", desc: "Floating 3D product previews, shadow angles reacting to accelerometer.", weight: "Heavy / 3D Depth", ux: "Product immersion, interactive progress.", bestFor: "Workout equipment preview, exercise guides." },
    { id: 46, base: 46, type: "futuristic" },
    { id: 47, base: 47, type: "minimal" },
    { id: 48, base: 48, type: "experimental" },
    { id: 49, base: 49, type: "skeuo" }
];

// Generate complete set of 49 themes
for (let i = 1; i <= 49; i++) {
    const name = designNames[i - 1];
    const arch = archetypes.find(a => a.id === i);
    const category = arch.type;
    
    // Check if we have hardcoded tokens
    const hardcoded = themesData.find(t => t.id === i);
    if (hardcoded) {
        full49ThemesList.push(hardcoded);
    } else {
        // Inherit from base theme
        const baseTheme = themesData.find(t => t.id === arch.base) || themesData[0];
        // Clone tokens and make minor adjustments (hue shifts, radius variations) to make them unique
        const tokens = { ...baseTheme.tokens };
        
        // Customizations to create unique vibes
        if (i === 15) { // Motion-Driven
            tokens.bg = "linear-gradient(135deg, #1d0936 0%, #0c081f 100%)";
            tokens.accent = "#a176ff";
            tokens.primaryColor = "#a176ff";
        } else if (i === 16) { // Micro-interactions
            tokens.bg = "#f0f4f8";
            tokens.cardBg = "#ffffff";
            tokens.cardShadow = "0 8px 16px rgba(0,0,0,0.04)";
        } else if (i === 18) { // Zero Interface
            tokens.bg = "#030408";
            tokens.cardBg = "rgba(10, 12, 22, 0.8)";
            tokens.accent = "#00ffa3";
            tokens.textMain = "#ffffff";
        } else if (i === 21) { // Bento Box Grid
            tokens.cardRadius = "12px";
            tokens.inputRadius = "8px";
            tokens.btnRadius = "8px";
        } else if (i === 22) { // Y2K
            tokens.bg = "#c3cddb";
            tokens.cardBg = "#e8ecef";
            tokens.cardBorder = "2px solid #5a6b7c";
            tokens.cardShadow = "3px 3px 0px #5a6b7c";
            tokens.primaryColor = "#ff94ff";
            tokens.primaryText = "#000000";
            tokens.accent = "#ff94ff";
        } else if (i === 28) { // Dimensional Layering
            tokens.cardShadow = "0 15px 30px rgba(0,0,0,0.06), 0 3px 6px rgba(0,0,0,0.02)";
        } else if (i === 29) { // Exaggerated Minimalism
            tokens.bg = "#ffffff";
            tokens.cardBorder = "1px solid #000000";
            tokens.cardShadow = "none";
            tokens.cardRadius = "0px";
            tokens.btnRadius = "0px";
        } else if (i === 35) { // Bento Grids
            tokens.cardRadius = "16px";
            tokens.cardBg = "#ffffff";
            tokens.bg = "#f3f4f6";
        } else if (i === 38) { // Gen Z Chaos
            tokens.bg = "#ff007f";
            tokens.cardBg = "#00ffcc";
            tokens.cardBorder = "4px dashed #000000";
            tokens.primaryColor = "#ffea00";
            tokens.primaryText = "#000000";
            tokens.accent = "#ffea00";
        } else if (i === 39) { // Biomimetic
            tokens.bg = "#e8ece9";
            tokens.cardBg = "#ffffff";
            tokens.cardRadius = "30px 10px 30px 10px";
            tokens.primaryColor = "#4a7c59";
        } else if (i === 40) { // Anti-Polish
            tokens.bg = "#2b2b2b";
            tokens.cardBg = "#3c3c3c";
            tokens.cardBorder = "1px solid #555555";
            tokens.textMain = "#e0e0e0";
            tokens.textMuted = "#888888";
        } else if (i === 41) { // Tactile Digital
            tokens.cardRadius = "24px";
            tokens.bg = "#ffd2d2";
            tokens.cardBg = "#fff3f3";
        } else if (i === 42) { // Nature Distilled
            tokens.bg = "#f5efe6";
            tokens.cardBg = "#ffffff";
            tokens.primaryColor = "#7890a8";
        } else if (i === 44) { // Voice-First
            tokens.bg = "#0d0e15";
            tokens.cardBg = "#181a26";
            tokens.accent = "#ff3366";
        } else if (i === 45) { // 3D Product Preview
            tokens.bg = "#f0ece9";
            tokens.cardShadow = "5px 5px 15px rgba(0,0,0,0.07)";
        }
        
        full49ThemesList.push({
            id: i,
            name: name,
            category: category,
            desc: arch.desc || `Custom UI configuration for style ${name}. Optimized typography and color layouts.`,
            weight: arch.weight || "Medium / Modern Clean",
            ux: arch.ux || "Intuitive layout paths, modern visual density.",
            bestFor: arch.bestFor || "Mobile workout managers, coaching apps.",
            tokens: tokens
        });
    }
}

// DOM Elements
const themesListEl = document.getElementById("themes-list");
const themeSearchEl = document.getElementById("theme-search");
const filterBtns = document.querySelectorAll(".sidebar-header .filter-btn");
const activeThemeNameEl = document.getElementById("active-theme-name");
const activeThemeDescEl = document.getElementById("active-theme-desc");
const themeBadgeEl = document.getElementById("theme-badge");

const inspectorNameEl = document.getElementById("inspector-name");
const inspectorWeightEl = document.getElementById("inspector-weight");
const inspectorUxEl = document.getElementById("inspector-ux");
const inspectorUseEl = document.getElementById("inspector-use");
const colorSwatchesEl = document.getElementById("color-swatches");

const codeCssEl = document.getElementById("code-css");
const codeTailEl = document.getElementById("code-tail");
const tabSelectors = document.querySelectorAll(".tab-selector");
const codeDisplays = document.querySelectorAll(".code-display");

const btnToggleGrid = document.getElementById("btn-toggle-grid");
const btnToggleMode = document.getElementById("btn-toggle-mode");
const mockupContainer = document.getElementById("mockup-container");

const btnCopyCss = document.getElementById("btn-copy-css");
const exportModal = document.getElementById("export-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalCodeArea = document.getElementById("modal-code-area");
const modalCopyBtn = document.getElementById("modal-copy-btn");
const modalDownloadBtn = document.getElementById("modal-download-btn");

let currentActiveThemeId = 1;
let searchQuery = "";
let currentFilter = "all";

// Initialize App
function init() {
    renderThemesList();
    applyTheme(1);
    setupEventListeners();
}

// Render Themes List in Sidebar
function renderThemesList() {
    themesListEl.innerHTML = "";
    
    const filteredThemes = full49ThemesList.filter(theme => {
        const matchesSearch = theme.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              theme.desc.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = currentFilter === "all" || theme.category === currentFilter;
        return matchesSearch && matchesFilter;
    });
    
    filteredThemes.forEach(theme => {
        const li = document.createElement("li");
        li.className = `theme-item ${theme.id === currentActiveThemeId ? 'active' : ''}`;
        li.setAttribute("data-id", theme.id);
        
        const badgeNum = String(theme.id).padStart(2, '0');
        const catLabel = theme.category.toUpperCase();
        
        li.innerHTML = `
            <div class="theme-item-header">
                <span class="theme-item-name">${theme.name}</span>
                <span class="theme-item-num">#${badgeNum}</span>
            </div>
            <div class="theme-item-desc">${theme.desc}</div>
            <span class="theme-item-tag">${catLabel}</span>
        `;
        
        li.addEventListener("click", () => {
            document.querySelectorAll(".theme-item").forEach(item => item.classList.remove("active"));
            li.classList.add("active");
            applyTheme(theme.id);
        });
        
        themesListEl.appendChild(li);
    });
}

// Apply selected theme variables to Mockups
function applyTheme(themeId) {
    currentActiveThemeId = themeId;
    const theme = full49ThemesList.find(t => t.id === themeId);
    if (!theme) return;
    
    // Update Header
    activeThemeNameEl.innerText = theme.name;
    activeThemeDescEl.innerText = theme.desc;
    themeBadgeEl.innerText = String(theme.id).padStart(2, '0');
    
    // Update Inspector Profile
    inspectorNameEl.innerText = theme.name;
    inspectorWeightEl.innerText = theme.weight;
    inspectorUxEl.innerText = theme.ux;
    inspectorUseEl.innerText = theme.bestFor;
    
    // Apply CSS Variables to both device screens
    const screens = [document.getElementById("screen-components"), document.getElementById("screen-dashboard")];
    const t = theme.tokens;
    
    // Reset special overrides
    screens.forEach(screen => {
        screen.setAttribute("data-theme", themeId);
        screen.style.setProperty("--theme-font", t.font);
        screen.style.setProperty("--theme-bg", t.bg);
        screen.style.setProperty("--theme-card-bg", t.cardBg);
        screen.style.setProperty("--theme-card-border", t.cardBorder);
        screen.style.setProperty("--theme-card-shadow", t.cardShadow);
        screen.style.setProperty("--theme-primary-color", t.primaryColor);
        screen.style.setProperty("--theme-primary-text", t.primaryText);
        screen.style.setProperty("--theme-primary-shadow", t.primaryShadow || "none");
        screen.style.setProperty("--theme-secondary-color", t.secondaryColor);
        screen.style.setProperty("--theme-secondary-text", t.secondaryText);
        screen.style.setProperty("--theme-secondary-border", t.secondaryBorder || "none");
        screen.style.setProperty("--theme-text-main", t.textMain);
        screen.style.setProperty("--theme-text-muted", t.textMuted);
        screen.style.setProperty("--theme-input-bg", t.inputBg);
        screen.style.setProperty("--theme-input-border", t.inputBorder);
        screen.style.setProperty("--theme-input-radius", t.inputRadius);
        screen.style.setProperty("--theme-card-radius", t.cardRadius);
        screen.style.setProperty("--theme-btn-radius", t.btnRadius);
        screen.style.setProperty("--theme-tab-bg", t.tabBg);
        screen.style.setProperty("--theme-tab-border", t.tabBorder);
        screen.style.setProperty("--theme-accent", t.accent);
        screen.style.setProperty("--theme-font-weight-title", t.titleWeight || "700");
        screen.style.setProperty("--theme-letter-spacing", t.letterSpacing || "normal");
        screen.style.setProperty("--theme-input-shadow", t.inputShadow || "none");
        screen.style.setProperty("--theme-card-blur", t.cardBlur || "0px");
    });
    
    // Special layout adjustments for retro themes
    const componentsTitle = screens[0].querySelector(".screen-title-area h3");
    const componentsDesc = screens[0].querySelector(".screen-title-area p");
    if (themeId === 34) { // Pixel Art
        componentsTitle.innerText = "8-BIT UI KIT";
        componentsDesc.innerText = "PRESS START BUTTON";
    } else {
        componentsTitle.innerText = "UI Component Kit";
        componentsDesc.innerText = "Standard elements styled in real-time";
    }
    
    // Generate Color Swatches in Inspector
    generateSwatches(t);
    
    // Generate Code Output
    generateCodeSnippet(theme);
}

// Generate color swatches inside Inspector
function generateSwatches(tokens) {
    colorSwatchesEl.innerHTML = "";
    
    const colors = [
        { name: "BG", val: tokens.bg },
        { name: "Card BG", val: tokens.cardBg },
        { name: "Primary", val: tokens.primaryColor },
        { name: "Accent", val: tokens.accent }
    ];
    
    colors.forEach(col => {
        const item = document.createElement("div");
        item.className = "color-swatch-item";
        
        let colorVal = col.val;
        if (colorVal.includes("gradient")) {
            // Extract first color from gradient description for simple rendering
            const matches = colorVal.match(/#[0-9a-fA-F]{3,6}|rgba?\([^)]+\)/g);
            colorVal = matches ? matches[0] : "#ffffff";
        }
        
        item.innerHTML = `
            <div class="swatch-box" style="background: ${col.val};"></div>
            <span class="swatch-label">${col.name}</span>
        `;
        colorSwatchesEl.appendChild(item);
    });
}

// Generate code snippets for Inspector panels
function generateCodeSnippet(theme) {
    const t = theme.tokens;
    
    // CSS Variables Snippet
    const cssCode = `/* Theme ${theme.id}: ${theme.name} Tokens */
:root {
    --theme-font: ${t.font};
    --theme-bg: ${t.bg};
    --theme-card-bg: ${t.cardBg};
    --theme-card-border: ${t.cardBorder};
    --theme-card-shadow: ${t.cardShadow};
    --theme-primary-color: ${t.primaryColor};
    --theme-primary-text: ${t.primaryText};
    --theme-secondary-color: ${t.secondaryColor};
    --theme-secondary-text: ${t.secondaryText};
    --theme-text-main: ${t.textMain};
    --theme-text-muted: ${t.textMuted};
    --theme-input-bg: ${t.inputBg};
    --theme-input-border: ${t.inputBorder};
    --theme-input-radius: ${t.inputRadius};
    --theme-card-radius: ${t.cardRadius};
    --theme-btn-radius: ${t.btnRadius};
    --theme-tab-bg: ${t.tabBg};
    --theme-tab-border: ${t.tabBorder};
    --theme-accent: ${t.accent};
}`;
    codeCssEl.innerText = cssCode;

    // React Native NativeWind style configuration
    const tailCode = `// tailwind.config.js for ${theme.name}
module.exports = {
  theme: {
    extend: {
      colors: {
        theme: {
          bg: "${cleanVal(t.bg)}",
          card: "${cleanVal(t.cardBg)}",
          primary: "${cleanVal(t.primaryColor)}",
          secondary: "${cleanVal(t.secondaryColor)}",
          text: "${cleanVal(t.textMain)}",
          muted: "${cleanVal(t.textMuted)}",
          accent: "${cleanVal(t.accent)}"
        }
      },
      borderRadius: {
        'theme-input': "${t.inputRadius}",
        'theme-card': "${t.cardRadius}",
        'theme-btn': "${t.btnRadius}"
      },
      fontFamily: {
        theme: ["${t.font.split(',')[0].replace(/'/g, '')}"]
      }
    }
  }
}`;
    codeTailEl.innerText = tailCode;
}

// Helper to remove gradient/border complex strings for Tailwind coloring
function cleanVal(str) {
    if (!str) return "";
    if (str.includes("gradient")) {
        const matches = str.match(/#[0-9a-fA-F]{3,6}|rgba?\([^)]+\)/g);
        return matches ? matches[0] : "#ffffff";
    }
    return str;
}

// Event Listeners setup
function setupEventListeners() {
    // Search input handler
    themeSearchEl.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderThemesList();
    });
    
    // Category filters handlers
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.getAttribute("data-filter");
            renderThemesList();
        });
    });
    
    // Grid Lines toggle
    btnToggleGrid.addEventListener("click", () => {
        mockupContainer.classList.toggle("grid-bg");
        btnToggleGrid.classList.toggle("active");
    });
    
    // Environment Contrast/Mode toggle
    btnToggleMode.addEventListener("click", () => {
        mockupContainer.classList.toggle("high-contrast");
        btnToggleMode.classList.toggle("active");
    });
    
    // Code tabs switching in Inspector
    tabSelectors.forEach(tab => {
        tab.addEventListener("click", () => {
            tabSelectors.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const targetTab = tab.getAttribute("data-tab");
            codeDisplays.forEach(display => {
                if (display.id === `code-${targetTab}`) {
                    display.classList.add("active");
                } else {
                    display.classList.remove("active");
                }
            });
        });
    });
    
    // Export Modal buttons
    btnCopyCss.addEventListener("click", () => {
        const activeTheme = full49ThemesList.find(t => t.id === currentActiveThemeId);
        if (!activeTheme) return;
        
        // Populate modal text area
        const cssCode = codeCssEl.innerText;
        const tailCode = codeTailEl.innerText;
        modalCodeArea.value = `${cssCode}\n\n${tailCode}`;
        
        // Open Modal
        exportModal.classList.add("open");
    });
    
    modalCloseBtn.addEventListener("click", closeModal);
    exportModal.addEventListener("click", (e) => {
        if (e.target === exportModal) closeModal();
    });
    
    // Modal Copy Clipboard
    modalCopyBtn.addEventListener("click", () => {
        modalCodeArea.select();
        document.execCommand("copy");
        modalCopyBtn.innerText = "Copied!";
        setTimeout(() => {
            modalCopyBtn.innerText = "Copy to Clipboard";
        }, 2000);
    });
    
    // Modal Download JSON Config
    modalDownloadBtn.addEventListener("click", () => {
        const activeTheme = full49ThemesList.find(t => t.id === currentActiveThemeId);
        if (!activeTheme) return;
        
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeTheme, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `trenly_theme_${activeTheme.id}_${activeTheme.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    });
}

function closeModal() {
    exportModal.classList.remove("open");
}

// Run the initialization on load
window.addEventListener("DOMContentLoaded", init);
