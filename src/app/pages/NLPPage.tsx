import { useState } from "react";
import { ArrowLeft, Bot, Send, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

type Step = "idle" | "weight" | "height" | "done";

export default function NLPNutrition() {
  const navigate = useNavigate();

  /* =========================
     CHAT STATE
  ========================= */
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text:
        "Halo 👋\nSaya AI Nutrisi.\n\nSaya bisa bantu:\n• BMI\n• Kalori\n• Protein\n• Karbohidrat\n• Lemak\n• Diet / Bulk / Cutting\n\nSilakan mulai 😊",
    },
  ]);

  const [input, setInput] = useState("");

  /* =========================
     USER MEMORY
  ========================= */
  const [weight, setWeight] = useState<number | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [goal, setGoal] = useState<"gain" | "loss" | "maintain" | "">("");

  const [step, setStep] = useState<Step>("idle");

  /* =========================
     STOPWORDS
  ========================= */
  const stopwords = [
    "saya","aku","gw","gua","ingin","mau","dan","yang","di","ke","dari",
    "untuk","dengan","adalah","itu","ini","agar","jadi","lebih","atau",
    "karena","apa","berapa","tolong","dong","ya","nih","nya"
  ];

  function stemming(word: string) {
    let w = word.toLowerCase();

    const dictionary: Record<string, string> = {
      menambah: "tambah",
      bertambah: "tambah",
      menurunkan: "turun",
      penurunan: "turun",
      makanan: "makan",
      kebutuhan: "butuh",
      proteinnya: "protein",
      karbohidratnya: "karbohidrat",
      dieting: "diet",
      bulking: "bulk",
      cutting: "cut",
    };

    if (dictionary[w]) return dictionary[w];

    const suffixes = ["lah","kah","nya","pun","ku","mu","kan","an","i"];
    for (const s of suffixes) {
      if (w.endsWith(s) && w.length > s.length + 2) {
        w = w.slice(0, -s.length);
        break;
      }
    }

    const prefixes = [
      "meng","meny","men","mem","me","peng","peny","pen",
      "pem","ber","ter","per","pel","di","ke","se"
    ];

    for (const p of prefixes) {
      if (w.startsWith(p) && w.length > p.length + 2) {
        w = w.slice(p.length);
        break;
      }
    }

    return w;
  }

  function preprocess(text: string) {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(" ")
      .filter((w) => w && !stopwords.includes(w))
      .map(stemming);
  }

  /* =========================
     NUMBER EXTRACTION
  ========================= */
  function extractWeight(text: string) {
    const match = text.match(/(\d+)\s?(kg)?/i);
    return match ? parseInt(match[1]) : null;
  }

  function extractHeight(text: string) {
    const match = text.match(/(\d+)\s?(cm)?/i);
    if (!match) return null;

    const num = parseInt(match[1]);
    return num > 100 ? num : null;
  }

  /* =========================
     BMI
  ========================= */
  function calculateBMI(bb: number, tb: number) {
    return bb / Math.pow(tb / 100, 2);
  }

  /* =========================
     MAIN NLP ENGINE
  ========================= */
  function generateResponse(userText: string) {
    const tokens = preprocess(userText);

    const bb = extractWeight(userText);
    const tb = extractHeight(userText);

    /* =========================
       STEP: WEIGHT INPUT
    ========================= */
    if (step === "weight") {
      if (!bb) return "Masukkan berat badan (contoh: 60 kg)";

      setWeight(bb);
      setStep("height");

      return `✅ Berat badan: ${bb} kg\n\nSekarang berapa tinggi badan Anda?`;
    }

    /* =========================
       STEP: HEIGHT INPUT
    ========================= */
    if (step === "height") {
      if (!tb) return "Masukkan tinggi badan (contoh: 170 cm)";

      setHeight(tb);
      setStep("done");

      const finalWeight = weight ?? bb;
      const finalHeight = tb;

      if (!finalWeight) return "Data berat badan belum lengkap.";

      const bmi = calculateBMI(finalWeight, finalHeight);

      let category = "";
      if (bmi < 18.5) category = "Kurus";
      else if (bmi < 25) category = "Normal";
      else if (bmi < 30) category = "Gemuk";
      else category = "Obesitas";

      const calories =
        goal === "gain"
          ? finalWeight * 40
          : goal === "loss"
          ? finalWeight * 28
          : finalWeight * 33;

      const carbs =
        goal === "gain"
          ? finalWeight * 5
          : goal === "loss"
          ? finalWeight * 2
          : finalWeight * 3;

      const protein =
        goal === "gain"
          ? finalWeight * 2
          : goal === "loss"
          ? finalWeight * 2
          : finalWeight * 1.5;

      const fat =
        goal === "gain"
          ? finalWeight * 1
          : goal === "loss"
          ? finalWeight * 0.8
          : finalWeight * 0.8;

      return `
📊 BMI: ${bmi.toFixed(1)} (${category})

🔥 Kalori: ${Math.round(calories)} kkal
🍚 Karbo: ${Math.round(carbs)} g
🥩 Protein: ${Math.round(protein)} g
🥑 Lemak: ${Math.round(fat)} g
`;
    }

    /* =========================
       DETECT GOAL
    ========================= */
    if (
      tokens.includes("tambah") ||
      tokens.includes("bulk") ||
      tokens.includes("naik")
    ) {
      setGoal("gain");
      setStep("weight");

      return "Baik 👍 Anda ingin menaikkan berat badan.\n\nBerapa berat badan Anda?";
    }

    if (
      tokens.includes("turun") ||
      tokens.includes("diet") ||
      tokens.includes("cut")
    ) {
      setGoal("loss");
      setStep("weight");

      return "Baik 👍 Anda ingin menurunkan berat badan.\n\nBerapa berat badan Anda?";
    }

    /* =========================
       INFO SECTION
    ========================= */
    if (tokens.includes("bmi")) {
      return "BMI = indikator berat badan ideal.";
    }

    if (tokens.includes("protein")) {
      return "Protein membantu membangun otot.";
    }

    if (tokens.includes("karbohidrat") || tokens.includes("karbo")) {
      return "Karbohidrat adalah sumber energi utama.";
    }

    if (tokens.includes("lemak")) {
      return "Lemak sehat penting untuk hormon.";
    }

    if (tokens.includes("kalori")) {
      return "Kalori adalah energi dari makanan.";
    }

    if (tokens.includes("menu") || tokens.includes("makan")) {
      return "Contoh menu: nasi + ayam + sayur.";
    }

    return "Coba tanya: BMI, protein, kalori, diet, atau bulk.";
  }

  /* =========================
     SEND MESSAGE
  ========================= */
  function handleSend() {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      sender: "user",
      text: input,
    };

    const botMessage: ChatMessage = {
      sender: "bot",
      text: generateResponse(input),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      {/* HEADER */}
      <header className="px-6 py-4 border-b bg-white">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>

          <div>
            <h1 className="text-xl font-bold text-green-700">
              AI Nutrisi Assistant
            </h1>
            <p className="text-sm text-gray-500">
              NLP + Stemming + Stopword Removal
            </p>
          </div>
        </div>
      </header>

      {/* CHAT */}
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-xl border-0 rounded-3xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-6 h-6 text-green-600" />
              Chat Nutrisi Pintar
            </CardTitle>
          </CardHeader>

          <CardContent>
            {/* CHAT BOX */}
            <div className="h-[500px] overflow-y-auto space-y-4 mb-6 pr-2">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-2xl whitespace-pre-line ${
                      msg.sender === "user"
                        ? "bg-green-600 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <div className="flex gap-2">
                      {msg.sender === "bot" ? (
                        <Bot className="w-5 h-5 mt-1" />
                      ) : (
                        <User className="w-5 h-5 mt-1" />
                      )}
                      <div>{msg.text}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* INPUT */}
            <div className="flex gap-3">
              <Input
                value={input}
                placeholder="Tanyakan nutrisi..."
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />

              <Button
                onClick={handleSend}
                className="bg-green-600 hover:bg-green-700"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}