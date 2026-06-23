let form = document.getElementById("sign-up-form");
let localUser = JSON.parse(localStorage.getItem("userList")) || [];

// Ẩn toàn bộ lỗi
function hideAllErr() {
  document.getElementById("msg").classList.remove("show");

  document.getElementById("sign-up-validation").classList.add("hidden");
  document.getElementById("sign-up-error").classList.add("hidden");

  document.querySelectorAll("#sign-up-validation p").forEach(el => {
    el.classList.add("hidden");
  });

  document.querySelectorAll("#sign-up-error > div").forEach(el => {
    el.classList.add("hidden");
  });
}

// Tạo userCode
function userCode() {
  let number = localUser.length + 1;
  return "U" + String(number).padStart(3, "0");
}

// Xử lý submit
form.addEventListener("submit", function (e) {
  e.preventDefault();
  hideAllErr();

  let email = document.getElementById("email").value.trim();
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  // Kiểm tra rỗng
  if (!email) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("sign-up-validation").classList.remove("hidden");
    document.querySelector(".email-cannot-blank").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  if (!username) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("sign-up-validation").classList.remove("hidden");
    document.querySelector(".username-cannot-blank").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  if (!password) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("sign-up-validation").classList.remove("hidden");
    document.querySelector(".password-cannot-blank").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  // Regex email
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("sign-up-error").classList.remove("hidden");
    document.querySelector(".email-error").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  // Password rules
  if (password.length < 8) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("sign-up-error").classList.remove("hidden");
    document.querySelector(".password-min-length-error").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  if (!/\d/.test(password)) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("sign-up-error").classList.remove("hidden");
    document.querySelector(".password-number-required-error").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("sign-up-error").classList.remove("hidden");
    document.querySelector(".password-uppercase-lowercase-error").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  // Email tồn tại
  if (localUser.find(u => u.email === email)) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("sign-up-error").classList.remove("hidden");
    document.querySelector(".email-exist").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  // Tạo user mới
  let newUser = {
    usercode: userCode(),
    username,
    email,
    password
  };

  localUser.push(newUser);
  localStorage.setItem("users", JSON.stringify(localUser));

  // Hiện toast thành công
  document.getElementById("msg").classList.add("show");
  document.getElementById("sign-up-toast").classList.remove("hidden");

  // Reset input
  document.getElementById("email").value = "";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";

  setTimeout(() => {
    document.getElementById("sign-up-toast").classList.add("hidden");
    window.location.href = "sign-in.html";
  }, 2000);
});
