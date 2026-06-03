import { useState, useEffect, useRef } from "react";
import { ArrowLeft, Bot, Send, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";

/* =========================
   TYPES
========================= */
interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

type Step = "idle" | "weight" | "height" | "done";

type Intent =
  | "bulk"
  | "diet"
  | "bmi"
  | "calorie"
  | "protein"
  | "carbs"
  | "fat"
  | "water"
  | "exercise"
  | "meal"
  | "greeting"
  | "unknown";

/* =========================
   MAIN COMPONENT
========================= */
export default function NLPNutrition() {
  const navigate = useNavigate();

  const chatRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text:
`👋 Selamat datang di AI Nutrisi!

Kamu bisa bertanya tentang:

📊 Nutrisi Dasar (Pengertian)
• BMI (Indeks Massa Tubuh)
• Kalori harian
• Protein
• Karbohidrat
• Lemak

🥗 Tujuan Tubuh
• Diet / Menurunkan berat badan
• Bulk / Menambah berat badan
• Menjaga berat badan (maintain)

💧 Kesehatan Harian
• Kebutuhan air minum
• Rekomendasi olahraga
• Menu makanan sehat`
    }
  ]);

  const [input, setInput] = useState("");

  const [weight, setWeight] = useState<number | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [goal, setGoal] = useState<"gain" | "loss" | "maintain" | "">("");

  const [step, setStep] = useState<Step>("idle");

  /* =========================
     AUTO SCROLL
  ========================= */
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  /* =========================
     NLP DATA
  ========================= */
  const stopwords = [
    "saya","aku","ingin","mau","tolong","dong","yang","dan","di","ke","dari","untuk"
  ];

  const synonymMap: Record<string, string> = {
    menambah: "bulk",
    bertambah: "bulk",
    naik: "bulk",
    tambah: "bulk",

    menurunkan: "diet",
    turun: "diet",
    kurus: "diet",
    defisit: "diet",

    diet: "diet",
    bulk: "bulk",

    kalori: "calorie",
    energi: "calorie",

    protein: "protein",
    lemak: "fat",
    karbo: "carbs",
    karbohidrat: "carbs",

    air: "water",
    minum: "water",

    olahraga: "exercise",
    gym: "exercise",
    workout: "exercise",

    makan: "meal",
    menu: "meal",

    halo: "greeting",
    hai: "greeting"
  };

  const intentKeywords: Record<Intent, string[]> = {
    bulk: ["bulk"],
    diet: ["diet"],
    bmi: ["bmi", "imt"],
    calorie: ["calorie"],
    protein: ["protein"],
    carbs: ["carbs"],
    fat: ["fat"],
    water: ["water"],
    exercise: ["exercise"],
    meal: ["meal"],
    greeting: ["greeting"],
    unknown: []
  };

  /* =========================
     NLP PROCESSING
  ========================= */
  function preprocess(text: string) {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(" ")
      .filter(w => w && !stopwords.includes(w))
      .map(w => synonymMap[w] || w);
  }

  function detectIntent(tokens: string[]) {
    let best: Intent = "unknown";
    let scoreMax = 0;

    for (const [intent, keywords] of Object.entries(intentKeywords)) {
      let score = 0;

      for (const t of tokens) {
        if (keywords.includes(t)) score++;
      }

      if (score > scoreMax) {
        scoreMax = score;
        best = intent as Intent;
      }
    }

    return { intent: best, score: scoreMax };
  }

  function extractNumber(text: string) {
    const m = text.match(/(\d+)/);
    return m ? parseInt(m[1]) : null;
  }

  function bmi(bb: number, tb: number) {
    return bb / Math.pow(tb / 100, 2);
  }

  /* =========================
     RESPONSE ENGINE (TIDAK DIUBAH)
  ========================= */
  function generateResponse(text: string): string {
    const tokens = preprocess(text);
    const { intent } = detectIntent(tokens);

    const number = extractNumber(text);

    if (step === "weight") {
      if (!number) return "Masukkan berat badan (contoh: 60 kg)";
      setWeight(number);
      setStep("height");
      return `Baik 👍 Berat ${number} kg.\nSekarang tinggi badan Anda?`;
    }

    if (step === "height") {
      if (!number) return "Masukkan tinggi badan (contoh: 170 cm)";

      setHeight(number);
      setStep("done");

      const w = weight ?? 60;
      const h = number;

      const bmiValue = bmi(w, h);

      const category =
        bmiValue < 18.5 ? "Kurus" :
        bmiValue < 25 ? "Normal" :
        bmiValue < 30 ? "Gemuk" : "Obesitas";

      const calories =
        goal === "gain" ? w * 40 :
        goal === "loss" ? w * 28 : w * 33;

      return `📊 BMI: ${bmiValue.toFixed(1)} (${category})

🔥 Kalori: ${Math.round(calories)} kkal
🥩 Protein: ${Math.round(w * 1.8)} g
🍚 Karbo: ${Math.round(w * 3)} g
🥑 Lemak: ${Math.round(w * 0.8)} g`;
    }

    switch (intent) {
      case "greeting":
        return "Halo 👋 Ada yang ingin kamu tanyakan tentang nutrisi?";

      case "bmi":
        return "BMI digunakan untuk mengukur status berat badan.";

      case "calorie":
        return "Kalori adalah energi dari makanan yang kita konsumsi.";

      case "protein":
        return "Protein penting untuk membangun dan memperbaiki otot.";

      case "carbs":
        return "Karbohidrat adalah sumber energi utama tubuh.";

      case "fat":
        return "Lemak sehat dibutuhkan untuk hormon dan energi.";

      case "water":
        return "Minum air 30–35 ml per kg berat badan per hari.";

      case "exercise":
        return "Olahraga rutin 3–5x seminggu sangat dianjurkan.";

      case "meal":
        return "Menu sehat: karbo + protein + sayur seimbang.";

      case "bulk":
        setGoal("gain");
        setStep("weight");
        return "Baik 👍 Kamu ingin menaikkan berat badan. Masukkan berat badanmu.";

      case "diet":
        setGoal("loss");
        setStep("weight");
        return "Baik 👍 Kamu ingin menurunkan berat badan. Masukkan berat badanmu.";
    }

    return "Aku bisa bantu: BMI, kalori, diet, bulk, protein, atau olahraga 😊";
  }

  /* =========================
     SEND MESSAGE
  ========================= */
  function handleSend() {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { sender: "user", text: input };
    const botMsg: ChatMessage = { sender: "bot", text: generateResponse(input) };

    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput("");
  }

  /* =========================
     UI
  ========================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">

      {/* HEADER */}
      <header className="px-6 py-4 border-b bg-white">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft />
          </Button>

          <div>
            <h1 className="text-xl font-bold text-green-700">
              Nutrition AI (Production NLP)
            </h1>
            <p className="text-sm text-gray-500">
              Intent Engine + Context Flow
            </p>
          </div>
        </div>
      </header>

      {/* CHAT */}
      <div className="max-w-4xl mx-auto p-6">
        <Card className="rounded-3xl shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="text-green-600" />
              AI Nutrisi Chatbot
            </CardTitle>
          </CardHeader>

          <CardContent>

            {/* CHAT BOX (UPGRADE UI + AUTO SCROLL) */}
            <div
              ref={chatRef}
              className="h-[500px] overflow-y-auto space-y-4 mb-4 px-2 py-3 scroll-smooth"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`p-3 rounded-2xl max-w-[75%] whitespace-pre-line shadow-sm text-sm leading-relaxed ${
                      m.sender === "user"
                        ? "bg-green-600 text-white rounded-br-sm"
                        : "bg-white border rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* INPUT (UPGRADE UI) */}
            <div className="flex gap-2 items-center bg-white p-2 rounded-xl border shadow-sm">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Tanyakan nutrisi..."
                className="border-0 focus-visible:ring-0"
              />

              <Button
                onClick={handleSend}
                className="bg-green-600 hover:bg-green-700 rounded-xl"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}