let users = JSON.parse(localStorage.getItem('userList'));
// console.log(users);

// Nếu phần tử là mảng thì tách ra (mảng trong mảng)
if (Array.isArray(users[0])) {
    users = [...users[0], ...users.slice(1)];

}
localStorage.setItem("users", JSON.stringify(users));

// Hiển thị dữ liệu
function renderUsers(usersToRender = users) {
    let tBody = document.getElementById("table-body");
    tBody.innerHTML = "";
    usersToRender.forEach((e) => {
        let tr = document.createElement('tr')
        tr.innerHTML = `<td>${e.usercode}</td>
        <td>${e.username}</td>
        <td>${e.email}</td>
        <td>${e.role}</td>
        <td>${e.birthday}</td>
        <td>${e.status}</td>
        <td>${e.description}</td>
        <td>
        <button class="delete-btn" id="${e.usercode}">Delete</button>
        <span><button class="edit-btn" id="${e.usercode}">Edit</button></span>
    </td>`;
        tBody.appendChild(tr);
        // console.log(tBody)
    });
}
renderUsers()

// Tìm kiếm theo tên
document.getElementById("search-box").addEventListener("input", function () {
    let keyword = this.value.toLowerCase().trim();
    // Lọc user theo ký tự trùng
    let result = users.filter(u =>
        u.username.toLowerCase().includes(keyword)
    );

    // Nếu không tìm thấy user nào
    if (result.length === 0) {
        alert("User không tồn tại");
        return;
    }

    // Render kết quả
    renderUsers(result);
});

// CSS cho button
document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.style.backgroundColor = "red";
    btn.style.color = "white";
    btn.style.border = "1px solid white"
});

document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.style.backgroundColor = "yellow";
    btn.style.marginTop = "10px";
    btn.style.border = "1px solid white"
});

// Thêm sự kiện cho button
let tBody = document.getElementById("table-body");

tBody.addEventListener("click", function (e) {

    // DELETE
    if (e.target.classList.contains("delete-btn")) {

        let deleteID = e.target.id;

        let delIndex = users.findIndex(user => user.usercode === deleteID);

        if (delIndex !== -1) {
            users.splice(delIndex, 1);
            localStorage.setItem("users", JSON.stringify(users));
            renderUsers();
        }
    }

    // EDIT
    if (e.target.classList.contains("edit-btn")) {

        let editId = e.target.id;

        localStorage.setItem("editId", editId);

        window.location.href = "edit-user.html";
    }
});
