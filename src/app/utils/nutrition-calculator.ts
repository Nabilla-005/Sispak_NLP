
export interface UserData {
  age: number;
  gender: "male" | "female";
  weight: number; // kg
  height: number; // cm
  activityLevel: "light" | "moderate" | "heavy";
  goal?: "maintain" | "loss" | "gain";
}

export interface NutritionResults {
  bbi: number;
  kb: number;
  tkh: number;
  activityFactor: number;

  calories: number;

  carbs: number;
  protein: number;
  fat: number;

  carbsPercentage: number;
  proteinPercentage: number;
  fatPercentage: number;

  bmi: number;
  bmiCategory: string;

  nutritionCategory: string;

  mealPlan: MealPlan;

  idealWeightMin: number;
  idealWeightMax: number;

  recommendation: string;

  targetWeight: number;
  weightDifference: number;
  weightAction: "gain" | "loss" | "maintain";
  estimatedWeeks: number;
}

export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal;
}

export interface Meal {
  name: string;
  calories: number;
  items: string[];
}

// ==============================
// FUZZY MEMBERSHIP
// ==============================

function fuzzifyAge(age: number) {
  let young = 0;
  let adult = 0;

  if (age <= 20) {
    young = 1;
  } else if (age > 20 && age <= 30) {
    young = (30 - age) / 10;
    adult = (age - 20) / 10;
  } else {
    adult = 1;
  }

  return { young, adult };
}

function fuzzifyBMI(bmi: number) {
  let low = 0;
  let normal = 0;
  let high = 0;

  if (bmi < 18.5) {
    low = 1;
  } else if (bmi >= 18.5 && bmi < 22) {
    low = (22 - bmi) / 3.5;
    normal = (bmi - 18.5) / 3.5;
  } else if (bmi >= 22 && bmi <= 25) {
    normal = 1;
  } else if (bmi > 25 && bmi <= 30) {
    normal = (30 - bmi) / 5;
    high = (bmi - 25) / 5;
  } else {
    high = 1;
  }

  return { low, normal, high };
}

function fuzzifyActivity(activity: string) {
  if (activity === "light") {
    return { light: 1, moderate: 0, heavy: 0 };
  }

  if (activity === "moderate") {
    return { light: 0, moderate: 1, heavy: 0 };
  }

  return { light: 0, moderate: 0, heavy: 1 };
}

// ==============================
// BMI
// ==============================

function calculateBMI(weight: number, height: number): number {
  return weight / Math.pow(height / 100, 2);
}

function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return "Kurus";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Gemuk";
  return "Obesitas";
}

// ==============================
// BBI
// ==============================

function calculateBBI(height: number, gender: string): number {
  const threshold = gender === "male" ? 160 : 150;

  if (height < threshold) {
    return height - 100;
  }

  return (height - 100) * 0.9;
}

// ==============================
// BMR / KB
// ==============================

function calculateKB(
  weight: number,
  height: number,
  age: number,
  gender: string
): number {
  if (gender === "male") {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }

  return 10 * weight + 6.25 * height - 5 * age - 161;
}

// ==============================
// ACTIVITY FACTOR
// ==============================

function getActivityMultiplier(activity: string): number {
  const map = {
    light: 1.375,
    moderate: 1.55,
    heavy: 1.725,
  };

  return map[activity as keyof typeof map] || 1.375;
}

// ==============================
// FUZZY NUTRITION CATEGORY
// ==============================

function determineNutritionCategory(
  age: number,
  bmi: number,
  activityLevel: string
): string {

  const ageFuzzy = fuzzifyAge(age);
  const bmiFuzzy = fuzzifyBMI(bmi);
  const activityFuzzy = fuzzifyActivity(activityLevel);

  let low = 0;
  let medium = 0;
  let high = 0;

  // =========================
  // RULE HIGH
  // =========================

  // Kurus → kebutuhan tinggi
  high = Math.max(
    high,
    bmiFuzzy.low
  );

  // Kurus + aktivitas berat
  high = Math.max(
    high,
    Math.min(
      bmiFuzzy.low,
      activityFuzzy.heavy
    )
  );

  // Muda + aktivitas berat
  high = Math.max(
    high,
    Math.min(
      ageFuzzy.young,
      activityFuzzy.heavy
    )
  );

  // =========================
  // RULE MEDIUM
  // =========================

  // BMI normal
  medium = Math.max(
    medium,
    bmiFuzzy.normal
  );

  // Dewasa + normal + sedang
  medium = Math.max(
    medium,
    Math.min(
      ageFuzzy.adult,
      bmiFuzzy.normal,
      activityFuzzy.moderate
    )
  );

  // =========================
  // RULE LOW
  // =========================

  // Obesitas + ringan
  low = Math.max(
    low,
    Math.min(
      bmiFuzzy.high,
      activityFuzzy.light
    )
  );

  // Obesitas
  low = Math.max(
    low,
    bmiFuzzy.high
  );

  // =========================
  // DEFUZZIFICATION
  // =========================

  const max = Math.max(
    low,
    medium,
    high
  );

  if (max === high) {
    return "Tinggi";
  }

  if (max === medium) {
    return "Normal";
  }

  return "Rendah";
}

// ==============================
// MEAL PLAN
// ==============================

function generateMealPlan(
  totalCalories: number
): MealPlan {
  const breakfastCal = Math.round(totalCalories * 0.25);
  const lunchCal = Math.round(totalCalories * 0.35);
  const dinnerCal = Math.round(totalCalories * 0.30);
  const snacksCal = Math.round(totalCalories * 0.10);

  return {
    breakfast: {
      name: "Sarapan",
      calories: breakfastCal,
      items: [
        "Oatmeal + susu",
        "Telur rebus",
        "Buah segar",
      ],
    },

    lunch: {
      name: "Makan Siang",
      calories: lunchCal,
      items: [
        "Nasi",
        "Ayam / ikan",
        "Sayuran hijau",
      ],
    },

    dinner: {
      name: "Makan Malam",
      calories: dinnerCal,
      items: [
        "Nasi merah",
        "Protein rendah lemak",
        "Sup sayur",
      ],
    },

    snacks: {
      name: "Snack",
      calories: snacksCal,
      items: [
        "Kacang",
        "Buah",
        "Yogurt",
      ],
    },
  };
}

// ==============================
// MAIN FUNCTION
// ==============================

export function calculateNutrition(
  data: UserData
): NutritionResults {

  // ==========================
  // BMI
  // ==========================

  const bmi = calculateBMI(
    data.weight,
    data.height
  );

  const bmiCategory = getBMICategory(bmi);

  // ==========================
  // BBI
  // ==========================

  const bbi = calculateBBI(
    data.height,
    data.gender
  );

  // ==========================
  // BMR / KB
  // ==========================

  const kb = calculateKB(
    data.weight,
    data.height,
    data.age,
    data.gender
  );

  // ==========================
  // ACTIVITY
  // ==========================

  const activityMultiplier =
    getActivityMultiplier(
      data.activityLevel
    );

  // ==========================
  // TDEE / TKH
  // ==========================

  const tkh = kb * activityMultiplier;

  // ==========================
  // IDEAL WEIGHT
  // ==========================

  const h = data.height / 100;

  const idealWeightMin = Math.round(
    18.5 * h * h
  );

  const idealWeightMax = Math.round(
    24.9 * h * h
  );

  const targetWeight = Math.round(
    (idealWeightMin + idealWeightMax) / 2
  );

  // ==========================
  // SELISIH
  // ==========================

  const weightDifference =
    Math.round(data.weight - targetWeight);

  // ==========================
  // ACTION
  // ==========================

  let weightAction:
    | "gain"
    | "loss"
    | "maintain";

  if (bmi < 18.5) {
    weightAction = "gain";
  } else if (bmi > 24.9) {
    weightAction = "loss";
  } else {
    weightAction = "maintain";
  }

  // ==========================
  // ESTIMASI
  // ==========================

  const estimatedWeeks =
    Math.abs(weightDifference) > 0
      ? Math.ceil(
          Math.abs(weightDifference) / 0.5
        )
      : 0;

  // ==========================
  // FUZZY CATEGORY
  // ==========================

  const nutritionCategory =
    determineNutritionCategory(
      data.age,
      bmi,
      data.activityLevel
    );

  // ==========================
  // TARGET CALORIES
  // ==========================

  let targetCalories = tkh;

  // KURUS
  if (bmi < 18.5) {
    targetCalories = tkh + 400;

    if (data.activityLevel === "heavy") {
      targetCalories += 200;
    }
  }

  // NORMAL
  else if (bmi >= 18.5 && bmi < 25) {
    targetCalories = tkh;
  }

  // GEMUK
  else if (bmi >= 25 && bmi < 30) {
    targetCalories = tkh - 300;
  }

  // OBESITAS
  else {
    targetCalories = tkh - 500;
  }

  // ==========================
  // MAKRO
  // ==========================

  let carbsPercentage = 50;
  let proteinPercentage = 20;
  let fatPercentage = 30;

  // KURUS
  if (bmi < 18.5) {
    carbsPercentage = 55;
    proteinPercentage = 20;
    fatPercentage = 25;
  }

  // NORMAL
  else if (bmi < 25) {
    carbsPercentage = 50;
    proteinPercentage = 20;
    fatPercentage = 30;
  }

  // GEMUK
  else if (bmi < 30) {
    carbsPercentage = 40;
    proteinPercentage = 30;
    fatPercentage = 30;
  }

  // OBESITAS
  else {
    carbsPercentage = 30;
    proteinPercentage = 35;
    fatPercentage = 35;
  }

  // ==========================
  // FUZZY ADJUSTMENT
  // ==========================

  if (nutritionCategory === "Tinggi") {
    proteinPercentage += 5;
    carbsPercentage -= 5;
  }

  if (nutritionCategory === "Rendah") {
    carbsPercentage -= 5;
    fatPercentage += 5;
  }

  // ==========================
  // PROTEIN LIMIT
  // ==========================

  let proteinGrams = Math.round(
    (targetCalories * proteinPercentage) /
      100 /
      4
  );

  const maxProtein =
    Math.round(targetWeight * 2.2);

  if (proteinGrams > maxProtein) {
    proteinGrams = maxProtein;
  }

  // ==========================
  // RECALCULATE
  // ==========================

  const proteinCalories =
    proteinGrams * 4;

  const remainingCalories =
    targetCalories - proteinCalories;

  const carbsCalories =
    remainingCalories *
    (
      carbsPercentage /
      (carbsPercentage + fatPercentage)
    );

  const fatCalories =
    remainingCalories *
    (
      fatPercentage /
      (carbsPercentage + fatPercentage)
    );

  const carbsGrams =
    Math.round(carbsCalories / 4);

  const fatGrams =
    Math.round(fatCalories / 9);

  // ==========================
  // RECOMMENDATION
  // ==========================

  let recommendation = "";

  if (bmi < 18.5) {
    recommendation =
      `Berat badan kurang. ` +
      `Target ideal ${idealWeightMin}-${idealWeightMax} kg. ` +
      `Disarankan menaikkan berat badan secara bertahap.`;
  }

  else if (bmi > 24.9) {
    recommendation =
      `Berat badan berlebih. ` +
      `Target ideal ${idealWeightMin}-${idealWeightMax} kg. ` +
      `Disarankan menurunkan berat badan secara bertahap.`;
  }

  else {
    recommendation =
      `Berat badan ideal. ` +
      `Pertahankan pola makan sehat dan aktivitas fisik.`;
  }

  // ==========================
  // MEAL PLAN
  // ==========================

  const mealPlan =
    generateMealPlan(targetCalories);

  // ==========================
  // RETURN
  // ==========================

  return {
    bbi: Math.round(bbi * 10) / 10,

    kb: Math.round(kb),

    tkh: Math.round(tkh),

    activityFactor:
      Math.round(
        (activityMultiplier - 1) * 100
      ),

    calories:
      Math.round(targetCalories),

    carbs: carbsGrams,

    protein: proteinGrams,

    fat: fatGrams,

    carbsPercentage,

    proteinPercentage,

    fatPercentage,

    bmi:
      Math.round(bmi * 10) / 10,

    bmiCategory,

    nutritionCategory,

    mealPlan,

    idealWeightMin,

    idealWeightMax,

    recommendation,

    targetWeight,

    weightDifference,

    weightAction,

    estimatedWeeks,
  };
}

// ==============================
// STORAGE
// ==============================

export function saveUserData(
  data: UserData
): void {
  localStorage.setItem(
    "userData",
    JSON.stringify(data)
  );
}

export function getUserData():
  | UserData
  | null {

  const data =
    localStorage.getItem("userData");

  return data
    ? JSON.parse(data)
    : null;
}

export function saveNutritionResults(
  results: NutritionResults
): void {

  localStorage.setItem(
    "nutritionResults",
    JSON.stringify(results)
  );
}

export function getNutritionResults():
  | NutritionResults
  | null {

  const results =
    localStorage.getItem(
      "nutritionResults"
    );

  return results
    ? JSON.parse(results)
    : null;
}