// Calculates daily calories and macros (Mifflin-St Jeor formula)
function calculateDiet(weight, height, age, gender, goal, days) {
  const bmr = gender === "male"
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;

  const activityByDays = { 4: 1.5, 5: 1.6, 6: 1.7 };
  let calories = bmr * (activityByDays[days] || 1.5);

  if (goal === "lose") calories -= 450;
  if (goal === "gain") calories += 300;

  // Safety floor so the plan is never too low
  const minCalories = gender === "male" ? 1500 : 1200;
  calories = Math.max(calories, minCalories);
  calories = Math.round(calories / 10) * 10;

  const proteinPerKg = goal === "maintain" ? 1.6 : 1.8;
  let protein = Math.round(weight * proteinPerKg);
  protein = Math.min(protein, Math.round(calories * 0.35 / 4));

  const fat = Math.round(calories * 0.25 / 9);
  const carbs = Math.max(Math.round((calories - protein * 4 - fat * 9) / 4), 0);

  return { calories: calories, protein: protein, fat: fat, carbs: carbs };
}

const mealIdeas = {
  veg: {
    breakfast: [
      "Oats cooked in milk with banana and a handful of nuts",
      "Vegetable omelette alternative: besan chilla with paneer filling and curd",
      "Whole wheat toast with peanut butter and a glass of milk"
    ],
    lunch: [
      "Rice or 2-3 rotis, dal, mixed vegetables and a bowl of curd",
      "Rajma or chole with rice and a cucumber-tomato salad",
      "Paneer bhurji with 2 rotis and sauteed vegetables"
    ],
    snack: [
      "Roasted chana or a fruit with a handful of almonds",
      "Greek yogurt or curd with seeds",
      "Sprouts salad with lemon"
    ],
    dinner: [
      "2 rotis, dal and a big vegetable sabzi",
      "Soya chunks curry with a small bowl of rice and salad",
      "Paneer or tofu stir fry with vegetables and 1-2 rotis"
    ]
  },
  nonveg: {
    breakfast: [
      "3 eggs (boiled or omelette) with 2 slices of whole wheat toast and a fruit",
      "Oats with milk, banana and 2 boiled eggs",
      "Egg bhurji with 2 rotis and a glass of milk"
    ],
    lunch: [
      "Rice or 2-3 rotis, chicken curry (light oil), dal and salad",
      "Grilled chicken or fish with rice and sauteed vegetables",
      "Egg curry with 2 rotis, vegetables and curd"
    ],
    snack: [
      "2 boiled eggs or a fruit with a handful of nuts",
      "Greek yogurt or curd with seeds",
      "Roasted chana or a protein-rich sandwich"
    ],
    dinner: [
      "Grilled or curry chicken, 1-2 rotis and a large salad",
      "Fish curry with a small bowl of rice and vegetables",
      "Egg or chicken stir fry with vegetables and 1-2 rotis"
    ]
  }
};

// Splits the daily calories across meals and attaches meal ideas
function getMealPlan(dietType, calories) {
  const ideas = mealIdeas[dietType];
  return [
    { name: "Breakfast", kcal: Math.round(calories * 0.25), options: ideas.breakfast },
    { name: "Lunch", kcal: Math.round(calories * 0.30), options: ideas.lunch },
    { name: "Evening Snack", kcal: Math.round(calories * 0.15), options: ideas.snack },
    { name: "Dinner", kcal: Math.round(calories * 0.30), options: ideas.dinner }
  ];
}
