function getYouTubeId(url) {
  if (!url) return "";
  const match = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : "";
}

const form = document.getElementById("workout-form");
const result = document.getElementById("result");
const toggleFormBtn = document.getElementById("toggle-form-btn");

const state = {
  bmi: 0,
  plan: [],
  diet: null,
  meals: [],
  activeTab: "workout",
  selectedDayIndex: null,
  selectedMuscleId: null,
  selectedExerciseId: null,
  completedExercises: new Set()
};

toggleFormBtn.addEventListener("click", function () {
  const isHidden = form.classList.toggle("hidden");
  toggleFormBtn.textContent = isHidden ? "Edit Details" : "Hide Form";
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const height = Number(document.getElementById("height").value);
  const weight = Number(document.getElementById("weight").value);
  const age = Number(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const goal = document.getElementById("goal").value;
  const dietType = document.getElementById("diet").value;
  const days = Number(document.getElementById("days").value);

  state.bmi = weight / ((height / 100) ** 2);
  state.plan = getRoutine(days);
  state.diet = calculateDiet(weight, height, age, gender, goal, days);
  state.meals = getMealPlan(dietType, state.diet.calories);
  state.activeTab = "workout";
  state.selectedDayIndex = null;
  state.selectedMuscleId = null;
  state.selectedExerciseId = null;
  state.completedExercises = new Set();

  form.classList.add("hidden");
  toggleFormBtn.classList.remove("hidden");
  toggleFormBtn.textContent = "Edit Details";

  result.classList.remove("hidden");
  renderApp();
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});

function getExercisesForMuscle(muscleId) {
  return Object.keys(exercises).filter(function (id) {
    return exercises[id].muscleGroup === muscleId;
  });
}

function renderApp() {
  const html = `
    <section class="card section-reveal">
      <div class="summary-strip">
        <div class="bmi-pill-group">
          <div class="bmi-value">
            <strong>${state.bmi.toFixed(1)}</strong>
            <span>BMI</span>
          </div>
          <p class="bmi-note">${getBmiNote(state.bmi)}</p>
        </div>

        <div class="view-tabs" role="tablist">
          <button type="button" class="tab-btn ${state.activeTab === "workout" ? "active" : ""}" data-tab="workout">
            Workout Flow
          </button>
          <button type="button" class="tab-btn ${state.activeTab === "diet" ? "active" : ""}" data-tab="diet">
            Diet &amp; Macros (${state.diet.calories} kcal)
          </button>
        </div>
      </div>

      ${state.activeTab === "workout" ? renderWorkoutFlow() : renderDietView()}
    </section>
  `;

  result.innerHTML = html;
  attachResultListeners();
}

function renderWorkoutFlow() {
  const activeExerciseIds = state.selectedMuscleId
    ? getExercisesForMuscle(state.selectedMuscleId)
    : state.selectedDayIndex !== null
      ? state.plan[state.selectedDayIndex].exercises
      : [];

  const activeSourceLabel = state.selectedMuscleId
    ? muscleGroups.find(function (m) { return m.id === state.selectedMuscleId; }).name + " Exercises"
    : state.selectedDayIndex !== null
      ? state.plan[state.selectedDayIndex].day + " — " + state.plan[state.selectedDayIndex].title
      : "";

  const showExerciseSection = state.selectedDayIndex !== null || state.selectedMuscleId !== null;
  const showWorkoutSection = state.selectedExerciseId !== null;
  const showMuscleExplorer = showWorkoutSection || state.selectedMuscleId !== null;

  return `
    <div class="result-stack">
      <!-- SECTION 1: ALL DAYS APPEAR FIRST -->
      <div class="flow-section section-reveal" id="section-days">
        <div class="section-header">
          <div>
            <span class="step-pill">SECTION 01 &middot; CHOOSE A DAY</span>
            <h2>Your Weekly Training Days</h2>
            <p class="section-sub">Select a workout day below to reveal its exercises.</p>
          </div>
        </div>

        <div class="days-grid">
          ${state.plan.map(function (day, index) {
            const isActive = state.selectedDayIndex === index && !state.selectedMuscleId;
            return `
              <button type="button" class="day-card ${isActive ? "active" : ""}" data-day-index="${index}">
                <div class="day-card-top">
                  <span class="day-badge">${day.day}</span>
                  <span class="day-count">${day.exercises.length} exercises</span>
                </div>
                <h3 class="day-title">${day.title}</h3>
                <span class="day-action">${isActive ? "Selected" : "View exercises &rarr;"}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- SECTION 2: CHOOSE WHICH EXERCISE -->
      ${showExerciseSection ? `
        <div class="flow-section section-reveal" id="section-exercises">
          <div class="section-header">
            <div>
              <span class="step-pill">SECTION 02 &middot; CHOOSE AN EXERCISE</span>
              <h2>${activeSourceLabel}</h2>
              <p class="section-sub">Pick an exercise to load its form guide, steps, and video.</p>
            </div>
          </div>

          <div class="exercise-grid">
            ${activeExerciseIds.map(function (id) {
              const ex = exercises[id];
              const isSelected = state.selectedExerciseId === id;
              const isDone = state.completedExercises.has(id);
              return `
                <button type="button" class="exercise-option ${isSelected ? "active" : ""} ${isDone ? "done" : ""}" data-exercise-id="${id}">
                  <img src="${ex.image}" alt="${ex.name}" class="exercise-thumb">
                  <div class="exercise-meta">
                    <h3>${isDone ? "✓ " : ""}${ex.name}</h3>
                    <p>${ex.muscle}</p>
                    <span class="sets-pill">${ex.sets}</span>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      ` : ""}

      <!-- SECTION 3: ONLY THEN THE WORKOUT APPEARS -->
      ${showWorkoutSection ? renderWorkoutDetail(state.selectedExerciseId) : ""}

      <!-- SECTION 4: SELECT ANOTHER MUSCLE GROUP -->
      ${showMuscleExplorer ? `
        <div class="flow-section section-reveal" id="section-muscles">
          <div class="section-header">
            <div>
              <span class="step-pill">SECTION 04 &middot; TARGET ANOTHER MUSCLE</span>
              <h2>Explore by Muscle Group</h2>
              <p class="section-sub">Select any muscle group to load exercises for that body part.</p>
            </div>
          </div>

          <div class="muscle-grid">
            ${muscleGroups.map(function (group) {
              const count = getExercisesForMuscle(group.id).length;
              const isActive = state.selectedMuscleId === group.id;
              return `
                <button type="button" class="muscle-card ${isActive ? "active" : ""}" data-muscle-id="${group.id}">
                  <img src="${group.image}" alt="${group.name}">
                  <div class="muscle-card-overlay">
                    <strong>${group.name}</strong>
                    <span>${count} exercises &middot; ${group.subtitle}</span>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      ` : ""}
    </div>
  `;
}

function renderWorkoutDetail(exerciseId) {
  const ex = exercises[exerciseId];
  if (!ex) return "";

  const videoId = getYouTubeId(ex.video);
  const searchUrl = "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(ex.name + " proper form tutorial");
  const isDone = state.completedExercises.has(exerciseId);

  return `
    <div class="flow-section section-reveal" id="section-workout-detail">
      <div class="section-header">
        <div>
          <span class="step-pill">SECTION 03 &middot; WORKOUT GUIDE</span>
          <h2>${ex.name}</h2>
          <p class="section-sub">Targets: ${ex.muscle} &middot; Recommended: ${ex.sets}</p>
        </div>
      </div>

      <div class="workout-detail">
        <div>
          <div class="workout-visual">
            <img src="${ex.image}" alt="${ex.name}" class="workout-hero-img">
            <div class="workout-visual-overlay">
              <h3>${ex.name}</h3>
              <p>${ex.sets} &middot; ${ex.muscle}</p>
            </div>
          </div>

          <div class="workout-actions">
            <button type="button" class="btn-secondary btn-done ${isDone ? "is-done" : ""}" id="mark-done-btn" data-exercise-id="${exerciseId}">
              ${isDone ? "✓ Completed" : "Mark as Done"}
            </button>
            <a class="btn-secondary" href="${searchUrl}" target="_blank" rel="noopener">
              &#9654; Watch on YouTube
            </a>
          </div>
        </div>

        <div class="workout-steps-box">
          <h4>How to Perform</h4>
          <ol class="steps-list">
            ${ex.steps.map(function (step) { return "<li>" + step + "</li>"; }).join("")}
          </ol>

          ${videoId ? `
            <div class="video-wrap">
              <iframe src="https://www.youtube.com/embed/${videoId}"
                title="${ex.name} video" allowfullscreen></iframe>
            </div>
          ` : ""}
        </div>
      </div>
    </div>
  `;
}

function renderDietView() {
  return `
    <div class="flow-section section-reveal">
      <div class="section-header">
        <div>
          <span class="step-pill">NUTRITION TARGETS</span>
          <h2>Your Daily Diet Plan</h2>
          <p class="section-sub">Pick one idea per meal and adjust portions to hit ~${state.diet.calories} kcal/day.</p>
        </div>
      </div>

      <div class="macros">
        <div><strong>${state.diet.calories}</strong><span>kcal / day</span></div>
        <div><strong>${state.diet.protein} g</strong><span>protein</span></div>
        <div><strong>${state.diet.carbs} g</strong><span>carbs</span></div>
        <div><strong>${state.diet.fat} g</strong><span>fat</span></div>
      </div>

      <div class="meals-grid">
        ${state.meals.map(function (meal) {
          return `
            <div class="meal">
              <h3>${meal.name} <span class="sets-pill">~${meal.kcal} kcal</span></h3>
              <ul>
                ${meal.options.map(function (o) { return "<li>" + o + "</li>"; }).join("")}
              </ul>
            </div>
          `;
        }).join("")}
      </div>

      <p class="note">
        Drink 2.5–3.5 litres of water daily, sleep 7–8 hours, and eat slowly. Track your weight every 2 weeks and adjust calories by 100–200 if needed.
      </p>
    </div>
  `;
}

function attachResultListeners() {
  result.querySelectorAll("[data-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.activeTab = btn.getAttribute("data-tab");
      renderApp();
    });
  });

  result.querySelectorAll("[data-day-index]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.selectedDayIndex = Number(btn.getAttribute("data-day-index"));
      state.selectedMuscleId = null;
      state.selectedExerciseId = null;
      renderApp();
      const target = document.getElementById("section-exercises");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  result.querySelectorAll("[data-exercise-id].exercise-option").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.selectedExerciseId = btn.getAttribute("data-exercise-id");
      renderApp();
      const target = document.getElementById("section-workout-detail");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  result.querySelectorAll("[data-muscle-id]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.selectedMuscleId = btn.getAttribute("data-muscle-id");
      state.selectedDayIndex = null;
      state.selectedExerciseId = null;
      renderApp();
      const target = document.getElementById("section-exercises");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  const markDoneBtn = document.getElementById("mark-done-btn");
  if (markDoneBtn) {
    markDoneBtn.addEventListener("click", function () {
      const id = markDoneBtn.getAttribute("data-exercise-id");
      if (state.completedExercises.has(id)) {
        state.completedExercises.delete(id);
      } else {
        state.completedExercises.add(id);
      }
      renderApp();
    });
  }
}
