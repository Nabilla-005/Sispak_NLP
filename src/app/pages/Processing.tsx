import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardContent } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Apple, CheckCircle2, Loader2 } from "lucide-react";
import {
  getUserData,
  calculateNutrition,
  saveNutritionResults,
} from "../utils/nutrition-calculator";

interface ProcessingStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export default function Processing() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<ProcessingStep[]>([
    {
      id: 1,
      title: "Fuzzifikasi",
      description: "Mengubah nilai input menjadi himpunan fuzzy (usia, BMI, aktivitas)",
      completed: false,
    },
    {
      id: 2,
      title: "Evaluasi Rule",
      description: "Menerapkan aturan fuzzy logic berdasarkan standar AKG Indonesia",
      completed: false,
    },
    {
      id: 3,
      title: "Defuzzifikasi",
      description: "Mengubah output fuzzy menjadi nilai nutrisi yang tepat",
      completed: false,
    },
    {
      id: 4,
      title: "Perencanaan Menu",
      description: "Membuat rekomendasi menu personal",
      completed: false,
    },
  ]);

  useEffect(() => {
    // Check if user data exists
    const userData = getUserData();
    if (!userData) {
      navigate("/input");
      return;
    }

    // Simulate processing steps
    const stepDuration = 1000; // 1 second per step
    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += 1;
      setProgress(currentProgress);

      // Update steps based on progress
      const stepIndex = Math.floor((currentProgress / 100) * steps.length);
      setCurrentStep(stepIndex);

      // Mark steps as completed
      setSteps((prev) =>
        prev.map((step, index) => ({
          ...step,
          completed: index < stepIndex,
        }))
      );

      // When complete, calculate and navigate
      if (currentProgress >= 100) {
        clearInterval(interval);
        
        // Calculate nutrition results
        const results = calculateNutrition(userData);
        saveNutritionResults(results);

        // Navigate to results after a short delay
        setTimeout(() => {
          navigate("/results");
        }, 500);
      }
    }, stepDuration / 25); // Update progress smoothly

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50 flex items-center justify-center px-6">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mb-4">
            <Apple className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Memproses Data Anda
          </h1>
          <p className="text-lg text-gray-600">
            Menganalisis informasi Anda dengan algoritma fuzzy logic
          </p>
        </div>

        {/* Progress Card */}
        <Card className="shadow-2xl border-0 bg-white mb-8">
          <CardContent className="p-8">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-600">
                  Progres Keseluruhan
                </span>
                <span className="text-2xl font-bold text-green-600">
                  {progress}%
                </span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>

            {/* Processing Steps */}
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className={`flex items-start gap-4 p-4 rounded-xl transition-all ${
                    currentStep === index
                      ? "bg-green-50 border-2 border-green-200"
                      : step.completed
                      ? "bg-gray-50"
                      : "bg-white"
                  }`}
                >
                  <div className="flex-shrink-0 pt-1">
                    {step.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    ) : currentStep === index ? (
                      <Loader2 className="w-6 h-6 text-green-600 animate-spin" />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-gray-300" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`font-semibold mb-1 ${
                        currentStep === index || step.completed
                          ? "text-gray-900"
                          : "text-gray-500"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm ${
                        currentStep === index || step.completed
                          ? "text-gray-600"
                          : "text-gray-400"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Info Box */}
        <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center">
          <p className="text-gray-700">
            <span className="font-semibold text-green-700">Tahukah Anda?</span> Sistem
            fuzzy logic kami mempertimbangkan berbagai faktor secara bersamaan untuk
            memberikan rekomendasi nutrisi yang lebih akurat dibandingkan metode
            perhitungan tradisional.
          </p>
        </div>
      </div>
    </div>
  );
}