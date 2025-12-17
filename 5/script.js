const apiURL = "https://api.mockaroo.com/api/399dc950?count=1000&key=e9a2c6d0";
const tableBody = document.getElementById("userTableBody");

fetch(apiURL)
  .then((response) => {
    if (!response.ok) throw new Error("API алдаа гарлаа");
    return response.json();
  })
  .then((data) => {
    // 1000 мөрийг table-д нэмэх
    data.forEach((user) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
            <td>${user.id}</td>
            <td>${user.company}</td>
            <td>${user.last_name}</td>
            <td>${user.email}</td>
            <td>${user.gender}</td>
            <td>${user.ip_address}</td>
          `;
      tableBody.appendChild(tr);
    });
  })
  .catch((error) => console.error(error));
