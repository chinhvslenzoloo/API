// HTML-ээс button-оо барьж авна
const btn = document.getElementById("btn");

// HTML-ээс ul list-ээ барьж авна
const list = document.getElementById("list");

// Button дарахад ажиллах event
btn.addEventListener("click", () => {
  // fetch → сервер / API руу request явуулж байна
  fetch("https://jsonplaceholder.typicode.com/posts")
    // response = серверээс ирсэн хариу
    .then((response) => {
      // JSON өгөгдөл болгож хувиргаж байна
      return response.json();
    })

    // data = бодит дата (array)
    .then((data) => {
      // Хуучин list-ийг цэвэрлэж байна
      list.innerHTML = "";

      // эхний 5 постыг давталт хийж гаргана
      data.slice(0, 10).forEach((post) => {
        // HTML-д li нэмэж байна
        list.innerHTML += `<li>${post.title} ${post.body}</li>`;
      });
    });
});
