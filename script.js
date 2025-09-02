// ========== INSCRIPTION ==========
document.getElementById("registerForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (localStorage.getItem("user_" + username)) {
    alert("Ce nom d'utilisateur est déjà utilisé !");
    return;
  }

  localStorage.setItem("user_" + username, password);
  alert("Inscription réussie !");
  window.location.href = "login.html";
});

// ========== CONNEXION ==========
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;

  const storedPassword = localStorage.getItem("user_" + username);
  if (storedPassword === password) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "dashboard.html";
  } else {
    alert("Nom d'utilisateur ou mot de passe incorrect");
  }
});

// ========== AFFICHAGE UTILISATEUR SUR DASHBOARD ==========
if (window.location.pathname.includes("dashboard.html")) {
  const user = localStorage.getItem("loggedInUser");
  if (!user) {
    window.location.href = "login.html";
  } else {
    document.getElementById("userDisplay").textContent = user;
  }
}

// ========== DÉCONNEXION ==========
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

// ========== VOIR UTILISATEURS ==========
if (window.location.pathname.includes("users.html")) {
  const userList = document.getElementById("userList");

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith("user_")) {
      const username = key.replace("user_", "");
      const password = localStorage.getItem(key);

      const li = document.createElement("li");
      li.textContent = Nom : ${username} | Mot de passe : ${password};
      userList.appendChild(li);
    }
  }
}
// === Affichage de la liste des utilisateurs dans liste.html ===
if (window.location.pathname.includes("liste.html")) {
  const liste = document.getElementById("listeUtilisateurs");

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    if (key.startsWith("user_")) {
      const username = key.replace("user_", "");
      const password = localStorage.getItem(key);

      const li = document.createElement("li");
      li.textContent = Nom d'utilisateur : ${username} | Mot de passe : ${password};
      liste.appendChild(li);
    }
  }
}