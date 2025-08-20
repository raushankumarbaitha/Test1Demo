// Floating bubbles effect
for (let i = 0; i < 15; i++) {
  let bubble = document.createElement("div");
  bubble.classList.add("bubble");
  document.body.appendChild(bubble);
  let size = Math.random() * 40 + 10;
  bubble.style.width = size + "px";
  bubble.style.height = size + "px";
  bubble.style.left = Math.random() * window.innerWidth + "px";
  bubble.style.animationDuration = (Math.random() * 5 + 5) + "s";
}

// Simple login validation
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "" || pass === "") {
    alert("⚠️ Please fill in all fields!");
  } else if (user === "admin" && pass === "1234") {
    alert("✅ Login Successful!");
  } else {
    alert("❌ Invalid Credentials!");
  }
}
