

document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginCTA");
  const signupBtn = document.getElementById("signupCTA");

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      window.location.href = "/login";
    });
  }

  if (signupBtn) {
    signupBtn.addEventListener("click", () => {
      window.location.href = "/signup";
    });
  }
});
