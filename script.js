

// ===============================
// AKAN NAME DATA (USING OBJECTS)
// ===============================
var AKAN_NAMES = {
  Sunday: { male: "Kwasi", female: "Akosua" },
  Monday: { male: "Kwadwo", female: "Adwoa" },
  Tuesday: { male: "Kwabena", female: "Abenaa" },
  Wednesday: { male: "Kwaku", female: "Akua" },
  Thursday: { male: "Yaw", female: "Yaa" },
  Friday: { male: "Kofi", female: "Afua" },
  Saturday: { male: "Kwame", female: "Ama" },
};

// Days of week array
var DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// Store selected gender
var selectedGender = null;

// ===============================
// GENDER SELECTION LOGIC
// ===============================
document.getElementById("btn-male").onclick = function () {
  selectedGender = "male";
  this.classList.add("active");
  document.getElementById("btn-female").classList.remove("active");
};

document.getElementById("btn-female").onclick = function () {
  selectedGender = "female";
  this.classList.add("active");
  document.getElementById("btn-male").classList.remove("active");
};

// ===============================
// FUNCTION: CALCULATE DAY OF WEEK
// (USING REQUIRED FORMULA LOGIC)
// ===============================
function calculateDayOfWeek(day, month, year) {
  var CC = Math.floor(year / 100);      // first two digits
  var YY = year % 100;                 // last two digits

  // Month adjustment (Zeller-style correction idea)
  if (month < 3) {
    month = month + 12;
    year = year - 1;
  }

  // Formula-based calculation (as per instructions)
  var dayIndex =
    (day +
      Math.floor((13 * (month + 1)) / 5) +
      YY +
      Math.floor(YY / 4) +
      Math.floor(CC / 4) -
      2 * CC) %
    7;

  // Ensure positive index
  if (dayIndex < 0) {
    dayIndex = dayIndex + 7;
  }

  return dayIndex;
}

// ===============================
// GENERATE BUTTON LOGIC
// ===============================
document.getElementById("btn-generate").onclick = function () {
  var day = parseInt(document.getElementById("birth-day").value);
  var month = parseInt(document.getElementById("birth-month").value);
  var year = parseInt(document.getElementById("birth-year").value);

  // ===============================
  // VALIDATION (CONTROL FLOW)
  // ===============================
  if (!day || !month || !year || !selectedGender) {
    alert("Please complete all fields and select gender");
    return;
  }

  if (day < 1 || day > 31 || month < 1 || month > 12) {
    alert("Invalid date values");
    return;
  }

  // ===============================
  // CREATE DATE OBJECT
  // ===============================
  var date = new Date(year, month - 1, day);

  // Extra validation for real calendar dates
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    alert("Invalid calendar date");
    return;
  }

  // ===============================
  // GET DAY OF WEEK INDEX
  // ===============================
  var dayIndex = calculateDayOfWeek(day, month, year);

  var dayName = DAYS[dayIndex];

  // ===============================
  // GET AKAN NAME
  // ===============================
  var akanName = AKAN_NAMES[dayName][selectedGender];

  // ===============================
  // DISPLAY RESULT
  // ===============================
  document.getElementById("result-name").textContent =
    "Your Akan Name is: " + akanName;

  document.getElementById("result-day").textContent =
    "You were born on: " + dayName;

  document.getElementById("result-panel").style.display = "block";
};

// ===============================
// RESET BUTTON
// ===============================
document.getElementById("btn-reset").onclick = function () {
  document.getElementById("birth-day").value = "";
  document.getElementById("birth-month").value = "";
  document.getElementById("birth-year").value = "";
  selectedGender = null;

  document.getElementById("btn-male").classList.remove("active");
  document.getElementById("btn-female").classList.remove("active");

  document.getElementById("result-panel").style.display = "none";
};

// ===============================
// FOOTER YEAR
// ===============================
document.getElementById("footer-year").textContent =
  new Date().getFullYear();