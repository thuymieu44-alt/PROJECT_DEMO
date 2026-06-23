let users = JSON.parse(localStorage.getItem("userList"));
console.log(users)
localStorage.setItem("users", JSON.stringify(users));

let form = document.getElementById("add-new-user-form");
let inputFullName= document.getElementById("fullname");
let inputName = document.getElementById("username");
let inputEmail = document.getElementById("email");
let inputPass = document.getElementById("password");
let inputRole = document.getElementById("role");
let inputDob = document.getElementById("dob");
let inputDesc = document.querySelector(".description-text-input");

function hideAllErr() {
  // Ẩn toàn bộ khối msg
  document.getElementById("msg").classList.remove("show");

  // Ẩn khối add-error
  document.getElementById("add-error").style.display = "none";

  // Ẩn tất cả lỗi con
  document.querySelectorAll("#add-error > div").forEach(el => {
    el.style.display = "none";
  });
}

