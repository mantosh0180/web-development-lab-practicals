"use strict";

const marksForm = document.getElementById("marksForm");
const errorMessage = document.getElementById("errorMessage");
const resultSection = document.getElementById("result");

function getGrade(percentage) {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 40) return "D";
  return "F";
}

marksForm.addEventListener("submit", function (event) {
  event.preventDefault();
  errorMessage.textContent = "";
  resultSection.hidden = true;

  const studentName = document.getElementById("studentName").value.trim();
  if (!studentName) {
    errorMessage.textContent = "Please enter the student's name.";
    document.getElementById("studentName").focus();
    return;
  }

  const marks = [];
  for (let i = 1; i <= 5; i += 1) {
    const field = document.getElementById(`subject${i}`);
    const rawValue = field.value.trim();
    const value = Number(rawValue);

    if (rawValue === "" || !Number.isFinite(value) || value < 0 || value > 100) {
      errorMessage.textContent = `Please enter valid marks from 0 to 100 for Subject ${i}.`;
      field.focus();
      return;
    }
    marks.push(value);
  }

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const percentage = total / 5;
  const grade = getGrade(percentage);

  document.getElementById("resultName").textContent = studentName;
  document.getElementById("resultTotal").textContent = `${total.toFixed(2)} / 500`;
  document.getElementById("resultPercentage").textContent = `${percentage.toFixed(2)}%`;
  document.getElementById("resultGrade").textContent = grade;
  resultSection.hidden = false;
});
