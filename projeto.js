const WEEK_DAYS = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];

const DISPLAY_DAYS = [
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
  "domingo",
];

const DAY_SHORT = {
  "segunda-feira": "Segunda",
  "terça-feira": "Terça",
  "quarta-feira": "Quarta",
  "quinta-feira": "Quinta",
  "sexta-feira": "Sexta",
  "sábado": "Sábado",
  "domingo": "Domingo",
};

const WORKOUTS = {
  "segunda-feira": {
    title: "Peito + Tríceps",
    exercises: [
      { name: "Supino reto", sets: 4, target: "6–10 repetições" },
      { name: "Supino inclinado com halteres", sets: 3, target: "8–12 repetições" },
      { name: "Crucifixo na máquina", sets: 3, target: "10–15 repetições" },
      { name: "Tríceps na polia", sets: 3, target: "10–12 repetições" },
      { name: "Tríceps francês", sets: 3, target: "10–12 repetições" },
    ],
  },
  "terça-feira": {
    title: "Costas + Bíceps",
    exercises: [
      { name: "Puxada alta pela frente", sets: 4, target: "8–12 repetições" },
      { name: "Remada baixa", sets: 3, target: "8–12 repetições" },
      { name: "Remada unilateral com halter", sets: 3, target: "10–12 repetições" },
      { name: "Rosca direta", sets: 3, target: "8–12 repetições" },
      { name: "Rosca martelo", sets: 3, target: "10–12 repetições" },
    ],
  },
  "quarta-feira": {
    title: "Pernas",
    exercises: [
      { name: "Agachamento livre", sets: 4, target: "6–10 repetições" },
      { name: "Leg press", sets: 3, target: "10–12 repetições" },
      { name: "Mesa flexora", sets: 3, target: "10–12 repetições" },
      { name: "Cadeira extensora", sets: 3, target: "12–15 repetições" },
      { name: "Panturrilha em pé ou sentado", sets: 4, target: "12–15 repetições" },
    ],
  },
  "quinta-feira": {
    title: "Ombros + Abdômen",
    exercises: [
      { name: "Desenvolvimento com halteres", sets: 4, target: "8–12 repetições" },
      { name: "Elevação lateral", sets: 3, target: "12–15 repetições" },
      { name: "Crucifixo invertido", sets: 3, target: "12–15 repetições" },
      { name: "Encolhimento para trapézio", sets: 3, target: "10–12 repetições" },
      { name: "Abdominal na polia ou máquina", sets: 3, target: "15–20 repetições" },
    ],
  },
  "sexta-feira": {
    title: "Braços + Peito/Costas",
    exercises: [
      { name: "Paralelas ou mergulho na máquina", sets: 3, target: "8–12 repetições" },
      { name: "Rosca Scott", sets: 3, target: "10–12 repetições" },
      { name: "Tríceps corda", sets: 3, target: "10–12 repetições" },
      { name: "Puxada alta ou remada", sets: 3, target: "8–12 repetições" },
      { name: "Supino na máquina", sets: 3, target: "8–12 repetições" },
    ],
  },
  "sábado": {
    title: "Descanso ativo",
    exercises: [],
  },
  "domingo": {
    title: "Descanso",
    exercises: [],
  },
};

const MEALS = {
  "segunda-feira": [
    { title: "Café da manhã", items: "4 ovos mexidos, 2 pães franceses, 1 banana e café com leite." },
    { title: "Lanche", items: "Iogurte natural e 1 banana." },
    { title: "Almoço", items: "Arroz, feijão, frango grelhado e salada." },
    { title: "Pré-treino", items: "Sanduíche de queijo ou peito de peru e 1 fruta." },
    { title: "Jantar", items: "Arroz, frango e legumes." },
    { title: "Ceia", items: "Leite com aveia." },
  ],
  "terça-feira": [
    { title: "Café da manhã", items: "4 ovos mexidos, 2 pães franceses, 1 banana e café com leite." },
    { title: "Lanche", items: "Iogurte natural e fruta." },
    { title: "Almoço", items: "Arroz, feijão, carne bovina e salada." },
    { title: "Pré-treino", items: "Pão com queijo e 1 banana." },
    { title: "Jantar", items: "Arroz, carne moída e legumes." },
    { title: "Ceia", items: "Leite com aveia." },
  ],
  "quarta-feira": [
    { title: "Café da manhã", items: "4 ovos mexidos, pão, banana e café com leite." },
    { title: "Lanche", items: "Iogurte natural e fruta." },
    { title: "Almoço", items: "Arroz, feijão, frango e salada." },
    { title: "Pré-treino", items: "Pão com queijo e café." },
    { title: "Jantar", items: "Arroz, 5 ovos e legumes." },
    { title: "Ceia", items: "Vitamina de banana com leite e aveia." },
  ],
  "quinta-feira": [
    { title: "Café da manhã", items: "4 ovos mexidos, 2 pães e 1 banana." },
    { title: "Lanche", items: "Iogurte natural e aveia." },
    { title: "Almoço", items: "Arroz, feijão, peixe e salada." },
    { title: "Pré-treino", items: "Sanduíche simples e 1 fruta." },
    { title: "Jantar", items: "Arroz, frango e legumes." },
    { title: "Ceia", items: "Leite com aveia." },
  ],
  "sexta-feira": [
    { title: "Café da manhã", items: "4 ovos mexidos, pão e café com leite." },
    { title: "Lanche", items: "Iogurte natural e banana." },
    { title: "Almoço", items: "Arroz, feijão, carne bovina e salada." },
    { title: "Pré-treino", items: "Pão com queijo e 1 banana." },
    { title: "Jantar", items: "Arroz, carne moída e legumes." },
    { title: "Ceia", items: "Leite com aveia." },
  ],
  "sábado": [
    { title: "Café da manhã", items: "Ovos, pão, fruta e café com leite." },
    { title: "Lanche", items: "Iogurte com aveia." },
    { title: "Almoço", items: "Arroz, feijão, carne ou frango e salada." },
    { title: "Lanche da tarde", items: "Vitamina de banana com leite e aveia." },
    { title: "Jantar", items: "Hambúrguer caseiro, arroz e batata." },
    { title: "Ceia", items: "Leite ou iogurte." },
  ],
  "domingo": [
    { title: "Café da manhã", items: "Ovos, pão, fruta e café com leite." },
    { title: "Lanche", items: "Iogurte ou fruta." },
    { title: "Almoço", items: "Arroz, feijão, carne e salada." },
    { title: "Lanche da tarde", items: "Sanduíche simples ou vitamina." },
    { title: "Jantar", items: "Repetir o almoço ou fazer omelete com arroz." },
    { title: "Ceia", items: "Leite com aveia." },
  ],
};

const STORAGE_KEY = "leoFitTrackerDataV1";

const defaultData = {
  profile: {
    currentWeight: 57,
    goalWeight: 65,
  },
  logs: {},
  weightHistory: [],
  theme: "light",
};

let appData = loadData();
let currentWorkoutDay = getTodayName();
let currentMealDay = getTodayName();
let calendarCursor = new Date();
let selectedCalendarDate = null;
let workoutsChart = null;
let weightChart = null;

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  setupNavigation();
  setupGlobalEvents();
  renderAll();
});

function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...defaultData, ...JSON.parse(stored) } : structuredClone(defaultData);
  } catch (error) {
    console.error("Erro ao carregar dados:", error);
    return structuredClone(defaultData);
  }
}

function saveData(message = "") {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  if (message) showToast(message);
}

function getDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getTodayName(date = new Date()) {
  return WEEK_DAYS[date.getDay()];
}

function ensureLog(dateKey) {
  if (!appData.logs[dateKey]) {
    appData.logs[dateKey] = {
      workoutCompleted: false,
      exercises: {},
      meals: {},
      note: "",
    };
  }

  return appData.logs[dateKey];
}

function setupNavigation() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      const page = button.dataset.page;

      document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
      document.querySelectorAll(".page").forEach((section) => section.classList.remove("active"));

      button.classList.add("active");
      document.getElementById(`page-${page}`).classList.add("active");
      document.getElementById("pageTitle").textContent = button.textContent.trim();

      if (page === "progress") renderProgress();
      if (page === "calendar") renderCalendar();

      document.querySelector(".sidebar").classList.remove("open");
    });
  });
}

function setupGlobalEvents() {
  document.getElementById("menuToggle").addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("open");
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    appData.theme = appData.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveData();
    renderCharts();
  });

  document.getElementById("finishWorkoutBtn").addEventListener("click", () => {
    const dateKey = getDateKey();
    const log = ensureLog(dateKey);
    const workout = WORKOUTS[getTodayName()];

    if (!workout.exercises.length) {
      showToast("Hoje é dia de descanso. Pode respirar, monstro.");
      return;
    }

    log.workoutCompleted = !log.workoutCompleted;
    saveData(log.workoutCompleted ? "Treino concluído! Boa, porra!" : "Treino marcado como não concluído.");
    renderAll();
  });

  document.getElementById("dailyNote").addEventListener("input", (event) => {
    const log = ensureLog(getDateKey());
    log.note = event.target.value;
    saveData();

    const status = document.getElementById("noteSaveStatus");
    status.textContent = "Salvando...";
    clearTimeout(window.noteTimer);
    window.noteTimer = setTimeout(() => {
      status.textContent = "Salvo automaticamente";
    }, 500);
  });

  document.getElementById("prevMonth").addEventListener("click", () => {
    calendarCursor.setMonth(calendarCursor.getMonth() - 1);
    renderCalendar();
  });

  document.getElementById("nextMonth").addEventListener("click", () => {
    calendarCursor.setMonth(calendarCursor.getMonth() + 1);
    renderCalendar();
  });

  document.getElementById("profileForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const currentWeight = Number(document.getElementById("currentWeightInput").value);
    const goalWeight = Number(document.getElementById("goalWeightInput").value);

    if (!currentWeight || !goalWeight) {
      showToast("Preencha os dois pesos corretamente.");
      return;
    }

    appData.profile.currentWeight = currentWeight;
    appData.profile.goalWeight = goalWeight;

    const todayKey = getDateKey();
    const alreadyLoggedToday = appData.weightHistory.some((item) => item.date === todayKey);

    if (!alreadyLoggedToday) {
      appData.weightHistory.push({
        date: todayKey,
        weight: currentWeight,
      });
    } else {
      appData.weightHistory = appData.weightHistory.map((item) =>
        item.date === todayKey ? { ...item, weight: currentWeight } : item
      );
    }

    saveData("Metas atualizadas.");
    renderAll();
  });

  document.getElementById("exportDataBtn").addEventListener("click", exportData);
  document.getElementById("importDataInput").addEventListener("change", importData);
  document.getElementById("resetDataBtn").addEventListener("click", resetData);
}

function renderAll() {
  renderToday();
  renderWorkoutTabs();
  renderMealTabs();
  renderCalendar();
  renderProgress();
  renderSettings();
  renderTopbar();
}

function renderTopbar() {
  const now = new Date();
  document.getElementById("todayLabel").textContent = now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });

  document.getElementById("streakValue").textContent = `${calculateCurrentStreak()} dias`;
}

function renderToday() {
  const today = new Date();
  const dateKey = getDateKey(today);
  const dayName = getTodayName(today);
  const workout = WORKOUTS[dayName];
  const meals = MEALS[dayName];
  const log = ensureLog(dateKey);

  document.getElementById("heroTitle").textContent =
    workout.exercises.length > 0 ? workout.title : "Hoje é descanso";
  document.getElementById("heroSubtitle").textContent =
    workout.exercises.length > 0
      ? `Você tem ${workout.exercises.length} exercícios planejados para hoje.`
      : "Recupere o corpo, coma bem e mantenha a rotina.";

  document.getElementById("todayWorkoutName").textContent = workout.title;
  document.getElementById("finishWorkoutBtn").textContent = log.workoutCompleted
    ? "Desmarcar conclusão"
    : "Finalizar treino";

  document.getElementById("finishWorkoutBtn").style.display =
    workout.exercises.length > 0 ? "inline-flex" : "none";

  renderWorkoutList(
    document.getElementById("todayWorkoutList"),
    dayName,
    dateKey,
    workout.exercises
  );

  renderMealList(
    document.getElementById("todayMealsList"),
    dayName,
    dateKey,
    meals,
    false
  );

  document.getElementById("dailyNote").value = log.note || "";

  const completedExercises = workout.exercises.filter(
    (_, index) => log.exercises[index]?.completed
  ).length;
  const completedMeals = meals.filter((_, index) => log.meals[index]).length;
  const totalItems = workout.exercises.length + meals.length;
  const completedItems = completedExercises + completedMeals;
  const percent = totalItems ? Math.round((completedItems / totalItems) * 100) : 0;

  document.getElementById("dailyPercent").textContent = `${percent}%`;
  document.getElementById("dailyRing").style.setProperty("--progress", `${percent * 3.6}deg`);
  document.getElementById("mealProgressText").textContent = `${completedMeals}/${meals.length}`;

  document.getElementById("currentWeightDisplay").textContent = formatNumber(appData.profile.currentWeight);
  document.getElementById("goalWeightDisplay").textContent = formatNumber(appData.profile.goalWeight);

  const currentMonthLogs = getMonthLogs(today.getFullYear(), today.getMonth());
  document.getElementById("monthWorkoutCount").textContent = currentMonthLogs.filter(
    ([, item]) => item.workoutCompleted
  ).length;

  document.getElementById("monthNameLabel").textContent = today.toLocaleDateString("pt-BR", {
    month: "long",
  });
}

function renderWorkoutList(container, dayName, dateKey, exercises) {
  const log = ensureLog(dateKey);

  if (!exercises.length) {
    container.innerHTML = `
      <div class="detail-box">
        <strong>Descanso programado</strong>
        <p>Use o dia para recuperar, dormir bem e comer direito. Treinar todo dia igual um condenado também não é evolução.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = exercises
    .map((exercise, exerciseIndex) => {
      const exerciseLog = log.exercises[exerciseIndex] || {
        completed: false,
        sets: {},
      };

      const rows = Array.from({ length: exercise.sets }, (_, setIndex) => {
        const setLog = exerciseLog.sets?.[setIndex] || {};
        return `
          <div class="set-row">
            <span>Série ${setIndex + 1}</span>
            <input
              type="number"
              min="0"
              step="0.5"
              placeholder="kg"
              value="${setLog.weight ?? ""}"
              data-action="set-weight"
              data-date="${dateKey}"
              data-exercise="${exerciseIndex}"
              data-set="${setIndex}"
            />
            <input
              type="number"
              min="0"
              step="1"
              placeholder="reps"
              value="${setLog.reps ?? ""}"
              data-action="set-reps"
              data-date="${dateKey}"
              data-exercise="${exerciseIndex}"
              data-set="${setIndex}"
            />
          </div>
        `;
      }).join("");

      return `
        <article class="exercise-card ${exerciseLog.completed ? "completed" : ""}" data-exercise-card="${exerciseIndex}">
          <div class="exercise-top">
            <input
              class="check-control"
              type="checkbox"
              ${exerciseLog.completed ? "checked" : ""}
              data-action="toggle-exercise"
              data-date="${dateKey}"
              data-exercise="${exerciseIndex}"
            />

            <div class="exercise-info">
              <strong>${exercise.name}</strong>
              <span>${exercise.sets} séries • ${exercise.target}</span>
            </div>

            <button
              class="exercise-toggle"
              data-action="toggle-details"
              data-exercise="${exerciseIndex}"
              aria-label="Abrir séries"
            >⌄</button>
          </div>

          <div class="sets-wrapper">
            <div class="set-header">
              <span>Série</span>
              <span>Peso</span>
              <span>Repetições</span>
            </div>
            ${rows}
          </div>
        </article>
      `;
    })
    .join("");

  bindWorkoutListEvents(container);
}

function bindWorkoutListEvents(container) {
  container.querySelectorAll('[data-action="toggle-details"]').forEach((button) => {
    button.addEventListener("click", () => {
      const card = container.querySelector(`[data-exercise-card="${button.dataset.exercise}"]`);
      card.classList.toggle("open");
      button.textContent = card.classList.contains("open") ? "⌃" : "⌄";
    });
  });

  container.querySelectorAll('[data-action="toggle-exercise"]').forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const log = ensureLog(checkbox.dataset.date);
      const exerciseIndex = checkbox.dataset.exercise;

      if (!log.exercises[exerciseIndex]) {
        log.exercises[exerciseIndex] = { completed: false, sets: {} };
      }

      log.exercises[exerciseIndex].completed = checkbox.checked;
      saveData();
      renderAll();
    });
  });

  container.querySelectorAll('[data-action="set-weight"], [data-action="set-reps"]').forEach((input) => {
    input.addEventListener("input", () => {
      const log = ensureLog(input.dataset.date);
      const exerciseIndex = input.dataset.exercise;
      const setIndex = input.dataset.set;

      if (!log.exercises[exerciseIndex]) {
        log.exercises[exerciseIndex] = { completed: false, sets: {} };
      }

      if (!log.exercises[exerciseIndex].sets) {
        log.exercises[exerciseIndex].sets = {};
      }

      if (!log.exercises[exerciseIndex].sets[setIndex]) {
        log.exercises[exerciseIndex].sets[setIndex] = {};
      }

      const field = input.dataset.action === "set-weight" ? "weight" : "reps";
      log.exercises[exerciseIndex].sets[setIndex][field] =
        input.value === "" ? "" : Number(input.value);

      saveData();
    });
  });
}

function renderMealList(container, dayName, dateKey, meals, expanded = false) {
  const log = ensureLog(dateKey);

  container.classList.toggle("expanded", expanded);

  container.innerHTML = meals
    .map(
      (meal, index) => `
        <label class="meal-item">
          <input
            class="check-control"
            type="checkbox"
            ${log.meals[index] ? "checked" : ""}
            data-meal-index="${index}"
          />
          <div class="meal-content">
            <strong>${meal.title}</strong>
            <p>${meal.items}</p>
          </div>
        </label>
      `
    )
    .join("");

  container.querySelectorAll("[data-meal-index]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const log = ensureLog(dateKey);
      log.meals[checkbox.dataset.mealIndex] = checkbox.checked;
      saveData();
      renderAll();
    });
  });
}

function renderWorkoutTabs() {
  const tabs = document.getElementById("workoutDayTabs");
  tabs.innerHTML = DISPLAY_DAYS.map(
    (day) => `
      <button class="day-tab ${currentWorkoutDay === day ? "active" : ""}" data-workout-day="${day}">
        ${DAY_SHORT[day]}
      </button>
    `
  ).join("");

  tabs.querySelectorAll("[data-workout-day]").forEach((button) => {
    button.addEventListener("click", () => {
      currentWorkoutDay = button.dataset.workoutDay;
      renderWorkoutTabs();
    });
  });

  const workout = WORKOUTS[currentWorkoutDay];
  const todayKey = getDateKey();

  document.getElementById("selectedWorkoutHeader").innerHTML = `
    <div>
      <span class="section-kicker">${DAY_SHORT[currentWorkoutDay].toUpperCase()}</span>
      <h2>${workout.title}</h2>
    </div>
    <span class="muted">${workout.exercises.length} exercícios</span>
  `;

  renderWorkoutList(
    document.getElementById("selectedWorkoutList"),
    currentWorkoutDay,
    todayKey,
    workout.exercises
  );
}

function renderMealTabs() {
  const tabs = document.getElementById("mealDayTabs");
  tabs.innerHTML = DISPLAY_DAYS.map(
    (day) => `
      <button class="day-tab ${currentMealDay === day ? "active" : ""}" data-meal-day="${day}">
        ${DAY_SHORT[day]}
      </button>
    `
  ).join("");

  tabs.querySelectorAll("[data-meal-day]").forEach((button) => {
    button.addEventListener("click", () => {
      currentMealDay = button.dataset.mealDay;
      renderMealTabs();
    });
  });

  document.getElementById("selectedMealHeader").innerHTML = `
    <div>
      <span class="section-kicker">${DAY_SHORT[currentMealDay].toUpperCase()}</span>
      <h2>Cardápio do dia</h2>
    </div>
    <span class="muted">${MEALS[currentMealDay].length} refeições</span>
  `;

  renderMealList(
    document.getElementById("selectedMealsList"),
    currentMealDay,
    getDateKey(),
    MEALS[currentMealDay],
    true
  );
}

function renderCalendar() {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const grid = document.getElementById("calendarGrid");

  document.getElementById("calendarMonthTitle").textContent = firstDay.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  const cells = [];

  for (let i = 0; i < firstDay.getDay(); i++) {
    cells.push('<div class="calendar-day empty"></div>');
  }

  for (let day = 1; day <= lastDay.getDate(); day++) {
    const date = new Date(year, month, day);
    const dateKey = getDateKey(date);
    const log = appData.logs[dateKey];
    const isToday = dateKey === getDateKey();
    const selected = selectedCalendarDate === dateKey;
    const workout = WORKOUTS[getTodayName(date)];

    cells.push(`
      <button
        class="calendar-day
          ${log?.workoutCompleted ? "completed" : ""}
          ${isToday ? "today" : ""}
          ${selected ? "selected" : ""}
        "
        data-calendar-date="${dateKey}"
      >
        <span class="day-number">${day}</span>
        <small>${workout.title}</small>
        ${log?.workoutCompleted ? '<span class="day-dot"></span>' : ""}
      </button>
    `);
  }

  grid.innerHTML = cells.join("");

  grid.querySelectorAll("[data-calendar-date]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedCalendarDate = button.dataset.calendarDate;
      renderCalendar();
      renderSelectedDate();
    });
  });

  if (selectedCalendarDate) {
    renderSelectedDate();
  }
}

function renderSelectedDate() {
  const title = document.getElementById("selectedDateTitle");
  const details = document.getElementById("selectedDateDetails");

  if (!selectedCalendarDate) return;

  const date = parseDateKey(selectedCalendarDate);
  const dayName = getTodayName(date);
  const workout = WORKOUTS[dayName];
  const meals = MEALS[dayName];
  const log = appData.logs[selectedCalendarDate];

  title.textContent = date.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });

  const completedExercises = workout.exercises.filter(
    (_, index) => log?.exercises?.[index]?.completed
  ).length;

  const completedMeals = meals.filter((_, index) => log?.meals?.[index]).length;

  details.innerHTML = `
    <div class="detail-box">
      <strong>${workout.title}</strong>
      <p>${workout.exercises.length ? `${completedExercises}/${workout.exercises.length} exercícios concluídos.` : "Dia de descanso."}</p>
    </div>

    <div class="detail-box">
      <strong>Refeições</strong>
      <p>${completedMeals}/${meals.length} refeições marcadas.</p>
    </div>

    <div class="detail-box">
      <strong>Status</strong>
      <p>${log?.workoutCompleted ? "Treino concluído." : "Treino ainda não concluído."}</p>
    </div>

    <div class="detail-box">
      <strong>Anotação</strong>
      <p>${log?.note || "Nenhuma anotação registrada."}</p>
    </div>
  `;
}

function renderProgress() {
  const now = new Date();
  const monthLogs = getMonthLogs(now.getFullYear(), now.getMonth());

  const completedWorkouts = monthLogs.filter(([, log]) => log.workoutCompleted).length;

  let totalSets = 0;
  monthLogs.forEach(([, log]) => {
    Object.values(log.exercises || {}).forEach((exercise) => {
      totalSets += Object.values(exercise.sets || {}).filter(
        (set) => set.weight !== "" || set.reps !== ""
      ).length;
    });
  });

  document.getElementById("progressWorkoutCount").textContent = completedWorkouts;
  document.getElementById("progressSetCount").textContent = totalSets;
  document.getElementById("bestStreak").textContent = `${calculateBestStreak()} dias`;

  renderHistory();
  renderCharts();
}

function renderHistory() {
  const container = document.getElementById("historyList");

  const items = Object.entries(appData.logs)
    .filter(([, log]) => log.workoutCompleted || hasAnySet(log))
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 12);

  if (!items.length) {
    container.innerHTML = `
      <div class="detail-box">
        <strong>Nenhum registro ainda</strong>
        <p>Assim que você registrar séries ou concluir um treino, ele aparecerá aqui.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items
    .map(([dateKey, log]) => {
      const date = parseDateKey(dateKey);
      const workout = WORKOUTS[getTodayName(date)];
      const setCount = countSets(log);

      return `
        <div class="history-item">
          <span>${date.toLocaleDateString("pt-BR")}</span>
          <div>
            <strong>${workout.title}</strong>
            <span>${setCount} séries registradas</span>
          </div>
          <span class="history-badge">${log.workoutCompleted ? "Concluído" : "Parcial"}</span>
        </div>
      `;
    })
    .join("");
}

function renderCharts() {
  if (typeof Chart === "undefined") return;

  const textColor = getComputedStyle(document.body).getPropertyValue("--muted").trim();
  const lineColor = getComputedStyle(document.body).getPropertyValue("--line").trim();
  const primaryColor = getComputedStyle(document.body).getPropertyValue("--primary").trim();

  const weeklyData = [0, 0, 0, 0, 0];

  Object.entries(appData.logs).forEach(([dateKey, log]) => {
    if (!log.workoutCompleted) return;

    const date = parseDateKey(dateKey);
    const now = new Date();

    if (date.getMonth() !== now.getMonth() || date.getFullYear() !== now.getFullYear()) return;

    const weekIndex = Math.min(4, Math.floor((date.getDate() - 1) / 7));
    weeklyData[weekIndex]++;
  });

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: textColor,
          font: { family: "Inter" },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: textColor },
        grid: { color: lineColor },
      },
      y: {
        beginAtZero: true,
        ticks: { color: textColor, precision: 0 },
        grid: { color: lineColor },
      },
    },
  };

  if (workoutsChart) workoutsChart.destroy();
  workoutsChart = new Chart(document.getElementById("workoutsChart"), {
    type: "bar",
    data: {
      labels: ["Semana 1", "Semana 2", "Semana 3", "Semana 4", "Semana 5"],
      datasets: [
        {
          label: "Treinos",
          data: weeklyData,
          backgroundColor: primaryColor,
          borderRadius: 10,
        },
      ],
    },
    options: chartOptions,
  });

  const weightHistory = [...appData.weightHistory]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-12);

  if (weightChart) weightChart.destroy();
  weightChart = new Chart(document.getElementById("weightChart"), {
    type: "line",
    data: {
      labels: weightHistory.map((item) =>
        parseDateKey(item.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })
      ),
      datasets: [
        {
          label: "Peso (kg)",
          data: weightHistory.map((item) => item.weight),
          borderColor: primaryColor,
          backgroundColor: primaryColor,
          tension: 0.3,
          pointRadius: 4,
        },
      ],
    },
    options: chartOptions,
  });
}

function renderSettings() {
  document.getElementById("currentWeightInput").value = appData.profile.currentWeight;
  document.getElementById("goalWeightInput").value = appData.profile.goalWeight;
}

function getMonthLogs(year, month) {
  return Object.entries(appData.logs).filter(([dateKey]) => {
    const date = parseDateKey(dateKey);
    return date.getFullYear() === year && date.getMonth() === month;
  });
}

function countSets(log) {
  let total = 0;
  Object.values(log.exercises || {}).forEach((exercise) => {
    total += Object.values(exercise.sets || {}).filter(
      (set) => set.weight !== "" || set.reps !== ""
    ).length;
  });
  return total;
}

function hasAnySet(log) {
  return countSets(log) > 0;
}

function getCompletedDates() {
  return Object.entries(appData.logs)
    .filter(([, log]) => log.workoutCompleted)
    .map(([dateKey]) => dateKey)
    .sort();
}

function calculateCurrentStreak() {
  const completed = new Set(getCompletedDates());
  let cursor = new Date();
  let streak = 0;

  while (true) {
    const key = getDateKey(cursor);
    const dayName = getTodayName(cursor);
    const isTrainingDay = WORKOUTS[dayName].exercises.length > 0;

    if (!isTrainingDay) {
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }

    if (completed.has(key)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

function calculateBestStreak() {
  const dates = getCompletedDates().map(parseDateKey);
  if (!dates.length) return 0;

  let best = 1;
  let current = 1;

  for (let i = 1; i < dates.length; i++) {
    const diff = Math.round((dates[i] - dates[i - 1]) / 86400000);

    if (diff <= 3) {
      current++;
      best = Math.max(best, current);
    } else {
      current = 1;
    }
  }

  return best;
}

function applyTheme() {
  document.body.classList.toggle("dark", appData.theme === "dark");
  document.getElementById("themeToggle").textContent = appData.theme === "dark" ? "☀" : "☾";
}

function exportData() {
  const blob = new Blob([JSON.stringify(appData, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `leo-fit-backup-${getDateKey()}.json`;
  anchor.click();
  URL.revokeObjectURL(url);

  showToast("Backup exportado.");
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      appData = { ...defaultData, ...parsed };
      saveData("Backup importado com sucesso.");
      applyTheme();
      renderAll();
    } catch (error) {
      showToast("Esse arquivo de backup não parece válido.");
    }
  };

  reader.readAsText(file);
  event.target.value = "";
}

function resetData() {
  const confirmed = window.confirm(
    "Tem certeza? Isso apagará todos os treinos, refeições e anotações deste navegador."
  );

  if (!confirmed) return;

  appData = structuredClone(defaultData);
  saveData("Todos os dados foram apagados.");
  applyTheme();
  renderAll();
}

function formatNumber(value) {
  return Number(value).toLocaleString("pt-BR", {
    maximumFractionDigits: 1,
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}
