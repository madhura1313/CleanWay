let complaints = [];

function citizenLogin() {

  let name = document.getElementById("citizenName").value;
  let email = document.getElementById("citizenEmail").value;
  let phone = document.getElementById("citizenPhone").value;

  if (name && email && phone) {

    document.getElementById("loginPage").classList.add("hidden");

    document.getElementById("citizenPage").classList.remove("hidden");

  } else {

    alert("Please fill all fields");

  }

}

function employeeLogin() {

  let user = document.getElementById("empUser").value;
  let pass = document.getElementById("empPass").value;

  if (user === "admin" && pass === "admin") {

    document.getElementById("loginPage").classList.add("hidden");

    document.getElementById("employeePage").classList.remove("hidden");

    loadReports();

  } else {

    alert("Incorrect employee credentials");

  }

}

function logout() {

  document.getElementById("citizenPage").classList.add("hidden");

  document.getElementById("employeePage").classList.add("hidden");

  document.getElementById("loginPage").classList.remove("hidden");

}

function showSection(id) {

  ["education", "report", "status", "schedule"].forEach(sec =>
    document.getElementById(sec).classList.add("hidden")
  );

  document.getElementById(id).classList.remove("hidden");

}

function showEmpSection(id) {

  ["empReports", "empLocation", "empSchedule"].forEach(sec =>
    document.getElementById(sec).classList.add("hidden")
  );

  document.getElementById(id).classList.remove("hidden");

}

function submitComplaint() {

  let text = document.getElementById("complaintText").value;

  let file = document.getElementById("complaintImage").files[0];

  let severity = document.getElementById("issueSeverity").value;

  if (!text || !file) {

    alert("Please provide complaint text and image.");

    return;

  }

  let reader = new FileReader();

  reader.onload = function(e) {

    const date = new Date();

    const report = {
      text,
      image: e.target.result,
      severity,
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString()
    };

    complaints.push(report);

    displaySubmittedReports();

    alert("Complaint submitted successfully!");

    document.getElementById("complaintText").value = "";

    document.getElementById("complaintImage").value = "";

  };

  reader.readAsDataURL(file);

}

function displaySubmittedReports() {

  const container = document.getElementById("submittedReports");

  container.innerHTML = "";

  complaints.forEach(rep => {

    container.innerHTML += `
      <div class="report-card">
        <b>${rep.date} ${rep.time}</b><br>
        <b>Severity:</b> ${rep.severity}<br>
        ${rep.text}<br>
        <img src="${rep.image}" alt="Complaint Image">
      </div>
    `;

  });

}

function loadReports() {

  const list = document.getElementById("reportList");

  list.innerHTML = "";

  complaints.forEach((rep, idx) => {

    list.innerHTML += `
      <div class="report-card">
        <b>Complaint ${idx + 1}</b><br>
        <b>Severity:</b> ${rep.severity}<br>
        ${rep.text}<br>
        <b>Date:</b> ${rep.date}
        <b>Time:</b> ${rep.time}<br>
        <img src="${rep.image}" alt="Complaint Image">
      </div>
    `;

  });

}

function generateSchedule() {

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const randomDay = days[Math.floor(Math.random() * days.length)];

  const date = new Date();

  date.setDate(date.getDate() + Math.floor(Math.random() * 7));

  document.getElementById("scheduleResult").innerText =
    `${randomDay}, ${date.toDateString()}`;

}

function generateEmpSchedule() {

  const date = new Date();

  const randomHour = Math.floor(Math.random() * 8) + 8;

  const randomMinutes = Math.floor(Math.random() * 60);

  const timeStr =
    `${randomHour}:${randomMinutes.toString().padStart(2, '0')} AM`;

  document.getElementById("empScheduleText").innerText =
    `Scheduled cleaning: ${date.toDateString()} at ${timeStr}`;

  showEmpSection('empSchedule');

}