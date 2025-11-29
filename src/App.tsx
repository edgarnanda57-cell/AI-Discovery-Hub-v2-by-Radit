import { useState } from "react";
import { Header } from "./components/Header";
import { CategoryFilter } from "./components/CategoryFilter";
import { FeaturedArticles } from "./components/FeaturedArticles";
import { AICard } from "./components/AICard";

interface AIPlatform {
  name: string;
  description: string;
  category: string;
  features: string[];
  pricing: string;
  url: string;
  isPremium?: boolean;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState("semua");

  const aiPlatforms: AIPlatform[] = [
    // TEKS
    {
      name: "ChatGPT",
      description:
        "Model bahasa AI terdepan dari OpenAI untuk percakapan dan pembuatan konten",
      category: "Teks",
      features: [
        "Generasi teks berkualitas tinggi",
        "Pemahaman konteks mendalam",
        "Multibahasa support",
        "Analisis dan coding capabilities",
      ],
      pricing: "Gratis / Premium $20/bulan",
      url: "https://chat.openai.com",
      isPremium: true,
    },
    {
      name: "Claude",
      description:
        "AI assistant dari Anthropic dengan fokus pada keamanan dan keandalan",
      category: "Teks",
      features: [
        "Respons aman dan bertanggung jawab",
        "Analisis dokumen panjang",
        "Reasoning yang superior",
        "Konteks hingga 200K token",
      ],
      pricing: "Gratis / Pro $20/bulan",
      url: "https://claude.ai",
      isPremium: true,
    },
    {
      name: "Google Gemini",
      description:
        "Model AI multimodal dari Google dengan integrasi ekosistem Google",
      category: "Teks",
      features: [
        "Integrasi Google Workspace",
        "Multimodal (teks, gambar, video)",
        "Real-time information access",
        "Advanced reasoning",
      ],
      pricing: "Gratis / Advanced $19.99/bulan",
      url: "https://gemini.google.com",
      isPremium: true,
    },
    {
      name: "Jasper AI",
      description:
        "Platform AI writing khusus untuk marketing dan content creation",
      category: "Teks",
      features: [
        "50+ templates untuk konten",
        "Brand voice customization",
        "SEO optimization",
        "Team collaboration tools",
      ],
      pricing: "Dari $39/bulan",
      url: "https://jasper.ai",
    },

    // GAMBAR
    {
      name: "DALL-E 3",
      description:
        "Generator gambar AI dari OpenAI dengan kualitas fotorealistik",
      category: "Gambar",
      features: [
        "Gambar ultra-realistis",
        "Prompt adherence sempurna",
        "Multiple style variations",
        "Integrasi ChatGPT",
      ],
      pricing: "Via ChatGPT Plus $20/bulan",
      url: "https://openai.com/dall-e-3",
      isPremium: true,
    },
    {
      name: "Midjourney",
      description:
        "Platform AI art generation terpopuler untuk gambar artistik berkualitas tinggi",
      category: "Gambar",
      features: [
        "Kualitas artistik superior",
        "Style consistency",
        "Community gallery",
        "Upscaling & variations",
      ],
      pricing: "Dari $10/bulan",
      url: "https://midjourney.com",
      isPremium: true,
    },
    {
      name: "Stable Diffusion",
      description:
        "Open-source AI image generator dengan kontrol penuh",
      category: "Gambar",
      features: [
        "Open-source & customizable",
        "Local deployment option",
        "ControlNet support",
        "No content restrictions",
      ],
      pricing: "Gratis (self-hosted)",
      url: "https://stability.ai",
    },
    {
      name: "Leonardo AI",
      description:
        "Platform AI untuk game assets dan creative content",
      category: "Gambar",
      features: [
        "Consistent character generation",
        "Game asset creation",
        "Canvas editing tools",
        "Motion generation",
      ],
      pricing: "Gratis / Dari $12/bulan",
      url: "https://leonardo.ai",
    },

    // VIDEO
    {
      name: "Runway",
      description:
        "Suite lengkap AI video editing dan generation tools",
      category: "Video",
      features: [
        "Text-to-video generation",
        "Video editing AI tools",
        "Green screen removal",
        "Motion tracking & masking",
      ],
      pricing: "Gratis / Dari $12/bulan",
      url: "https://runwayml.com",
      isPremium: true,
    },
    {
      name: "Pika",
      description:
        "AI video generator dengan hasil yang memukau",
      category: "Video",
      features: [
        "Text & image to video",
        "Video expansion & editing",
        "Lipsyncing capabilities",
        "Scene extension",
      ],
      pricing: "Gratis / Pro $28/bulan",
      url: "https://pika.art",
    },
    {
      name: "Synthesia",
      description:
        "Platform untuk membuat video dengan AI avatars",
      category: "Video",
      features: [
        "140+ AI avatars",
        "120+ languages",
        "Custom avatar creation",
        "Professional templates",
      ],
      pricing: "Dari $29/bulan",
      url: "https://synthesia.io",
    },
    {
      name: "HeyGen",
      description:
        "Buat video marketing dengan AI avatars dalam hitungan menit",
      category: "Video",
      features: [
        "Realistic AI avatars",
        "Voice cloning",
        "Multilingual support",
        "Video translation",
      ],
      pricing: "Gratis / Dari $24/bulan",
      url: "https://heygen.com",
    },

    // AUDIO
    {
      name: "ElevenLabs",
      description:
        "Text-to-speech AI dengan suara paling realistis",
      category: "Audio",
      features: [
        "Ultra-realistic voices",
        "Voice cloning",
        "29 languages support",
        "Emotion & tone control",
      ],
      pricing: "Gratis / Dari $5/bulan",
      url: "https://elevenlabs.io",
      isPremium: true,
    },
    {
      name: "Murf AI",
      description:
        "Studio voiceover AI profesional untuk video dan presentasi",
      category: "Audio",
      features: [
        "120+ AI voices",
        "Voice changer",
        "Video & audio sync",
        "Collaboration tools",
      ],
      pricing: "Gratis / Dari $19/bulan",
      url: "https://murf.ai",
    },
    {
      name: "Descript",
      description:
        "All-in-one audio & video editing dengan AI transcription",
      category: "Audio",
      features: [
        "AI transcription",
        "Text-based editing",
        "Studio sound enhancement",
        "Overdub voice cloning",
      ],
      pricing: "Gratis / Dari $12/bulan",
      url: "https://descript.com",
    },
    {
      name: "Adobe Podcast",
      description:
        "AI audio enhancement untuk podcast berkualitas studio",
      category: "Audio",
      features: [
        "One-click enhancement",
        "Noise reduction",
        "Echo removal",
        "Mic check tools",
      ],
      pricing: "Gratis",
      url: "https://podcast.adobe.com",
    },

    // CODING
    {
      name: "GitHub Copilot",
      description:
        "AI pair programmer yang membantu coding Anda",
      category: "Coding",
      features: [
        "Code suggestions real-time",
        "Multi-language support",
        "Context-aware completions",
        "IDE integration",
      ],
      pricing: "$10/bulan",
      url: "https://github.com/features/copilot",
      isPremium: true,
    },
    {
      name: "Tabnine",
      description:
        "AI code assistant dengan privacy-first approach",
      category: "Coding",
      features: [
        "Team learning capabilities",
        "On-premise deployment",
        "Code security compliance",
        "Custom model training",
      ],
      pricing: "Gratis / Pro $12/bulan",
      url: "https://tabnine.com",
    },
    {
      name: "Replit AI",
      description:
        "AI coding assistant terintegrasi dengan Replit IDE",
      category: "Coding",
      features: [
        "Code generation",
        "Bug detection & fixing",
        "Code explanation",
        "Deployment automation",
      ],
      pricing: "Gratis / Dari $20/bulan",
      url: "https://replit.com",
    },
    {
      name: "Cursor",
      description:
        "AI-powered code editor built for productivity",
      category: "Coding",
      features: [
        "Chat with your codebase",
        "Multi-file editing",
        "Codebase indexing",
        "Privacy mode available",
      ],
      pricing: "Gratis / Pro $20/bulan",
      url: "https://cursor.sh",
      isPremium: true,
    },

    // PRODUKTIVITAS
    {
      name: "Notion AI",
      description:
        "AI assistant terintegrasi dalam workspace Notion Anda",
      category: "Produktivitas",
      features: [
        "Writing assistance",
        "Auto-fill tables",
        "Summarization",
        "Translation",
      ],
      pricing: "$10/bulan (add-on)",
      url: "https://notion.so/product/ai",
    },
    {
      name: "Grammarly",
      description:
        "AI writing assistant untuk komunikasi lebih efektif",
      category: "Produktivitas",
      features: [
        "Grammar & spell check",
        "Tone detection",
        "Plagiarism checker",
        "Style suggestions",
      ],
      pricing: "Gratis / Premium $12/bulan",
      url: "https://grammarly.com",
      isPremium: true,
    },
    {
      name: "Otter.ai",
      description:
        "AI meeting assistant dengan transcription real-time",
      category: "Produktivitas",
      features: [
        "Live transcription",
        "Meeting summaries",
        "Action items extraction",
        "Speaker identification",
      ],
      pricing: "Gratis / Pro $16.99/bulan",
      url: "https://otter.ai",
    },
    {
      name: "Mem",
      description:
        "AI-powered workspace untuk knowledge management",
      category: "Produktivitas",
      features: [
        "Auto-organization",
        "Smart search",
        "Knowledge graph",
        "Meeting notes AI",
      ],
      pricing: "Dari $8/bulan",
      url: "https://mem.ai",
    },

    // RISET
    {
      name: "Perplexity AI",
      description:
        "AI search engine dengan citations dan sources",
      category: "Riset",
      features: [
        "Cited answers",
        "Follow-up questions",
        "Multiple sources",
        "Academic research mode",
      ],
      pricing: "Gratis / Pro $20/bulan",
      url: "https://perplexity.ai",
      isPremium: true,
    },
    {
      name: "Consensus",
      description:
        "AI search engine khusus untuk scientific papers",
      category: "Riset",
      features: [
        "200M+ research papers",
        "Evidence-based answers",
        "Study snapshots",
        "Citation export",
      ],
      pricing: "Gratis / Premium $8.99/bulan",
      url: "https://consensus.app",
    },
    {
      name: "Elicit",
      description:
        "AI research assistant untuk literature review",
      category: "Riset",
      features: [
        "Paper summarization",
        "Data extraction",
        "Research synthesis",
        "Custom workflows",
      ],
      pricing: "Gratis / Plus $12/bulan",
      url: "https://elicit.org",
    },
    {
      name: "Semantic Scholar",
      description:
        "AI-powered scientific literature search dari Allen Institute",
      category: "Riset",
      features: [
        "Smart filters",
        "Citation analysis",
        "Paper recommendations",
        "Research trends",
      ],
      pricing: "Gratis",
      url: "https://semanticscholar.org",
    },
  ];

  const filteredPlatforms =
    selectedCategory === "semua"
      ? aiPlatforms
      : aiPlatforms.filter(
          (platform) =>
            platform.category.toLowerCase() ===
            selectedCategory,
        );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <FeaturedArticles />

      {/* AI Platforms Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-white mb-2">
            {selectedCategory === "semua"
              ? "Semua Platform AI"
              : `Platform AI: ${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`}
          </h2>
          <p className="text-slate-400">
            Menampilkan {filteredPlatforms.length} platform
            terbaik
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlatforms.map((platform, index) => (
            <AICard
              key={platform.name}
              {...platform}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/80 backdrop-blur-md mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <h3 className="text-white mb-2">
              AI Discovery Hub
            </h3>
            <p className="text-slate-400 mb-6">
              Eksplorasi platform AI terbaik untuk meningkatkan
              produktivitas dan kreativitas Anda
            </p>
            <p className="text-slate-500">
              © 2025 AI Discovery Hub. Semua informasi
              diperbarui secara berkala.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}