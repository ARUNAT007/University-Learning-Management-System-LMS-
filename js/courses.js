document.addEventListener("DOMContentLoaded", () => {
  const courses = [
    {
      title: "Frontend Development",
      description: "HTML, CSS, JavaScript",
      pending: 0,
      status: "Completed"
    },
    {
      title: "Backend Development",
      description: "Node.js, API Design",
      pending: 1,
      status: "Active"
    },
    {
      title: "DevOps",
      description: "CI/CD, Docker, K8s",
      pending: 0,
      status: "Pending"
    },
    {
      title: "React Native",
      description: "Mobile Development",
      pending: 0,
      status: "Pending"
    }
  ];
  const container = document.getElementById("coursesContainer");
  courses.forEach((course, index) => {
    const card = document.createElement("div");
    card.className = "course-card-numbered";
    card.innerHTML = `
      <div class="course-left">
        <div class="course-number">${index + 1}</div>
        <div class="course-info">
          <h3>${course.title}</h3>
          <p>${course.description}</p>
        </div>
      </div>
      <div class="course-right">
        <span class="course-status ${course.status.toLowerCase()}">
          ${course.status}
        </span>
        <span class="task-pill">${course.pending} Pending Tasks</span>
        <span class="arrow">&gt;</span>
      </div>
    `;
    container.appendChild(card);
  });
});