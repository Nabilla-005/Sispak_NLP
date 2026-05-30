import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Apple,
  ArrowLeft,
  Activity,
  Flame,
  TrendingUp,
  Scale,
  Coffee,
  Utensils,
  Moon,
  Cookie,
  Calculator,
} from "lucide-react";
import {
  getNutritionResults,
  getUserData,
  NutritionResults,
  UserData,
} from "../utils/nutrition-calculator";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Progress } from "../components/ui/progress";

export default function Results() {
  const navigate = useNavigate();
  const [results, setResults] = useState<NutritionResults | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const savedResults = getNutritionResults();
    const savedUserData = getUserData();

    if (!savedResults || !savedUserData) {
      navigate("/input");
      return;
    }

    setResults(savedResults);
    setUserData(savedUserData);
  }, [navigate]);

  if (!results || !userData) {
    return null;
  }

  // Prepare chart data
  const percentageData = [
    { name: "Karbohidrat", value: results.carbsPercentage, color: "#16a34a" },
    { name: "Protein", value: results.proteinPercentage, color: "#ea580c" },
    { name: "Lemak", value: results.fatPercentage, color: "#eab308" },
  ];

  const getBMIColor = (bmi: number) => {
    if (bmi < 18.5) return "text-blue-600";
    if (bmi < 25) return "text-green-600";
    if (bmi < 30) return "text-orange-600";
    return "text-red-600";
  };

  const getBMIBgColor = (bmi: number) => {
    if (bmi < 18.5) return "bg-blue-50 border-blue-200";
    if (bmi < 25) return "bg-green-50 border-green-200";
    if (bmi < 30) return "bg-orange-50 border-orange-200";
    return "bg-red-50 border-red-200";
  };

  const getNutritionCategoryColor = (category: string) => {
    if (category === "Kurang") return "bg-blue-100 text-blue-700";
    if (category === "Normal") return "bg-green-100 text-green-700";
    return "bg-orange-100 text-orange-700";
  };

  const getActivityLevelText = (level: string) => {
    if (level === "light") return "Ringan";
    if (level === "moderate") return "Sedang";
    return "Berat";
  };

  const getGoalText = (goal?: string) => {
    if (goal === "maintain") return "Menjaga Berat Badan";
    if (goal === "loss") return "Menurunkan Berat Badan";
    if (goal === "gain") return "Menambah Berat Badan";
    return "Menjaga Berat Badan";
  };

  const mealImages = {
    breakfast: "https://images.unsplash.com/photo-1620649214867-d0f1661f0d64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmVha2Zhc3QlMjBoZWFsdGh5JTIwbWVhbHxlbnwxfHx8fDE3NzQzNDI4MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    lunch: "https://images.unsplash.com/photo-1661081090172-f91124f63c51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdW5jaCUyMGhlYWx0aHklMjBtZWFsJTIwcmljZXxlbnwxfHx8fDE3NzQ0MDY4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    dinner: "https://images.unsplash.com/photo-1770494660219-8699c954adf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5uZXIlMjBoZWFsdGh5JTIwbWVhbCUyMHByb3RlaW58ZW58MXx8fHwxNzc0NDA2ODMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    snacks: "https://images.unsplash.com/photo-1559852925-a9b83b8387d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwc25hY2tzJTIwZnJ1aXRzJTIwbnV0c3xlbnwxfHx8fDE3NzQzOTExMjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      {/* Header */}
      <header className="px-6 py-4 border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <Apple className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold text-green-900">
                Perencana Gizi Pintar
              </span>
            </div>
          </div>
          <Button
            onClick={() => navigate("/input")}
            variant="outline"
            className="border-green-600 text-green-700 hover:bg-green-50"
          >
            Hitung Ulang
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="px-6 py-12">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Success Message */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Rencana Nutrisi Personal Anda
            </h1>
            <p className="text-lg text-gray-600">
              Berdasarkan standar AKG Indonesia dan analisis fuzzy logic
            </p>
          </div>

{/* Input Pengguna */}
<Card className="shadow-xl border-0 bg-gradient-to-br from-blue-50 to-white rounded-2xl">
  <CardHeader>
    <CardTitle className="text-2xl text-blue-700 flex items-center gap-2">
      📥 Data Input Pengguna
    </CardTitle>
  </CardHeader>

  <CardContent>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <div className="p-4 rounded-xl bg-white shadow-sm border">
        <div className="text-sm text-gray-500">Umur</div>
        <div className="text-lg font-bold">{userData.age} tahun</div>
      </div>

      <div className="p-4 rounded-xl bg-white shadow-sm border">
        <div className="text-sm text-gray-500">Jenis Kelamin</div>
        <div className="text-lg font-bold">
          {userData.gender === "male" ? "Pria" : "Wanita"}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-white shadow-sm border">
        <div className="text-sm text-gray-500">Tinggi Badan</div>
        <div className="text-lg font-bold">{userData.height} cm</div>
      </div>

      <div className="p-4 rounded-xl bg-white shadow-sm border">
        <div className="text-sm text-gray-500">Berat Badan</div>
        <div className="text-lg font-bold">{userData.weight} kg</div>
      </div>

      <div className="p-4 rounded-xl bg-white shadow-sm border">
        <div className="text-sm text-gray-500">Aktivitas</div>
        <div className="text-lg font-bold">
          {getActivityLevelText(userData.activityLevel)}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-white shadow-sm border">
        <div className="text-sm text-gray-500">Tujuan</div>
        <div className="text-lg font-bold">
          {getGoalText(userData.goal)}
        </div>
      </div>

    </div>
  </CardContent>
</Card>

         {/* Calculation Results - BBI, KB, TKH */}
<Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-green-100">
  <CardHeader>
    <CardTitle className="flex items-center gap-2 text-2xl">
      <Calculator className="w-6 h-6 text-green-600" />
      Hasil Perhitungan
    </CardTitle>
  </CardHeader>

  <CardContent>
    <div className="grid md:grid-cols-3 gap-6 items-stretch">

      {/* BBI */}
      <div className="relative bg-white rounded-3xl p-6 shadow-md border hover:shadow-xl transition overflow-hidden">

  <div className="absolute top-0 right-0 w-24 h-24 bg-green-100 rounded-full blur-2xl opacity-60" />

  <div className="text-sm text-gray-500 mb-2">
    Berat Badan Ideal
  </div>

<div className="flex items-end gap-2">
  <div className="text-3xl font-bold text-green-600 leading-none">
    {results.bbi}
  </div>
  <div className="text-base font-medium text-gray-500 mb-1">
    kg
  </div>
</div>

  <div className="mt-4 text-sm text-gray-600">
    💡 Berat ideal berdasarkan tinggi & usia
  </div>

</div>

      {/* KB */}
      <div className="relative bg-white rounded-3xl p-6 shadow-md border hover:shadow-xl transition overflow-hidden">

  <div className="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-full blur-2xl opacity-60" />

  <div className="text-sm text-gray-500 mb-2">
    Kalori Basal
  </div>

  <div className="flex items-end gap-2">
  <div className="text-3xl font-bold text-orange-500 leading-none">
    {results.kb}
  </div>
  <div className="text-base font-medium text-gray-500 mb-1">
    kkal
  </div>
</div>

  <div className="mt-4 text-sm text-gray-600">
    🔥 Energi minimum tubuh saat istirahat
  </div>

</div>

      {/* TKH */}
     <div className="relative bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition overflow-hidden">

  <div className="absolute top-0 right-0 w-28 h-28 bg-white/20 rounded-full blur-2xl" />

  <div className="text-sm text-white/80 mb-2">
    Kebutuhan Kalori Harian
  </div>

  <div className="flex items-end gap-2">
  <div className="text-3xl font-bold leading-none">
    {results.tkh}
  </div>
  <div className="text-base font-medium text-white/80 mb-1">
    kkal
  </div>
</div>

  <div className="mt-4 text-sm text-white/90">
    ⚡ Sudah termasuk aktivitas ({results.activityFactor}%)
  </div>

</div>

    </div>
  </CardContent>
</Card>

          {/* Key Metrics Grid */}
          <div className="grid md:grid-cols-4 gap-6">
            {/* BMI Card */}
            <Card
              className={`shadow-lg border-2 ${getBMIBgColor(results.bmi)}`}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Scale className={`w-5 h-5 ${getBMIColor(results.bmi)}`} />
                  <span className="text-sm font-medium text-gray-600">
                    Indeks BMI (Status Gizi)
                  </span>
                </div>
                <div className={`text-3xl font-bold ${getBMIColor(results.bmi)}`}>
                  {results.bmi}
                </div>
                <div className={`text-lg font-bold mt-2 ${getBMIColor(results.bmi)}`}>
  {results.bmiCategory}
</div>
              </CardContent>
            </Card>

{/* Rekomendasi */}
<Card className="shadow-lg border-2 border-green-200 bg-green-50">
  <CardHeader>
    <CardTitle className="text-green-900">
      Rekomendasi Berat Badan
    </CardTitle>
  </CardHeader>
  <CardContent>
    <p className="text-gray-700 text-lg leading-relaxed">
      {results.recommendation}
    </p>
  </CardContent>
</Card>


            {/* Daily Calories */}
            <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-50 to-orange-100">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Flame className="w-5 h-5 text-orange-600" />
                  <span className="text-sm font-medium text-gray-600">
                    Target Kalori Harian
                  </span>
                </div>
                <div className="text-3xl font-bold text-orange-600">
                  {results.calories}
                </div>
                <div className="text-sm text-gray-600 mt-1">kkal/hari</div>
              </CardContent>
            </Card>

            {/* Nutrition Category */}
            <Card className="shadow-lg border-0 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-5 h-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-600">
                    Kebutuhan Gizi
                  </span>
                </div>
                <Badge
                  className={`${getNutritionCategoryColor(
                    results.nutritionCategory
                  )} text-base px-4 py-1`}
                >
                  {results.nutritionCategory}
                </Badge>
                <div className="text-sm text-gray-600 mt-2">
                  Hasil fuzzy logic
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Macronutrients Section */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Macronutrient Distribution Chart */}
            <Card className="shadow-lg border-0 bg-white">
              <CardHeader>
                <CardTitle>Distribusi Makronutrien</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={percentageData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {percentageData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 text-center text-sm text-gray-600">
                  Berdasarkan standar AKG Indonesia
                </div>
              </CardContent>
            </Card>

            {/* Macronutrient Details */}
            <Card className="shadow-lg border-0 bg-white">
              <CardHeader>
                <CardTitle>Kebutuhan Makronutrien Harian</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Carbohydrates */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-600" />
                      <span className="font-medium">Karbohidrat</span>
                    </div>
                    <span className="text-2xl font-bold text-green-600">
                      {results.carbs}g
                    </span>
                  </div>
                  <Progress
                    value={results.carbsPercentage}
                    className="h-2 bg-gray-200"
                  />
                  <div className="text-sm text-gray-600 mt-1">
                    {results.carbsPercentage}% dari total kalori
                  </div>
                </div>

                {/* Protein */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-600" />
                      <span className="font-medium">Protein</span>
                    </div>
                    <span className="text-2xl font-bold text-orange-600">
                      {results.protein}g
                    </span>
                  </div>
                  <Progress
                    value={results.proteinPercentage}
                    className="h-2 bg-gray-200"
                  />
                  <div className="text-sm text-gray-600 mt-1">
                    {results.proteinPercentage}% dari total kalori
                  </div>
                </div>

                {/* Fat */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-600" />
                      <span className="font-medium">Lemak</span>
                    </div>
                    <span className="text-2xl font-bold text-yellow-600">
                      {results.fat}g
                    </span>
                  </div>
                  <Progress
                    value={results.fatPercentage}
                    className="h-2 bg-gray-200"
                  />
                  <div className="text-sm text-gray-600 mt-1">
                    {results.fatPercentage}% dari total kalori
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Meal Plan Section */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Rekomendasi Menu Harian
              </h2>
              <p className="text-gray-600">
                Saran menu harian yang dipersonalisasi berdasarkan kebutuhan kalori Anda
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Breakfast */}
              <Card className="shadow-lg border-0 bg-white overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback
                    src={mealImages.breakfast}
                    alt="Sarapan"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Coffee className="w-5 h-5 text-orange-600" />
                      Sarapan
                    </CardTitle>
                    <Badge className="bg-orange-100 text-orange-700">
                      {results.mealPlan.breakfast.calories} kkal
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {results.mealPlan.breakfast.items.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-700"
                      >
                        <span className="text-green-600 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Lunch */}
              <Card className="shadow-lg border-0 bg-white overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback
                    src={mealImages.lunch}
                    alt="Makan Siang"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Utensils className="w-5 h-5 text-green-600" />
                      Makan Siang
                    </CardTitle>
                    <Badge className="bg-green-100 text-green-700">
                      {results.mealPlan.lunch.calories} kkal
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {results.mealPlan.lunch.items.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-700"
                      >
                        <span className="text-green-600 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Dinner */}
              <Card className="shadow-lg border-0 bg-white overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback
                    src={mealImages.dinner}
                    alt="Makan Malam"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Moon className="w-5 h-5 text-purple-600" />
                      Makan Malam
                    </CardTitle>
                    <Badge className="bg-purple-100 text-purple-700">
                      {results.mealPlan.dinner.calories} kkal
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {results.mealPlan.dinner.items.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-700"
                      >
                        <span className="text-green-600 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Snacks */}
              <Card className="shadow-lg border-0 bg-white overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback
                    src={mealImages.snacks}
                    alt="Snack"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Cookie className="w-5 h-5 text-yellow-600" />
                      Snack
                    </CardTitle>
                    <Badge className="bg-yellow-100 text-yellow-700">
                      {results.mealPlan.snacks.calories} kkal
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {results.mealPlan.snacks.items.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-700"
                      >
                        <span className="text-green-600 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Button
              size="lg"
              onClick={() => navigate("/input")}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 px-8"
            >
              Hitung Ulang
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/")}
              className="border-green-600 text-green-700 hover:bg-green-50 px-8"
            >
              Kembali ke Beranda
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="px-6 py-8 bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto text-center text-gray-600">
          <p>
            © 2026 Perencana Gizi Pintar. Berdasarkan Standar AKG Indonesia & Fuzzy
            Logic.
          </p>
        </div>
      </footer>
    </div>
  );
}
