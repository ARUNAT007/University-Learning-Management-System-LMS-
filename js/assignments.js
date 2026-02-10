document.addEventListener("DOMContentLoaded", () => {
  const assignments = [
    { title: "HTML Mini Project", status: "Pending" },
    { title: "JavaScript Quiz", status: "Submitted" },
    { title: "CSS Layout Task", status: "Pending" }
  ];
  const container = document.getElementById("assignmentsContainer");
  container.innerHTML = ""; 
  assignments.forEach((item) => {
    const card = document.createElement("div");
    card.className = "assignment-card";
    card.innerHTML = `
      <div class="assignment-left">
        <h4>${item.title}</h4>
      </div>
      <div class="assignment-right">
        <span class="status ${item.status.toLowerCase()}">
          ${item.status}
        </span>
        ${
          item.status === "Pending"
            ? `<button class="submit-btn">Submit</button>`
            : ""
        }
      </div>
    `;
    const submitBtn = card.querySelector(".submit-btn");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        submitBtn.remove();
        const status = card.querySelector(".status");
        status.textContent = "Submitted",alert("Assignment Submitted Successfully!");
        status.className = "status submitted";
      });
    }
    container.appendChild(card);
  });
  
    
});