const courses = [];

function calculateAverage(courses) {
  return courses.reduce((total, course) => total + course.score, 0) / courses.length;
}

function getRemark(average) {
  if (average >= 90) {
    return "Excellent";
  } else if (average >= 75) {
    return "Very Good";
  } else if (average >= 60) {
    return "Good";
  } else {
    return "Needs Improvement";
  }
}

function renderSummary() {
  const summary = document.getElementById("summary");
  const result = document.getElementById("result");
  summary.replaceChildren();
  result.replaceChildren();

  if (courses.length === 0) {
    summary.textContent = "Your courses will appear here.";
    return;
  }

  const table = document.createElement("table");
  const head = table.createTHead().insertRow();
  ["Course", "Score"].forEach((label) => {
    const cell = document.createElement("th");
    cell.textContent = label;
    head.appendChild(cell);
  });

  const body = table.createTBody();
  courses.forEach((course) => {
    const row = body.insertRow();
    row.insertCell().textContent = course.name;
    row.insertCell().textContent = course.score + " / 100";
  });
  summary.appendChild(table);

  const average = calculateAverage(courses);
  const message = document.createElement("p");
  message.textContent =
    "Average: " + average.toFixed(2) + "% — " + getRemark(average);
  result.appendChild(message);
}

document.getElementById("course-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("course-name");
  const scoreInput = document.getElementById("course-score");
  const name = nameInput.value.trim();
  const score = Number(scoreInput.value);

  if (!name || !scoreInput.value || !scoreInput.validity.valid) {
    return;
  }

  courses.push({ name: name, score: score });
  renderSummary();
  event.currentTarget.reset();
  nameInput.focus();
});

renderSummary();
