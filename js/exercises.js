const muscleGroups = [
  {
    id: "chest",
    name: "Chest",
    subtitle: "Presses & push-ups",
    image: "images/muscle-chest.jpg"
  },
  {
    id: "back",
    name: "Back",
    subtitle: "Rows & pulldowns",
    image: "images/muscle-back.jpg"
  },
  {
    id: "shoulders",
    name: "Shoulders",
    subtitle: "Overhead & lateral raises",
    image: "images/muscle-arms.jpg"
  },
  {
    id: "arms",
    name: "Arms",
    subtitle: "Biceps & triceps",
    image: "images/muscle-arms.jpg"
  },
  {
    id: "legs",
    name: "Legs & Glutes",
    subtitle: "Squats, lunges & calves",
    image: "images/muscle-legs.jpg"
  },
  {
    id: "core",
    name: "Core & Abs",
    subtitle: "Planks & crunches",
    image: "images/muscle-core.jpg"
  }
];

const exercises = {
  pushUp: {
    name: "Push-Up",
    muscle: "Chest, shoulders, triceps",
    muscleGroup: "chest",
    image: "images/muscle-chest.jpg",
    sets: "3 x 10-15",
    video: "https://youtube.com/shorts/4Bc1tPaYkOo",
    steps: [
      "Place your hands slightly wider than shoulder width, body in a straight line from head to heels.",
      "Lower your chest toward the floor, elbows at about 45 degrees from your body.",
      "Stop just above the floor, then push back up until your arms are straight.",
      "Keep your core tight and don't let your hips sag."
    ]
  },
  dumbbellBench: {
    name: "Dumbbell Bench Press",
    muscle: "Chest, triceps",
    muscleGroup: "chest",
    image: "images/muscle-chest.jpg",
    sets: "3 x 8-12",
    video: "https://youtube.com/shorts/mTaiQemkEpU",
    steps: [
      "Lie on a bench with a dumbbell in each hand at chest level, feet flat on the floor.",
      "Press the weights up until your arms are straight above your chest.",
      "Lower slowly until your elbows are just below bench level.",
      "Keep your shoulder blades pulled back and down throughout."
    ]
  },
  inclinePress: {
    name: "Incline Dumbbell Press",
    muscle: "Upper chest, shoulders",
    muscleGroup: "chest",
    image: "images/muscle-chest.jpg",
    sets: "3 x 8-12",
    video: "https://youtube.com/shorts/6pMMIZYcIBs",
    steps: [
      "Set a bench to a 30-45 degree incline and sit with a dumbbell in each hand.",
      "Press the weights up and slightly together over your upper chest.",
      "Lower under control to the sides of your chest.",
      "Don't arch your lower back off the bench."
    ]
  },
  dumbbellRow: {
    name: "One-Arm Dumbbell Row",
    muscle: "Back, biceps",
    muscleGroup: "back",
    image: "images/muscle-back.jpg",
    sets: "3 x 10-12 each arm",
    video: "https://youtube.com/shorts/vu_YDt9nGv4",
    steps: [
      "Place one knee and the same-side hand on a bench, back flat.",
      "Hold a dumbbell in the other hand with your arm hanging straight down.",
      "Pull the weight toward your hip, squeezing your shoulder blade back.",
      "Lower slowly and repeat, then switch sides."
    ]
  },
  latPulldown: {
    name: "Lat Pulldown",
    muscle: "Back, biceps",
    muscleGroup: "back",
    image: "images/muscle-back.jpg",
    sets: "3 x 10-12",
    video: "https://youtube.com/shorts/RFgiCDJs8Nk",
    steps: [
      "Sit at the machine and grip the bar slightly wider than shoulder width.",
      "Lean back a little and pull the bar down to your upper chest.",
      "Squeeze your shoulder blades together at the bottom.",
      "Let the bar rise slowly until your arms are straight."
    ]
  },
  overheadPress: {
    name: "Dumbbell Shoulder Press",
    muscle: "Shoulders, triceps",
    muscleGroup: "shoulders",
    image: "images/muscle-arms.jpg",
    sets: "3 x 8-12",
    video: "https://youtube.com/shorts/k6tzKisR3NY",
    steps: [
      "Sit or stand with a dumbbell in each hand at shoulder height, palms forward.",
      "Press the weights overhead until your arms are straight.",
      "Lower slowly back to shoulder height.",
      "Keep your core tight and avoid leaning back."
    ]
  },
  lateralRaise: {
    name: "Lateral Raise",
    muscle: "Side shoulders",
    muscleGroup: "shoulders",
    image: "images/muscle-arms.jpg",
    sets: "3 x 12-15",
    video: "https://youtube.com/shorts/Kl3LEzQ5Zqs",
    steps: [
      "Stand with a light dumbbell in each hand at your sides.",
      "Raise your arms out to the sides until they reach shoulder height.",
      "Pause briefly, then lower slowly.",
      "Keep a slight bend in your elbows and don't swing your body."
    ]
  },
  squat: {
    name: "Bodyweight or Goblet Squat",
    muscle: "Quads, glutes",
    muscleGroup: "legs",
    image: "images/muscle-legs.jpg",
    sets: "3 x 10-15",
    video: "https://youtube.com/shorts/lQLy8unq9L8",
    steps: [
      "Stand with feet shoulder width apart, toes slightly out.",
      "Push your hips back and bend your knees as if sitting in a chair.",
      "Go down until your thighs are about parallel to the floor, chest up.",
      "Push through your heels to stand back up."
    ]
  },
  lunge: {
    name: "Walking Lunge",
    muscle: "Quads, glutes, hamstrings",
    muscleGroup: "legs",
    image: "images/muscle-legs.jpg",
    sets: "3 x 10 each leg",
    video: "https://youtube.com/shorts/mJilHWIBWO8",
    steps: [
      "Stand tall and step forward with one leg.",
      "Lower your back knee toward the floor until both knees are bent about 90 degrees.",
      "Push through your front heel and step the back leg forward.",
      "Keep your torso upright and your front knee over your ankle."
    ]
  },
  romanianDeadlift: {
    name: "Romanian Deadlift",
    muscle: "Hamstrings, glutes, lower back",
    muscleGroup: "legs",
    image: "images/muscle-legs.jpg",
    sets: "3 x 8-12",
    video: "https://youtube.com/shorts/hu3jRvTc_po",
    steps: [
      "Stand holding dumbbells in front of your thighs, feet hip width apart.",
      "Push your hips back with knees slightly bent, sliding the weights down your legs.",
      "Lower until you feel a stretch in your hamstrings, keeping your back flat.",
      "Drive your hips forward to stand up."
    ]
  },
  calfRaise: {
    name: "Standing Calf Raise",
    muscle: "Calves",
    muscleGroup: "legs",
    image: "images/muscle-legs.jpg",
    sets: "3 x 15-20",
    video: "https://youtube.com/shorts/wdOkFomQNp8",
    steps: [
      "Stand with the balls of your feet on the edge of a step, heels hanging off.",
      "Rise up as high as you can on your toes.",
      "Pause at the top, then lower your heels below the step level.",
      "Hold a wall or rail for balance if needed."
    ]
  },
  bicepCurl: {
    name: "Dumbbell Biceps Curl",
    muscle: "Biceps",
    muscleGroup: "arms",
    image: "images/muscle-arms.jpg",
    sets: "3 x 10-12",
    video: "https://youtube.com/shorts/MKWBV29S6c0",
    steps: [
      "Stand with a dumbbell in each hand, arms at your sides, palms forward.",
      "Curl the weights up toward your shoulders, keeping your elbows by your sides.",
      "Squeeze at the top, then lower slowly.",
      "Don't swing your body to lift the weight."
    ]
  },
  benchDip: {
    name: "Bench Dip",
    muscle: "Triceps",
    muscleGroup: "arms",
    image: "images/muscle-arms.jpg",
    sets: "3 x 10-15",
    video: "https://youtube.com/shorts/4ua3MzaU0QU",
    steps: [
      "Sit on the edge of a bench with your hands beside your hips, then slide your hips off the bench.",
      "Bend your elbows to lower your body until your upper arms are about parallel to the floor.",
      "Press back up until your arms are straight.",
      "Keep your back close to the bench and your elbows pointing backward."
    ]
  },
  plank: {
    name: "Plank",
    muscle: "Core",
    muscleGroup: "core",
    image: "images/muscle-core.jpg",
    sets: "3 x 30-60 seconds",
    video: "https://youtube.com/shorts/xe2MXatLTUw",
    steps: [
      "Rest on your forearms and toes, elbows under your shoulders.",
      "Keep your body in one straight line from head to heels.",
      "Tighten your abs and glutes and breathe normally.",
      "Stop when your hips start to sag."
    ]
  },
  crunch: {
    name: "Crunch",
    muscle: "Abs",
    muscleGroup: "core",
    image: "images/muscle-core.jpg",
    sets: "3 x 15-20",
    video: "https://youtube.com/shorts/ZKw4t23ERuw",
    steps: [
      "Lie on your back with knees bent and feet flat, hands beside your head.",
      "Lift your shoulders off the floor by squeezing your abs.",
      "Pause at the top, then lower slowly.",
      "Don't pull on your neck with your hands."
    ]
  }
};
