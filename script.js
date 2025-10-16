const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const sessionCount = document.getElementById('sessionCount');
const message = document.getElementById('message');

let time = 25 * 60; // 25 minutos en segundos
let timer = null;
let completedSessions = 0;
let running = false;

const messages = [
  "¡Bien hecho! Un libro a la vez 📖",
  "¡Estás construyendo un gran hábito! 🌱",
  "¡Sigue así, lector imparable! 🚀",
  "¡Cada página cuenta! ✨",
  "¡Leer es poder! 💪"
];

// ⏳ Función para actualizar el temporizador en pantalla
function updateTimerDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  timerDisplay.textContent = 
    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// ▶ Iniciar temporizador
startBtn.addEventListener('click', () => {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      if (time > 0) {
        time--;
        updateTimerDisplay();
      } else {
        clearInterval(timer);
        running = false;
        completedSessions++;
        sessionCount.textContent = completedSessions;
        message.textContent = messages[Math.floor(Math.random() * messages.length)];
        time = 25 * 60;
        updateTimerDisplay();
      }
    }, 1000);
  }
});

// ⏸ Pausar
pauseBtn.addEventListener('click', () => {
  clearInterval(timer);
  running = false;
});

// 🔄 Reiniciar
resetBtn.addEventListener('click', () => {
  clearInterval(timer);
  running = false;
  time = 25 * 60;
  updateTimerDisplay();
  message.textContent = "";
});

// Inicializa pantalla
updateTimerDisplay();
