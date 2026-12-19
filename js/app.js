// ---------------------------------------------------------------
// Student Score Summary
//
// 1. Collect courses + scores (out of 100) from the user,
//    or use a sample list if the user skips input.
// 2. Calculate the average across all courses.
// 3. Assign a remark based on the average.
// 4. Print a summary table and a short congratulatory message.
// ---------------------------------------------------------------

// --- Step 0: sample data (used if the user cancels the prompts) ---

const SAMPLE_COURSES = [
  { name: "Java",   score: 88 },
  { name: "Python", score: 92 },
  { name: "English", score: 79 },
  { name: "Physics", score: 84 },
  { name: "Math",  score: 90 },
];

// --- Step 1: collect courses and scores from the user -------------

function collectCourses() {
  const courses = [];

  // keep asking until the user cancels or leaves the name empty
  while (true) {
    const name = prompt(
      "Enter a course name (or click Cancel / leave empty to finish):"
    );

    // cancelled or empty input -> stop asking
    if (name === null || name.trim() === "") {
      break;
    }

    // keep asking for a valid score between 0 and 100
    let score;
    while (true) {
      const answer = prompt('Enter the score for "' + name + '" (0-100):');

      // cancelled the score prompt -> skip this course entirely
      if (answer === null) {
        score = null;
        break;
      }

      // Number("") is 0, so we check for empty text first
      if (answer.trim() !== "" && !isNaN(Number(answer))) {
        const value = Number(answer);
        if (value >= 0 && value <= 100) {
          score = value;
          break;
        }
      }

      alert("Please enter a number between 0 and 100.");
    }

    if (score !== null) {
      // store this course as an object, like a row in a table
      courses.push({ name: name.trim(), score: score });
    }
  }

  // if nothing was entered, fall back to the sample list
  if (courses.length === 0) {
    console.log("No courses entered — using sample data.");
    return SAMPLE_COURSES;
  }

  return courses;
}

// --- Step 2: calculate the average ---------------------------------

function calculateAverage(courses) {
  let total = 0;

  for (let i = 0; i < courses.length; i++) {
    total += courses[i].score;
  }

  return total / courses.length;
}

// --- Step 3: assign a remark based on the average -------------------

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

// --- Step 4: build the summary table and message --------------------

function renderSummary(courses, average, remark) {
  // start the table with its header row
  let tableHtml =
    "<table>" +
    "<thead><tr><th>#</th><th>Course</th><th>Score</th></tr></thead>" +
    "<tbody>";

  // one table row per course
  for (let i = 0; i < courses.length; i++) {
    tableHtml +=
      "<tr>" +
      "<td>" + (i + 1) + "</td>" +
      "<td>" + courses[i].name + "</td>" +
      "<td>" + courses[i].score + " / 100</td>" +
      "</tr>";
  }

  // final row shows the average across all courses
  tableHtml +=
    "<tr class='total-row'>" +
    "<td colspan='2'>Average</td>" +
    "<td>" + average.toFixed(2) + " / 100</td>" +
    "</tr>";

  tableHtml += "</tbody></table>";

  // put the table on the page
  document.getElementById("summary").innerHTML = tableHtml;

  // short message that always encourages the student,
  // and mentions the remark so it feels personal
  const message =
    "<p>Average: <strong>" + average.toFixed(2) + "%</strong> — " +
    "Remark: <strong>" + remark + "</strong></p>" +
    "<p class='congrats'>Congratulations on finishing all your courses! " +
    "Every score here is the result of real effort, so keep up the hard " +
    "work — you should be proud of this progress. 🎉</p>";

  document.getElementById("result").innerHTML = message;
}

// --- main program flow ----------------------------------------------

const courses = collectCourses();
const average = calculateAverage(courses);
const remark = getRemark(average);

renderSummary(courses, average, remark);
