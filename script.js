(function () {
  "use strict";

  const targetDateString = window.TRIP_TARGET_DATE || "2025-10-08T00:00:00";
  const targetDate = new Date(targetDateString);

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  function zeroPad(n) {
    return String(n).padStart(2, "0");
  }

  function updateCountdown() {
    const now = new Date();
    const diffMs = targetDate.getTime() - now.getTime();
    if (isNaN(targetDate.getTime())) {
      daysEl.textContent = "0";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    if (diffMs <= 0) {
      daysEl.textContent = "0";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / (60 * 60 * 24));
    const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = String(days);
    hoursEl.textContent = zeroPad(hours);
    minutesEl.textContent = zeroPad(minutes);
    secondsEl.textContent = zeroPad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Packing checklist persistence
  const checklists = document.querySelectorAll(".checklist");

  function storageKey(key) {
    return `checklist:${key}`;
  }

  function loadChecklistState(listEl) {
    const key = listEl.getAttribute("data-key");
    const saved = localStorage.getItem(storageKey(key));
    if (!saved) return;
    try {
      const values = JSON.parse(saved);
      const inputs = listEl.querySelectorAll("input[type=checkbox]");
      inputs.forEach((input, idx) => {
        input.checked = Boolean(values[idx]);
      });
    } catch (_) {
      // ignore parse errors
    }
  }

  function saveChecklistState(listEl) {
    const key = listEl.getAttribute("data-key");
    const inputs = listEl.querySelectorAll("input[type=checkbox]");
    const values = Array.from(inputs, (i) => i.checked);
    localStorage.setItem(storageKey(key), JSON.stringify(values));
  }

  checklists.forEach((list) => {
    loadChecklistState(list);
    list.addEventListener("change", () => saveChecklistState(list));
  });

  const resetBtn = document.getElementById("resetChecklist");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      checklists.forEach((list) => {
        const inputs = list.querySelectorAll("input[type=checkbox]");
        inputs.forEach((i) => (i.checked = false));
        saveChecklistState(list);
      });
    });
  }

  // Make itinerary editable and persist
  const itineraryGrid = document.querySelector(".itinerary");
  const ITINERARY_KEY = "itinerary:html";
  if (itineraryGrid) {
    itineraryGrid.setAttribute("contenteditable", "true");
    const savedItinerary = localStorage.getItem(ITINERARY_KEY);
    if (savedItinerary) {
      itineraryGrid.innerHTML = savedItinerary;
    }
    itineraryGrid.addEventListener("input", () => {
      localStorage.setItem(ITINERARY_KEY, itineraryGrid.innerHTML);
    });
  }
})();


