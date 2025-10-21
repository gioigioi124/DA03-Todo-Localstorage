// thêm dữ liệu vào dòng vừa tạo
let localValue = localStorage.getItem("todoList");
let infoObject = JSON.parse(localValue); // chuyển chuỗi thành mảng
if (infoObject) {
  infoObject.forEach((element, index) => {
    // truyền dữ liệu sang Table
    const tbodyElement = document.querySelector("#todoTable tbody");
    // tạo một dòng để chứa nội dung
    const addRowElement = document.createElement("tr");
    addRowElement.innerHTML = `
    <td>${element.id}</td>
    <td>${element.name}</td>
    <td><button type="button" class="btnDelete">Delete</button></td>
    `;
    tbodyElement.append(addRowElement);
  });
}

// gán sự kiện cho btnDelete
const btnDelete = document.querySelectorAll(".btnDelete");
btnDelete.forEach((btn) => {
  btn.addEventListener("click", () => {
    //xóa lấy dòng chứa nút
    const row = btn.closest(`tr`);
    row.remove();
    // lấy id chứa trong cột đầu tiên
    const idCell = row.querySelector("td:first-child").textContent;
    // xóa trong infoObject (2 cách)
    // for (let index = 0; index < infoObject.length; index++) {
    //   if (infoObject[index].id == idCell) {
    //     infoObject.splice(index, 1);
    //   }
    // }
    // localStorage.setItem("todoList", JSON.stringify(infoObject));
    const leftObject = infoObject.filter((item) => item.id != idCell);
    localStorage.setItem("todoList", JSON.stringify(leftObject));
  });
});
