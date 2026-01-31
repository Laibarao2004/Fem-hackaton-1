/* ===== PAGE CONTROL ===== */
function hideAll() {
  document.getElementById("signupPage").classList.add("hidden");
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("resumeForm").classList.add("hidden");
  document.getElementById("resumeListPage").classList.add("hidden");
}

function showLogin() {
  hideAll();
  document.getElementById("loginPage").classList.remove("hidden");
}

function showDashboard() {
  hideAll();
  document.getElementById("dashboard").classList.remove("hidden");
}

function showResumeForm() {
  hideAll();
  document.getElementById("resumeForm").classList.remove("hidden");
}

function showResumes() {
  hideAll();
  document.getElementById("resumeListPage").classList.remove("hidden");
  loadResumes();
}

/* ===== SIGNUP ===== */
function signup() {
  let name = sName.value;
  let email = sEmail.value;
  let pass = sPass.value;
  let cpass = sCPass.value;

  if (!name || !email || !pass || !cpass) {
    alert("All fields are required");
    return;
  }

  if (pass !== cpass) {
    alert("Passwords do not match");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.email === email)) {
    alert("Email already exists");
    return;
  }

  users.push({ name, email, pass });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful");
  showLogin();
}

/* ===== LOGIN ===== */
function login() {
  let email = lEmail.value;
  let pass = lPass.value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email === email && u.pass === pass);

  if (!user) {
    alert("Invalid Email or Password");
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(user));
  showDashboard();
}

/* ===== LOGOUT ===== */
function logout() {
  localStorage.removeItem("loggedInUser");
  showLogin();
}

/* ===== SAVE RESUME ===== */
function saveResume() {
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  let resumes = JSON.parse(localStorage.getItem("resumes")) || [];

  resumes.push({
    id: Date.now(),
    email: user.email,
    name: rName.value,
    summary: rSummary.value,
    education: rEducation.value,
    experience: rExperience.value,
    skills: rSkills.value,
    languages: rLanguages.value
  });

  localStorage.setItem("resumes", JSON.stringify(resumes));
  alert("Resume saved");
  showDashboard();
}

/* ===== LOAD RESUMES ===== */
function loadResumes() {
  resumeList.innerHTML = "";
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  let resumes = JSON.parse(localStorage.getItem("resumes")) || [];

  resumes.filter(r => r.email === user.email).forEach(r => {
    resumeList.innerHTML += `
      <div class="card p-3 mb-2">
        <h5>${r.name}</h5>
        <p>${r.summary}</p>
        <button class="btn btn-danger btn-sm" onclick="deleteResume(${r.id})">
          Delete
        </button>
      </div>
    `;
  });
}

/* ===== DELETE RESUME ===== */
function deleteResume(id) {
  let resumes = JSON.parse(localStorage.getItem("resumes")) || [];
  resumes = resumes.filter(r => r.id !== id);
  localStorage.setItem("resumes", JSON.stringify(resumes));
  loadResumes();
}

/* ===== DEFAULT ===== */
document.addEventListener("DOMContentLoaded", () => {
  hideAll();
  document.getElementById("signupPage").classList.remove("hidden");
});