let form = document.getElementById("add-new-user-form");
let localUsers = JSON.parse(localStorage.getItem("userList")) || [];

let usercode = document.getElementById("user-code").value.trim();
let fullname = document.getElementById("fullname").value.trim();
let username = document.getElementById("username").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();
let role = document.getElementById("role").value;
let birthday = document.getElementById("dob").value;
let status = document.querySelector("input[name='status']:checked").value;
let description = document.querySelector(".description-text-input").value.trim();

// Ẩn toàn bộ lỗi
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

// Tạo userCode
function userCode() {
  let number = localUsers.length + 1;
  return "U" + String(number).padStart(3, "0");
}

// Gán user code khi vào trang
document.getElementById("user-code").value = userCode();

// Xử lý submit
form.addEventListener("submit", function (e) {
  e.preventDefault();
  hideAllErr();

  // Kiểm tra rỗng
  if (!fullname) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    alert("Họ và tên không được để trống");
    return;
  }

  if (!username) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    document.querySelector(".username-empty").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  if (!email) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    document.querySelector(".email-empty").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  if (!password) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    document.querySelector(".password-empty").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  // Regex email
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    document.querySelector(".email-error").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  // Password rules
  if (password.length < 8) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    document.querySelector(".password-min-length-error").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  if (!/\d/.test(password)) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    document.querySelector(".password-number-required-error").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    document.querySelector(".password-uppercase-lowercase-error").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  // Email tồn tại
  if (localUsers.find(u => u.email === email)) {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    document.querySelector(".email-exist").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  // Không phải admin thì không được add user
  if (role !== "admin") {
    document.getElementById("msg").classList.add("show");
    document.getElementById("add-error").classList.remove("hidden");
    document.querySelector(".role-not-admin").classList.remove("hidden");
    setTimeout(hideAllErr, 3000);
    return;
  }

  // Tạo user mới
  let newUser = {
    usercode,
    fullname,
    username,
    email,
    password,
    role,
    birthday,
    status,
    description
  };

  localUsers.push(newUser);
  localStorage.setItem("users", JSON.stringify(localUsers));

  // Hiện toast thành công
  document.getElementById("msg").classList.add("show");
  document.getElementById("add-toast").classList.remove("hidden");

  // Reset form
  document.getElementById("fullname").value = "";
  document.getElementById("username").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  document.getElementById("dob").value = "";
  document.querySelector(".description-text-input").value = "";
  document.getElementById("status-active").checked = true;
  document.getElementById("role").value = "admin";

  // Tạo user code mới
  document.getElementById("user-code").value = userCode();

  setTimeout(() => {
    document.getElementById("add-toast").classList.add("hidden");
    document.getElementById("msg").classList.remove("show");
    window.location.href = "dashboard.html";
  }, 2000);
});
