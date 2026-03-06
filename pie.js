const canvas = document.getElementById("pieChart");
const ctx = canvas.getContext("2d");

const totalCapacity = 10000;

// 🔐 READ ONLY
const level = Number(localStorage.getItem("level"));
const remaining = Number(localStorage.getItem("remaining"));
const usage = Number(localStorage.getItem("usage"));

// ❌ Direct open protection
if (isNaN(level) || isNaN(remaining) || isNaN(usage)) {
  alert("Please enter values first");
  window.location.href = "index.html";
}

// ANGLES
const usedAngle = (usage / totalCapacity) * 2 * Math.PI;

// DRAW
ctx.clearRect(0, 0, canvas.width, canvas.height);

ctx.beginPath();
ctx.moveTo(150, 150);
ctx.arc(150, 150, 120, 0, usedAngle);
ctx.fillStyle = "#ef4444";
ctx.fill();

ctx.beginPath();
ctx.moveTo(150, 150);
ctx.arc(150, 150, 120, usedAngle, 2 * Math.PI);
ctx.fillStyle = "#22c55e";
ctx.fill();

// LEGEND
document.getElementById("legend").innerHTML = `
⬤ Used Water: ${usage} L<br>
⬤ Remaining Water: ${remaining} L
`;

function goBack() {
  window.location.href = "index.html";
}
