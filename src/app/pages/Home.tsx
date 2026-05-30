import { useNavigate } from "react-router-dom";

import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Apple,
  Heart,
  TrendingUp,
  Utensils,
  MessageCircle,
} from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      {/* Header */}
      <header className="px-6 py-4 border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
              <Apple className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-green-900">
              Perencana Gizi Pintar
            </span>
          </div>

          <div className="flex gap-3">
            {/* BUTTON NLP */}
            <Button
              onClick={() => navigate("/nlp")}
              variant="outline"
              className="border-orange-500 text-orange-600 hover:bg-orange-50"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              NLP AI
            </Button>

            <Button
              onClick={() => navigate("/input")}
              className="bg-green-600 hover:bg-green-700"
            >
              Mulai Sekarang
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                🌱 Didukung oleh Fuzzy Logic AI + NLP
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Perencana Gizi Pintar
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Hitung kebutuhan gizi dan dapatkan rekomendasi menu sehat
                sesuai kebutuhan Anda
              </p>

              <p className="text-lg text-gray-500">
                Dapatkan perhitungan kebutuhan nutrisi harian Anda berdasarkan
                standar Angka Kecukupan Gizi (AKG) Indonesia dari Kementerian
                Kesehatan.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button
                  size="lg"
                  onClick={() => navigate("/input")}
                  className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-lg px-8 py-6"
                >
                  Mulai Sekarang
                </Button>

                {/* BUTTON NLP BESAR */}
                <Button
                  size="lg"
                  onClick={() => navigate("/nlp")}
                  variant="outline"
                  className="border-orange-500 text-orange-600 hover:bg-orange-50 text-lg px-8 py-6"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Konsultasi NLP AI
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    13-21
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    Rentang Usia
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">
                    100%
                  </div>
                  <div className="text-sm text-gray-600 mt-1">Personal</div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    AKG
                  </div>
                  <div className="text-sm text-gray-600 mt-1">Standar</div>
                </div>
              </div>
            </div>

            {/* Right image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1731321967818-30ab0026712a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZCUyMHZlZ2V0YWJsZXMlMjBmcnVpdHMlMjBiYWxhbmNlZCUyMG1lYWx8ZW58MXx8fHwxNzc0NDA2ODMwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Makanan sehat seimbang"
                  className="w-full h-[500px] object-cover"
                />

                {/* Floating cards */}
                <div className="absolute top-6 right-6 bg-white rounded-2xl shadow-lg p-4 backdrop-blur-sm bg-white/90">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <Heart className="w-6 h-6 text-green-600" />
                    </div>

                    <div>
                      <div className="text-sm text-gray-600">
                        Skor Kesehatan
                      </div>
                      <div className="text-xl font-bold text-gray-900">
                        95/100
                      </div>
                    </div>
                  </div>
                </div>

                {/* FLOATING NLP */}
                <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-lg p-4 backdrop-blur-sm bg-white/90">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-orange-600" />
                    </div>

                    <div>
                      <div className="text-sm text-gray-600">
                        Konsultasi AI
                      </div>
                      <div className="text-lg font-bold text-gray-900">
                        NLP Assistant
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Perencana Gizi Pintar?
            </h2>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sistem kami menggunakan algoritma fuzzy logic dan NLP AI untuk
              memberikan rekomendasi nutrisi yang akurat dan personal
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center mb-4">
                <Utensils className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Rencana Menu Personal
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Dapatkan rekomendasi menu khusus berdasarkan usia, berat badan,
                tinggi badan, tingkat aktivitas, dan tujuan kesehatan Anda.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Sesuai Standar AKG
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Semua perhitungan mengikuti standar Angka Kecukupan Gizi (AKG)
                dari Kementerian Kesehatan Indonesia.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Fuzzy Logic AI
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Algoritma fuzzy logic canggih memastikan penilaian nutrisi yang
                akurat sesuai profil unik Anda.
              </p>
            </div>

            {/* FEATURE NLP */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-4">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                NLP Konsultasi AI
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Tanya jawab otomatis menggunakan Natural Language Processing
                tentang diet, kalori, BMI, menu sehat, dan nutrisi harian.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16 bg-gradient-to-br from-green-600 to-green-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Siap memulai perjalanan hidup sehat Anda?
          </h2>

          <p className="text-xl text-green-100 mb-8">
            Hitung rencana nutrisi personal Anda hanya dalam 2 menit
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate("/input")}
              className="bg-white text-green-700 hover:bg-green-50 text-lg px-10 py-6"
            >
              Mulai Perencanaan
            </Button>

            <Button
              size="lg"
              onClick={() => navigate("/nlp")}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-700 text-lg px-10 py-6"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Coba NLP AI
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 bg-gray-50 border-t">
        <div className="max-w-7xl mx-auto text-center text-gray-600">
          <p>© Kelompok 5 - perencanaan menu makanan bergizi</p>
        </div>
      </footer>
    </div>
  );
}