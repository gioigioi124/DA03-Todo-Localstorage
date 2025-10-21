// fetchData trả về một promise (lời hứa trong tương lai) gồm res là response (Pending...) và data là nội dung
// dùng async để khai báo bất đồng bộ
// await để chờ data cho dữ liệu chạy xong mới bắt đầu lấy
const fetchData = async () => {
  const res = await fetch(`http://localhost:8000/users`);
  const data = await res.json();
  // tiếp tục làm việc với data là một mảng chứa các object
  const bodyTableElement = document.querySelector("#users tbody");
  // thêm row vào table
  for (let i = 0; i < data.length; i++) {
    const rowElement = document.createElement("tr");
    rowElement.innerHTML = `<td>${data[i].id}</td> <td>${data[i].name}</td> <td>${data[i].email}</td>`;
    bodyTableElement.append(rowElement);
  }
};
fetchData();
