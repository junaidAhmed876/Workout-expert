const routinePlans = {
  4: [
    { day: "Day 1", title: "Upper Body A", exercises: ["dumbbellBench", "dumbbellRow", "overheadPress", "bicepCurl", "benchDip"] },
    { day: "Day 2", title: "Lower Body A", exercises: ["squat", "romanianDeadlift", "lunge", "calfRaise", "plank"] },
    { day: "Day 3", title: "Upper Body B", exercises: ["inclinePress", "latPulldown", "lateralRaise", "bicepCurl", "benchDip"] },
    { day: "Day 4", title: "Lower Body B", exercises: ["lunge", "romanianDeadlift", "squat", "calfRaise", "crunch"] }
  ],
  5: [
    { day: "Day 1", title: "Push", exercises: ["dumbbellBench", "inclinePress", "overheadPress", "lateralRaise", "benchDip"] },
    { day: "Day 2", title: "Pull", exercises: ["latPulldown", "dumbbellRow", "bicepCurl", "plank"] },
    { day: "Day 3", title: "Legs", exercises: ["squat", "romanianDeadlift", "lunge", "calfRaise"] },
    { day: "Day 4", title: "Upper Body", exercises: ["pushUp", "dumbbellRow", "overheadPress", "bicepCurl", "benchDip"] },
    { day: "Day 5", title: "Lower Body and Core", exercises: ["lunge", "squat", "calfRaise", "plank", "crunch"] }
  ],
  6: [
    { day: "Day 1", title: "Push A", exercises: ["dumbbellBench", "inclinePress", "overheadPress", "lateralRaise", "benchDip"] },
    { day: "Day 2", title: "Pull A", exercises: ["latPulldown", "dumbbellRow", "bicepCurl", "plank"] },
    { day: "Day 3", title: "Legs A", exercises: ["squat", "romanianDeadlift", "lunge", "calfRaise"] },
    { day: "Day 4", title: "Push B", exercises: ["pushUp", "overheadPress", "inclinePress", "lateralRaise", "benchDip"] },
    { day: "Day 5", title: "Pull B", exercises: ["dumbbellRow", "latPulldown", "bicepCurl", "crunch"] },
    { day: "Day 6", title: "Legs B", exercises: ["lunge", "romanianDeadlift", "squat", "calfRaise", "plank"] }
  ]
};

function getRoutine(days) {
  return routinePlans[days] || [];
}

function getBmiNote(bmi) {
  if (bmi < 18.5) {
    return "Your BMI is on the lower side. Focus on strength exercises and eat enough to support muscle growth.";
  } else if (bmi < 25) {
    return "Your BMI is in the typical range. This plan balances strength and general fitness.";
  } else {
    return "Your BMI is on the higher side. Add 20-30 minutes of walking or light cardio after your workouts.";
  }
}