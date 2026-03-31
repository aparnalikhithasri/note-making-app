// ==========================
// SELECT ELEMENTS
// ==========================
const voiceBtn = document.getElementById("voiceBtn");

// ==========================
// ADD CARD FUNCTION
// ==========================
function addCard(columnId, text = "", date = null) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.draggable = true;

  // 📅 Create date
  if (!date) {
    const today = new Date();
    date = today.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;

  const dateEl = document.createElement("small");
  dateEl.innerText = date;
  dateEl.classList.add("date");

  const delBtn = document.createElement("span");
  delBtn.innerText = "❌";
  delBtn.classList.add("deleteBtn");

  delBtn.onclick = () => {
    card.remove();
    saveData();
  };

  textarea.oninput = saveData;

  // Drag
  card.addEventListener("dragstart", () => {
    card.classList.add("dragging");
  });

  card.addEventListener("dragend", () => {
    card.classList.remove("dragging");
    saveData();
  });

  card.appendChild(delBtn);
  card.appendChild(textarea);
  card.appendChild(dateEl);

  document.getElementById(columnId).appendChild(card);
}

// ==========================
// DRAG & DROP
// ==========================
document.querySelectorAll(".column").forEach(col => {
  col.addEventListener("dragover", e => {
    e.preventDefault();
    const dragging = document.querySelector(".dragging");
    if (dragging) {
      col.appendChild(dragging);
    }
  });
});

// ==========================
// SAVE DATA
// ==========================
function saveData() {
  const data = {};

  document.querySelectorAll(".column").forEach(col => {
    const id = col.id;
    data[id] = [];

    col.querySelectorAll(".card").forEach(card => {
      const text = card.querySelector("textarea").value;
      const date = card.querySelector(".date").innerText;

      data[id].push({ text, date });
    });
  });

  localStorage.setItem("kanban", JSON.stringify(data));
}
// ==========================
// LOAD DATA
// ==========================
window.onload = function () {
  const data = JSON.parse(localStorage.getItem("kanban")) || {};

  for (let col in data) {
    data[col].forEach(item => {
      addCard(col, item.text, item.date);
    });
  }
};

// ==========================
// 🎤 VOICE FEATURE
// ==========================
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";

  voiceBtn.onclick = () => {
    recognition.start();
  };

  recognition.onstart = () => {
    voiceBtn.innerText = "Listening... 🎧";
  };

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;

    // Add to NEW column
    addCard("new", text);

    voiceBtn.innerText = "🎤 Speak";
  };

  recognition.onend = () => {
    voiceBtn.innerText = "🎤 Speak";
  };

} else {
  voiceBtn.innerText = "Voice not supported ❌";
}
const toggleBtn = document.getElementById("themeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.innerText = "☀️";
}

// Toggle click
toggleBtn.onclick = () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.innerText = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.innerText = "🌙";
    localStorage.setItem("theme", "light");
  }
};
