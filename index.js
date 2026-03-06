window.addEventListener('load', function() {
  const fromPieChart = localStorage.getItem("fromPieChart");
  
  
  if (fromPieChart === "true") {
    const savedLevel = localStorage.getItem("level");
    const savedRemaining = localStorage.getItem("remaining");
    const savedUsage = localStorage.getItem("usage");
    const savedRainfall = localStorage.getItem("rainfall");
    
    
    if (savedLevel && savedRemaining && savedUsage && savedRainfall) {
      document.getElementById("levelInput").value = savedLevel;
      document.getElementById("waterLevel").innerText = savedLevel;
      document.getElementById("remaining").innerText = savedRemaining;
      document.getElementById("usage").innerText = savedUsage;
      document.getElementById("rainfall").innerText = savedRainfall;
      
      document.getElementById("fillBar").style.width = savedLevel + "%";
      document.getElementById("fillBar2").style.width = savedLevel + "%";
      
      const remainingPercent = (savedRemaining / 10000) * 100;
      document.getElementById("fillBar3").style.width = remainingPercent + "%";
      
      const rainfallPercent = Math.min((savedRainfall / 100) * 100, 100);
      document.getElementById("fillBar4").style.width = rainfallPercent + "%";
      
      const usagePercent = Math.min((savedUsage / 2000) * 100, 100);
      document.getElementById("fillBar5").style.width = usagePercent + "%";
    }
    
    localStorage.setItem("fromPieChart", "false");
  }
});
function calculate() {
  const level = Number(document.getElementById("levelInput").value);
  const totalCapacity = 10000;
  // current water
  const currentWater = (level / 100) * totalCapacity;
  const remainingCapacity = totalCapacity - currentWater;
//usage
  const usage = totalCapacity - remainingCapacity;
  // save level for next calculation
  localStorage.setItem("previousLevel", level);
  previousLevel = level;
  // rainfall simulation
  const rainfall = Math.floor(Math.random() * 50);
  // display values
  document.getElementById("waterLevel").innerText = level;
  document.getElementById("usage").innerText = usage.toFixed(0);
  document.getElementById("rainfall").innerText = rainfall;
  document.getElementById("remaining").innerText = remainingCapacity.toFixed(0);
  // progress bars
  document.getElementById("fillBar").style.width = level + "%";
  document.getElementById("fillBar2").style.width = level + "%";
  document.getElementById("fillBar3").style.width =
    (remainingCapacity / totalCapacity) * 100 + "%";
  document.getElementById("fillBar4").style.width =
    Math.min((rainfall / 100) * 100, 100) + "%";
  document.getElementById("fillBar5").style.width =
    Math.min((usage / 2000) * 100, 100) + "%";
  // alert
  const alertBox = document.getElementById("alertBox");
  alertBox.style.display = "block";
  if (level < 30) {
    alertBox.style.background = "#fee2e2";
    alertBox.style.color = "#991b1b";
    alertBox.innerText =
      "⚠️ Alert: Water level is low. Please conserve water.";
  } else {
    alertBox.style.background = "#dcfce7";
    alertBox.style.color = "#166534";
    alertBox.innerText = "✅ Water level is sufficient.";
  }
  saveReport(level, usage.toFixed(0), rainfall, remainingCapacity.toFixed(0));
}
function saveReport(level, usage, rainfall, remaining) {
  let reports = JSON.parse(localStorage.getItem("reports")) || [];
  reports.push({
    date: new Date().toLocaleString(),
    level: level,
    usage: usage,
    rainfall: rainfall,
    remaining: remaining
  });
  localStorage.setItem("reports", JSON.stringify(reports));
}
function goToTips() {
  window.location.href = "tips.html";
}
function logout(){
    window.location.href="login.html";
}



function openGraph() {
  localStorage.setItem("level", document.getElementById("levelInput").value);
  localStorage.setItem("usage", document.getElementById("usage").innerText);
  localStorage.setItem("rainfall", document.getElementById("rainfall").innerText);
  localStorage.setItem("remaining", document.getElementById("remaining").innerText);
  localStorage.setItem("fromPieChart", "true");
  window.location.href = "graph.html";
}
function downloadPDF() {
  const { jsPDF } = window.jspdf;
  // 🔒 Get values from page
  const level = document.getElementById("waterLevel").innerText;
  const remaining = document.getElementById("remaining").innerText;
  const usage = document.getElementById("usage").innerText;
  const rainfall = document.getElementById("rainfall").innerText;
  // ❌ VALIDATION: values नसतील तर STOP
  if (
    level === "" || level === "0" ||
    remaining === "" ||
    usage === "" ||
    rainfall === ""
  ) {
    alert("Please enter water values first, then download report.");
    return;
  }
  // ✅ PDF create
  const doc = new jsPDF();
  // Title
  doc.setFontSize(16);
  doc.text(
    "Community Rainwater Harvesting Report",
    20,
    20
  );
  // Content
  doc.setFontSize(12);
  doc.text("Total Tank Capacity : 10,000 Liters", 20, 35);
  doc.text("Water Level         : " + level + " %", 20, 45);
  doc.text("Remaining Capacity  : " + remaining + " Liters", 20, 55);
  doc.text("Water Usage         : " + usage + " Liters", 20, 65);
  doc.text("Rainfall Today      : " + rainfall + " mm", 20, 75);
  doc.text(
    "Date & Time         : " + new Date().toLocaleString(),
    20,
    90
  );
  // Footer
  doc.setFontSize(10);
  doc.text(
    "Generated by Water Monitoring System",
    20,
    110
  );
  // Save PDF
  doc.save("Water_Monitoring_Report.pdf");
}
