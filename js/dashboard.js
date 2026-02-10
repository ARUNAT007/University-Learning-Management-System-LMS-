const data = [
  { label: "Courses", value: 5 },
  { label: "Assignments", value: 3 },
  { label: "Attendance", value: "90%" },
  { label: "GPA", value: 8.4 }
];
const container = document.getElementById("dashboardCards");
data.forEach(item => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `<h3>${item.value}</h3><p>${item.label}</p>`;
  container.appendChild(div);
});
