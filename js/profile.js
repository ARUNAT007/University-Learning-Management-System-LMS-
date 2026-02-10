document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("editProfile");
  const inputs = document.querySelectorAll(".profile input");
  let edit = false;
  btn.addEventListener("click", () => {
    edit = !edit;
    inputs.forEach(input => {
      input.readOnly = !edit;
    });
    btn.textContent = edit ? "Save Profile" : "Edit Profile";
    if (!edit) {
      alert("Profile updated successfully!");
    }
  });
});
