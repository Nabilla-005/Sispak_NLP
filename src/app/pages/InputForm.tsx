import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Slider } from "../components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Apple, ArrowLeft, Target, Info } from "lucide-react";
import { UserData, saveUserData } from "../utils/nutrition-calculator";

export default function InputForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<UserData>({
    age: 20,
    gender: "male",
    weight: 60,
    height: 165,
    activityLevel: "moderate",
    goal: "maintain",
  });
  const [showActivityInfo, setShowActivityInfo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveUserData(formData);
    navigate("/processing");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      {/* Header */}
      <header className="px-6 py-4 border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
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
        </div>
      </header>

      {/* Main Content */}
      <div className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Langkah 1 dari 3</span>
              <span className="text-sm text-gray-500">Data Diri Anda</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-gradient-to-r from-green-600 to-green-500 rounded-full" />
            </div>
          </div>

          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Ceritakan Tentang Diri Anda
            </h1>
            <p className="text-lg text-gray-600">
              Bantu kami menghitung rencana nutrisi personal Anda
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information Card */}
            <Card className="shadow-lg border-0 bg-white">
              <CardHeader>
                <CardTitle className="text-2xl">Data Pribadi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Age Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="age" className="text-base font-medium">
                      Umur
                    </Label>
                    <span className="text-2xl font-bold text-green-600">
                      {formData.age} tahun
                    </span>
                  </div>
                  <Slider
                    id="age"
                    min={13}
                    max={21}
                    step={1}
                    value={[formData.age]}
                    onValueChange={(value) =>
                      setFormData({ ...formData, age: value[0] })
                    }
                    className="py-2"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>13 tahun</span>
                    <span>21 tahun</span>
                  </div>
                </div>

                {/* Gender */}
                <div className="space-y-3">
                  <Label className="text-base font-medium">Jenis Kelamin</Label>
                  <RadioGroup
                    value={formData.gender}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        gender: value as "male" | "female",
                      })
                    }
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <label
                        htmlFor="male"
                        className={`flex items-center justify-center space-x-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          formData.gender === "male"
                            ? "border-green-600 bg-green-50"
                            : "border-gray-200 hover:border-green-300"
                        }`}
                      >
                        <RadioGroupItem value="male" id="male" />
                        <span className="text-base font-medium">Pria</span>
                      </label>
                      <label
                        htmlFor="female"
                        className={`flex items-center justify-center space-x-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          formData.gender === "female"
                            ? "border-green-600 bg-green-50"
                            : "border-gray-200 hover:border-green-300"
                        }`}
                      >
                        <RadioGroupItem value="female" id="female" />
                        <span className="text-base font-medium">Wanita</span>
                      </label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Height Slider */}
<div className="space-y-3">
  <div className="flex items-center justify-between">
    <Label htmlFor="height" className="text-base font-medium">
      Tinggi Badan
    </Label>
    <span className="text-2xl font-bold text-green-600">
      {formData.height} cm
    </span>
  </div>

  <Slider
    id="height"
    min={100}
    max={200}
    step={1}
    value={[formData.height]}
    onValueChange={(value) =>
      setFormData({ ...formData, height: value[0] })
    }
    className="py-2"
  />

  <div className="flex justify-between text-sm text-gray-500">
    <span>100 cm</span>
    <span>200 cm</span>
  </div>
</div>

                {/* Weight Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="weight" className="text-base font-medium">
                      Berat Badan
                    </Label>
                    <span className="text-2xl font-bold text-green-600">
                      {formData.weight} kg
                    </span>
                  </div>
                  <Slider
                    id="weight"
                    min={30}
                    max={150}
                    step={1}
                    value={[formData.weight]}
                    onValueChange={(value) =>
                      setFormData({ ...formData, weight: value[0] })
                    }
                    className="py-2"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>30 kg</span>
                    <span>150 kg</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Activity Level Card */}
            <Card className="shadow-lg border-0 bg-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">Aktivitas Harian</CardTitle>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowActivityInfo(!showActivityInfo)}
                    className="text-green-600 hover:text-green-700"
                  >
                    <Info className="w-4 h-4 mr-1" />
                    Info Klasifikasi
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Label className="text-base font-medium">
                  Seberapa aktif Anda sehari-hari?
                </Label>
                <Select
                  value={formData.activityLevel}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      activityLevel: value as "light" | "moderate" | "heavy",
                    })
                  }
                >
                  <SelectTrigger className="h-14 text-base">
                    <SelectValue placeholder="Pilih tingkat aktivitas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light" className="py-3">
                      <div>
                        <div className="font-medium">Ringan</div>
                        <div className="text-sm text-gray-500">
                          Aktivitas sehari-hari ringan
                        </div>
                      </div>
                    </SelectItem>
                    <SelectItem value="moderate" className="py-3">
                      <div>
                        <div className="font-medium">Sedang</div>
                        <div className="text-sm text-gray-500">
                          Olahraga 3-5 hari/minggu
                        </div>
                      </div>
                    </SelectItem>
                    <SelectItem value="heavy" className="py-3">
                      <div>
                        <div className="font-medium">Berat</div>
                        <div className="text-sm text-gray-500">
                          Olahraga intensif atau pekerjaan fisik
                        </div>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>

                {/* Activity Info Card */}
                {showActivityInfo && (
                  <Card className="bg-green-50 border-2 border-green-200 mt-4">
                    <CardHeader>
                      <CardTitle className="text-lg text-green-900">
                        Klasifikasi Aktivitas Harian (Faktor Aktivitas)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Light Activity */}
                      <div>
                        <h4 className="font-semibold text-green-800 mb-2">
                          Aktivitas Ringan (10-20%):
                        </h4>
                        <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">•</span>
                            <span>Menyetir mobil (10%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">•</span>
                            <span>Mengajar (20%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">•</span>
                            <span>Berjalan (20%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">•</span>
                            <span>Kerja kantoran (20%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">•</span>
                            <span>Memancing (20%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">•</span>
                            <span>Membaca (20%)</span>
                          </li>
                        </ul>
                      </div>

                      {/* Moderate Activity */}
                      <div>
                        <h4 className="font-semibold text-orange-800 mb-2">
                          Aktivitas Sedang (20-30%):
                        </h4>
                        <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <span className="text-orange-600 mt-0.5">•</span>
                            <span>Kerja rumah tangga (20%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-600 mt-0.5">•</span>
                            <span>Bersepeda (30%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-600 mt-0.5">•</span>
                            <span>Bowling (20%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-600 mt-0.5">•</span>
                            <span>Berjalan cepat (30%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-600 mt-0.5">•</span>
                            <span>Berkebun (30%)</span>
                          </li>
                        </ul>
                      </div>

                      {/* Heavy Activity */}
                      <div>
                        <h4 className="font-semibold text-red-800 mb-2">
                          Aktivitas Berat (40-50%):
                        </h4>
                        <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <span className="text-red-600 mt-0.5">•</span>
                            <span>Aerobik (40%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-red-600 mt-0.5">•</span>
                            <span>Bersepeda mendaki (40%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-red-600 mt-0.5">•</span>
                            <span>Panjat tebing (50%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-red-600 mt-0.5">•</span>
                            <span>Dansa (40%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-red-600 mt-0.5">•</span>
                            <span>Jogging (40%)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-red-600 mt-0.5">•</span>
                            <span>Atlet (50%)</span>
                          </li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>

            {/* Goal Card */}
            <Card className="shadow-lg border-0 bg-white">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Target className="w-6 h-6 text-green-600" />
                  Tujuan Anda
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Label className="text-base font-medium">
                  Apa tujuan kesehatan Anda?
                </Label>
                <RadioGroup
                  value={formData.goal}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      goal: value as "maintain" | "loss" | "gain",
                    })
                  }
                >
                  <div className="grid gap-3">
                    <label
                      htmlFor="maintain"
                      className={`flex items-center space-x-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        formData.goal === "maintain"
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                    >
                      <RadioGroupItem value="maintain" id="maintain" />
                      <div>
                        <div className="font-medium">Menjaga Berat Badan</div>
                        <div className="text-sm text-gray-500">
                          Pertahankan berat badan saat ini
                        </div>
                      </div>
                    </label>
                    <label
                      htmlFor="loss"
                      className={`flex items-center space-x-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        formData.goal === "loss"
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                    >
                      <RadioGroupItem value="loss" id="loss" />
                      <div>
                        <div className="font-medium">Menurunkan Berat Badan</div>
                        <div className="text-sm text-gray-500">
                          Turunkan berat badan secara sehat
                        </div>
                      </div>
                    </label>
                    <label
                      htmlFor="gain"
                      className={`flex items-center space-x-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        formData.goal === "gain"
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                    >
                      <RadioGroupItem value="gain" id="gain" />
                      <div>
                        <div className="font-medium">Menambah Berat Badan</div>
                        <div className="text-sm text-gray-500">
                          Naikkan berat badan dengan massa otot sehat
                        </div>
                      </div>
                    </label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => navigate("/")}
                className="flex-1 h-14 text-base"
              >
                Kembali
              </Button>
              <Button
                type="submit"
                size="lg"
                className="flex-1 h-14 text-base bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              >
                Hitung Kebutuhan Gizi
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
