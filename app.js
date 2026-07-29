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

const STORAGE_KEY = "leoFitTrackerV2";

const DEFAULT_DATA = {
  profile: {
    currentWeight: 57,
    goalWeight: 65,
  },
  logs: {},
  weightHistory: [],
  theme: "light",
};

let data = loadData();
let workoutDay = getDayName();
let mealDay = getDayName();
let calendarDate = new Date();
let selectedDateKey = null;
let workoutChartInstance = null;
let weightChartInstance = null;

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  setupNavigation();
  setupEvents();
  renderAll();
});

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...DEFAULT_DATA, ...JSON.parse(saved) } : structuredClone(DEFAULT_DATA);
  } catch (error) {
    console.error("Erro ao carregar os dados:", error);
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData(message = "") {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  if (message) showToast(message);
}

function getDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getDayName(date = new Date()) {
  return WEEK_DAYS[date.getDay()];
}

function ensureLog(dateKey) {
  if (!data.logs[dateKey]) {
    data.logs[dateKey] = {
      workoutCompleted: false,
      selectedWorkoutDay: getDayName(parseDateKey(dateKey)),
      exercises: {},
      meals: {},
      note: "",
    };
  }

  if (!data.logs[dateKey].selectedWorkoutDay) {
    data.logs[dateKey].selectedWorkoutDay = getDayName(parseDateKey(dateKey));
  }

  return data.logs[dateKey];
}

function getWorkoutForDate(date = new Date()) {
  const dateKey = getDateKey(date);
  const log = ensureLog(dateKey);
  const selectedDay = log.selectedWorkoutDay || getDayName(date);

  return {
    selectedDay,
    workout: WORKOUTS[selectedDay],
  };
}

function setupNavigation() {
  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const page = button.dataset.page;

      document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));
      document.querySelectorAll(".page").forEach((section) => section.classList.remove("active"));

      button.classList.add("active");
      document.getElementById(`page-${page}`).classList.add("active");
      document.getElementById("pageTitle").textContent = button.textContent.trim();

      if (page === "calendar") renderCalendar();
      if (page === "progress") renderProgress();

      document.getElementById("sidebar").classList.remove("open");
    });
  });
}

function setupEvents() {
  document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("themeBtn").addEventListener("click", () => {
    data.theme = data.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveData();
    renderCharts();
  });

  document.getElementById("finishWorkoutBtn").addEventListener("click", () => {
    const todayKey = getDateKey();
    const log = ensureLog(todayKey);
    const { workout } = getWorkoutForDate();

    if (!workout.exercises.length) {
      showToast("Hoje é dia de descanso.");
      return;
    }

    log.workoutCompleted = !log.workoutCompleted;
    saveData(log.workoutCompleted ? "Treino concluído!" : "Conclusão removida.");
    renderAll();
  });

  document.getElementById("todayWorkoutSelect").addEventListener("change", (event) => {
    const dateKey = getDateKey();
    const log = ensureLog(dateKey);
    const newWorkoutDay = event.target.value;

    if (log.selectedWorkoutDay === newWorkoutDay) return;

    const hasWorkoutData = log.workoutCompleted || countSets(log) > 0 ||
      Object.values(log.exercises || {}).some((exercise) => exercise.completed);

    if (hasWorkoutData) {
      const confirmed = window.confirm(
        "Ao trocar o treino de hoje, as séries e marcações do treino atual serão apagadas. Deseja continuar?"
      );

      if (!confirmed) {
        event.target.value = log.selectedWorkoutDay;
        return;
      }
    }

    log.selectedWorkoutDay = newWorkoutDay;
    log.workoutCompleted = false;
    log.exercises = {};
    saveData(`Treino alterado para ${WORKOUTS[newWorkoutDay].title}.`);
    renderAll();
  });

  document.getElementById("dailyNote").addEventListener("input", (event) => {
    const log = ensureLog(getDateKey());
    log.note = event.target.value;
    saveData();

    const status = document.getElementById("noteStatus");
    status.textContent = "Salvando...";

    clearTimeout(window.noteTimer);
    window.noteTimer = setTimeout(() => {
      status.textContent = "Salvo automaticamente";
    }, 500);
  });

  document.getElementById("prevMonth").addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
  });

  document.getElementById("nextMonth").addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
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

    data.profile.currentWeight = currentWeight;
    data.profile.goalWeight = goalWeight;

    const todayKey = getDateKey();
    const existing = data.weightHistory.find((item) => item.date === todayKey);

    if (existing) {
      existing.weight = currentWeight;
    } else {
      data.weightHistory.push({ date: todayKey, weight: currentWeight });
    }

    saveData("Metas atualizadas.");
    renderAll();
  });

  document.getElementById("exportBtn").addEventListener("click", exportData);
  document.getElementById("importInput").addEventListener("change", importData);
  document.getElementById("resetBtn").addEventListener("click", resetData);
}

function renderAll() {
  renderTopbar();
  renderToday();
  renderWorkoutTabs();
  renderMealTabs();
  renderCalendar();
  renderProgress();
  renderSettings();
}

function renderTopbar() {
  const today = new Date();

  document.getElementById("dateLabel").textContent = today.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });

  document.getElementById("streakCount").textContent = `${calculateCurrentStreak()} dias`;
}

function renderToday() {
  const today = new Date();
  const dateKey = getDateKey(today);
  const dayName = getDayName(today);
  const meals = MEALS[dayName];
  const log = ensureLog(dateKey);
  const { selectedDay, workout } = getWorkoutForDate(today);

  document.getElementById("heroWorkoutTitle").textContent =
    workout.exercises.length ? workout.title : "Hoje é descanso";

  document.getElementById("heroWorkoutText").textContent =
    workout.exercises.length
      ? `Você tem ${workout.exercises.length} exercícios planejados para hoje.`
      : "Aproveite para recuperar o corpo, dormir bem e manter a alimentação.";

  document.getElementById("todayWorkoutName").textContent = workout.title;

  const workoutSelect = document.getElementById("todayWorkoutSelect");
  workoutSelect.innerHTML = DISPLAY_DAYS.map((day) => `
    <option value="${day}" ${day === selectedDay ? "selected" : ""}>
      ${DAY_SHORT[day]} — ${WORKOUTS[day].title}
    </option>
  `).join("");

  const finishBtn = document.getElementById("finishWorkoutBtn");
  finishBtn.style.display = workout.exercises.length ? "inline-flex" : "none";
  finishBtn.textContent = log.workoutCompleted ? "Desmarcar conclusão" : "Finalizar treino";

  renderWorkoutList(
    document.getElementById("todayWorkoutList"),
    dateKey,
    workout.exercises
  );

  renderMealList(
    document.getElementById("todayMealList"),
    dateKey,
    meals,
    false
  );

  document.getElementById("dailyNote").value = log.note || "";

  const completedExercises = workout.exercises.filter(
    (_, index) => log.exercises[index]?.completed
  ).length;

  const completedMeals = meals.filter((_, index) => log.meals[index]).length;

  const total = workout.exercises.length + meals.length;
  const completed = completedExercises + completedMeals;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  document.getElementById("progressPercent").textContent = `${percent}%`;
  document.getElementById("progressRing").style.setProperty("--progress", `${percent * 3.6}deg`);
  document.getElementById("mealProgressText").textContent = `${completedMeals}/${meals.length}`;

  document.getElementById("currentWeightText").textContent = formatNumber(data.profile.currentWeight);
  document.getElementById("goalWeightText").textContent = formatNumber(data.profile.goalWeight);

  const monthLogs = getMonthLogs(today.getFullYear(), today.getMonth());
  document.getElementById("monthWorkoutCount").textContent =
    monthLogs.filter(([, item]) => item.workoutCompleted).length;

  document.getElementById("monthLabel").textContent = today.toLocaleDateString("pt-BR", {
    month: "long",
  });
}

function renderWorkoutList(container, dateKey, exercises) {
  const log = ensureLog(dateKey);

  if (!exercises.length) {
    container.innerHTML = `
      <div class="detail-box">
        <strong>Descanso programado</strong>
        <p>Use o dia para recuperar, dormir bem e comer direito.</p>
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

      const setRows = Array.from({ length: exercise.sets }, (_, setIndex) => {
        const setData = exerciseLog.sets?.[setIndex] || {};

        return `
          <div class="set-row">
            <span>Série ${setIndex + 1}</span>

            <input
              type="number"
              min="0"
              step="0.5"
              placeholder="kg"
              value="${setData.weight ?? ""}"
              data-action="weight"
              data-date="${dateKey}"
              data-exercise="${exerciseIndex}"
              data-set="${setIndex}"
            />

            <input
              type="number"
              min="0"
              step="1"
              placeholder="reps"
              value="${setData.reps ?? ""}"
              data-action="reps"
              data-date="${dateKey}"
              data-exercise="${exerciseIndex}"
              data-set="${setIndex}"
            />
          </div>
        `;
      }).join("");

      return `
        <article
          class="exercise-card ${exerciseLog.completed ? "completed" : ""}"
          data-card="${exerciseIndex}"
        >
          <div class="exercise-top">
            <input
              class="check"
              type="checkbox"
              ${exerciseLog.completed ? "checked" : ""}
              data-action="complete"
              data-date="${dateKey}"
              data-exercise="${exerciseIndex}"
            />

            <div class="exercise-info">
              <strong>${exercise.name}</strong>
              <span>${exercise.sets} séries • ${exercise.target}</span>
            </div>

            <button
              class="exercise-toggle"
              data-action="toggle"
              data-exercise="${exerciseIndex}"
            >⌄</button>
          </div>

          <div class="sets">
            <div class="set-head">
              <span>Série</span>
              <span>Peso</span>
              <span>Repetições</span>
            </div>

            ${setRows}
          </div>
        </article>
      `;
    })
    .join("");

  bindWorkoutEvents(container);
}

function bindWorkoutEvents(container) {
  container.querySelectorAll('[data-action="toggle"]').forEach((button) => {
    button.addEventListener("click", () => {
      const card = container.querySelector(`[data-card="${button.dataset.exercise}"]`);
      card.classList.toggle("open");
      button.textContent = card.classList.contains("open") ? "⌃" : "⌄";
    });
  });

  container.querySelectorAll('[data-action="complete"]').forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const log = ensureLog(checkbox.dataset.date);
      const exerciseIndex = checkbox.dataset.exercise;

      if (!log.exercises[exerciseIndex]) {
        log.exercises[exerciseIndex] = {
          completed: false,
          sets: {},
        };
      }

      log.exercises[exerciseIndex].completed = checkbox.checked;
      saveData();
      renderAll();
    });
  });

  container.querySelectorAll('[data-action="weight"], [data-action="reps"]').forEach((input) => {
    input.addEventListener("input", () => {
      const log = ensureLog(input.dataset.date);
      const exerciseIndex = input.dataset.exercise;
      const setIndex = input.dataset.set;

      if (!log.exercises[exerciseIndex]) {
        log.exercises[exerciseIndex] = {
          completed: false,
          sets: {},
        };
      }

      if (!log.exercises[exerciseIndex].sets) {
        log.exercises[exerciseIndex].sets = {};
      }

      if (!log.exercises[exerciseIndex].sets[setIndex]) {
        log.exercises[exerciseIndex].sets[setIndex] = {};
      }

      const field = input.dataset.action === "weight" ? "weight" : "reps";
      log.exercises[exerciseIndex].sets[setIndex][field] =
        input.value === "" ? "" : Number(input.value);

      saveData();
    });
  });
}

function renderMealList(container, dateKey, meals, gridMode) {
  const log = ensureLog(dateKey);

  container.classList.toggle("meal-grid", gridMode);
  container.classList.toggle("meal-list", !gridMode);

  container.innerHTML = meals
    .map(
      (meal, index) => `
        <label class="meal-item">
          <input
            class="check"
            type="checkbox"
            ${log.meals[index] ? "checked" : ""}
            data-meal="${index}"
          />

          <div class="meal-content">
            <strong>${meal.title}</strong>
            <p>${meal.items}</p>
          </div>
        </label>
      `
    )
    .join("");

  container.querySelectorAll("[data-meal]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const log = ensureLog(dateKey);
      log.meals[checkbox.dataset.meal] = checkbox.checked;
      saveData();
      renderAll();
    });
  });
}

function renderWorkoutTabs() {
  const tabs = document.getElementById("workoutTabs");

  tabs.innerHTML = DISPLAY_DAYS.map(
    (day) => `
      <button
        class="tab-btn ${workoutDay === day ? "active" : ""}"
        data-workout-day="${day}"
      >
        ${DAY_SHORT[day]}
      </button>
    `
  ).join("");

  tabs.querySelectorAll("[data-workout-day]").forEach((button) => {
    button.addEventListener("click", () => {
      workoutDay = button.dataset.workoutDay;
      renderWorkoutTabs();
    });
  });

  const workout = WORKOUTS[workoutDay];

  document.getElementById("workoutSelectedHeader").innerHTML = `
    <div>
      <span class="section-label">${DAY_SHORT[workoutDay].toUpperCase()}</span>
      <h2>${workout.title}</h2>
    </div>
    <span class="muted">${workout.exercises.length} exercícios</span>
  `;

  renderWorkoutList(
    document.getElementById("workoutSelectedList"),
    getDateKey(),
    workout.exercises
  );
}

function renderMealTabs() {
  const tabs = document.getElementById("mealTabs");

  tabs.innerHTML = DISPLAY_DAYS.map(
    (day) => `
      <button
        class="tab-btn ${mealDay === day ? "active" : ""}"
        data-meal-day="${day}"
      >
        ${DAY_SHORT[day]}
      </button>
    `
  ).join("");

  tabs.querySelectorAll("[data-meal-day]").forEach((button) => {
    button.addEventListener("click", () => {
      mealDay = button.dataset.mealDay;
      renderMealTabs();
    });
  });

  document.getElementById("mealSelectedHeader").innerHTML = `
    <div>
      <span class="section-label">${DAY_SHORT[mealDay].toUpperCase()}</span>
      <h2>Cardápio do dia</h2>
    </div>
    <span class="muted">${MEALS[mealDay].length} refeições</span>
  `;

  renderMealList(
    document.getElementById("mealSelectedList"),
    getDateKey(),
    MEALS[mealDay],
    true
  );
}

function renderCalendar() {
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  document.getElementById("calendarTitle").textContent =
    firstDay.toLocaleDateString("pt-BR", {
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
    const log = data.logs[dateKey];
    const workoutDayForDate = log?.selectedWorkoutDay || getDayName(date);
    const workout = WORKOUTS[workoutDayForDate];

    cells.push(`
      <button
        class="
          calendar-day
          ${dateKey === getDateKey() ? "today" : ""}
          ${log?.workoutCompleted ? "completed" : ""}
          ${selectedDateKey === dateKey ? "selected" : ""}
        "
        data-date="${dateKey}"
      >
        <strong>${day}</strong>
        <small>${workout.title}</small>
        ${log?.workoutCompleted ? '<span class="day-dot"></span>' : ""}
      </button>
    `);
  }

  const grid = document.getElementById("calendarGrid");
  grid.innerHTML = cells.join("");

  grid.querySelectorAll("[data-date]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedDateKey = button.dataset.date;
      renderCalendar();
      renderSelectedDate();
    });
  });

  if (selectedDateKey) {
    renderSelectedDate();
  }
}

function renderSelectedDate() {
  if (!selectedDateKey) return;

  const date = parseDateKey(selectedDateKey);
  const dayName = getDayName(date);
  const log = data.logs[selectedDateKey];
  const workoutDayForDate = log?.selectedWorkoutDay || dayName;
  const workout = WORKOUTS[workoutDayForDate];
  const meals = MEALS[dayName];

  document.getElementById("selectedDateTitle").textContent =
    date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
    });

  const completedExercises = workout.exercises.filter(
    (_, index) => log?.exercises?.[index]?.completed
  ).length;

  const completedMeals = meals.filter(
    (_, index) => log?.meals?.[index]
  ).length;

  document.getElementById("selectedDateDetails").innerHTML = `
    <div class="detail-box">
      <strong>${workout.title}</strong>
      <p>
        ${
          workout.exercises.length
            ? `${completedExercises}/${workout.exercises.length} exercícios concluídos.`
            : "Dia de descanso."
        }
      </p>
    </div>

    <div class="detail-box">
      <strong>Refeições</strong>
      <p>${completedMeals}/${meals.length} refeições marcadas.</p>
    </div>

    <div class="detail-box">
      <strong>Status</strong>
      <p>${log?.workoutCompleted ? "Treino concluído." : "Treino não concluído."}</p>
    </div>

    <div class="detail-box">
      <strong>Anotação</strong>
      <p>${log?.note || "Nenhuma anotação registrada."}</p>
    </div>
  `;
}

function renderProgress() {
  const today = new Date();
  const monthLogs = getMonthLogs(today.getFullYear(), today.getMonth());

  const completedWorkouts = monthLogs.filter(
    ([, log]) => log.workoutCompleted
  ).length;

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

  const records = Object.entries(data.logs)
    .filter(([, log]) => log.workoutCompleted || countSets(log) > 0)
    .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
    .slice(0, 12);

  if (!records.length) {
    container.innerHTML = `
      <div class="detail-box">
        <strong>Nenhum registro ainda</strong>
        <p>Seus treinos aparecerão aqui quando você começar a registrar.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = records
    .map(([dateKey, log]) => {
      const date = parseDateKey(dateKey);
      const workoutDayForDate = log.selectedWorkoutDay || getDayName(date);
      const workout = WORKOUTS[workoutDayForDate];

      return `
        <div class="history-item">
          <span>${date.toLocaleDateString("pt-BR")}</span>

          <div>
            <strong>${workout.title}</strong>
            <span>${countSets(log)} séries registradas</span>
          </div>

          <span class="badge">
            ${log.workoutCompleted ? "Concluído" : "Parcial"}
          </span>
        </div>
      `;
    })
    .join("");
}

function renderCharts() {
  if (typeof Chart === "undefined") return;

  const styles = getComputedStyle(document.body);
  const primary = styles.getPropertyValue("--primary").trim();
  const line = styles.getPropertyValue("--line").trim();
  const muted = styles.getPropertyValue("--muted").trim();

  const weekly = [0, 0, 0, 0, 0];
  const today = new Date();

  Object.entries(data.logs).forEach(([dateKey, log]) => {
    if (!log.workoutCompleted) return;

    const date = parseDateKey(dateKey);

    if (
      date.getFullYear() !== today.getFullYear() ||
      date.getMonth() !== today.getMonth()
    ) {
      return;
    }

    const week = Math.min(4, Math.floor((date.getDate() - 1) / 7));
    weekly[week]++;
  });

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: muted,
          font: { family: "Inter" },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: muted },
        grid: { color: line },
      },
      y: {
        beginAtZero: true,
        ticks: { color: muted, precision: 0 },
        grid: { color: line },
      },
    },
  };

  if (workoutChartInstance) workoutChartInstance.destroy();

  workoutChartInstance = new Chart(
    document.getElementById("workoutChart"),
    {
      type: "bar",
      data: {
        labels: ["Semana 1", "Semana 2", "Semana 3", "Semana 4", "Semana 5"],
        datasets: [
          {
            label: "Treinos",
            data: weekly,
            backgroundColor: primary,
            borderRadius: 10,
          },
        ],
      },
      options,
    }
  );

  const weights = [...data.weightHistory]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-12);

  if (weightChartInstance) weightChartInstance.destroy();

  weightChartInstance = new Chart(
    document.getElementById("weightChart"),
    {
      type: "line",
      data: {
        labels: weights.map((item) =>
          parseDateKey(item.date).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
          })
        ),
        datasets: [
          {
            label: "Peso (kg)",
            data: weights.map((item) => item.weight),
            borderColor: primary,
            backgroundColor: primary,
            tension: 0.3,
            pointRadius: 4,
          },
        ],
      },
      options,
    }
  );
}

function renderSettings() {
  document.getElementById("currentWeightInput").value = data.profile.currentWeight;
  document.getElementById("goalWeightInput").value = data.profile.goalWeight;
}

function getMonthLogs(year, month) {
  return Object.entries(data.logs).filter(([dateKey]) => {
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

function completedDates() {
  return Object.entries(data.logs)
    .filter(([, log]) => log.workoutCompleted)
    .map(([dateKey]) => dateKey)
    .sort();
}

function calculateCurrentStreak() {
  const completed = new Set(completedDates());
  const cursor = new Date();
  let streak = 0;

  while (true) {
    const dayName = getDayName(cursor);
    const trainingDay = WORKOUTS[dayName].exercises.length > 0;

    if (!trainingDay) {
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }

    if (completed.has(getDateKey(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

function calculateBestStreak() {
  const dates = completedDates().map(parseDateKey);

  if (!dates.length) return 0;

  let best = 1;
  let current = 1;

  for (let index = 1; index < dates.length; index++) {
    const difference = Math.round(
      (dates[index] - dates[index - 1]) / 86400000
    );

    if (difference <= 3) {
      current++;
      best = Math.max(best, current);
    } else {
      current = 1;
    }
  }

  return best;
}

function applyTheme() {
  document.body.classList.toggle("dark", data.theme === "dark");
  document.getElementById("themeBtn").textContent =
    data.theme === "dark" ? "☀" : "☾";
}

function exportData() {
  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `leo-fit-backup-${getDateKey()}.json`;
  link.click();

  URL.revokeObjectURL(url);
  showToast("Backup exportado.");
}

function importData(event) {
  const file = event.target.files?.[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      data = { ...DEFAULT_DATA, ...imported };
      saveData("Backup importado.");
      applyTheme();
      renderAll();
    } catch (error) {
      showToast("Arquivo de backup inválido.");
    }
  };

  reader.readAsText(file);
  event.target.value = "";
}

function resetData() {
  const confirmed = window.confirm(
    "Tem certeza? Todos os registros deste navegador serão apagados."
  );

  if (!confirmed) return;

  data = structuredClone(DEFAULT_DATA);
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
