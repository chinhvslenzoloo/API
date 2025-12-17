// HTML дээрх button элементийг ID-аар нь авч байна
const button = document.getElementById("loadBtn");

// Post-ууд харагдах div-ийг авч байна
const postsDiv = document.getElementById("posts");

// Алдаа гарвал текст харуулах p таг
const errorText = document.getElementById("error");

// Button дээр click хийхийг сонсож байна
button.addEventListener("click", () => {
  // Өмнөх post-уудыг цэвэрлэж байна
  postsDiv.innerHTML = "";

  // Өмнөх алдааны текстийг арилгаж байна
  errorText.textContent = "";

  // API руу хүсэлт илгээж байна
  fetch("https://jsonplaceholder.typicode.com/posts")
    // Серверээс ирсэн хариуг шалгаж байна
    .then((response) => {
      // Хэрвээ статус код 200-299 биш бол алдаа шиднэ
      if (!response.ok) {
        throw new Error("Серверээс алдаа ирлээ");
      }

      // Амжилттай бол JSON өгөгдөл болгоно
      return response.json();
    })

    // JSON өгөгдөл амжилттай ирвэл
    .then((data) => {
      // Эхний 5 post-ыг авч давталт хийж байна
      data.slice(0, 5).forEach((post) => {
        // Шинэ div элемент үүсгэж байна
        const div = document.createElement("div");

        // class нэр өгч байна
        div.className = "post";

        // Post-ийн title, body-г HTML хэлбэрээр оруулж байна
        div.innerHTML = `
          <h3>${post.title}</h3>
          <p>${post.body}</p>
        `;

        // Үүсгэсэн div-ийг postsDiv дотор нэмэж байна
        postsDiv.appendChild(div);
      });
    })

    // Fetch явцад алдаа гарвал энд барьж авна
    .catch((error) => {
      // Алдааны мессежийг хэрэглэгчид харуулна
      errorText.textContent = "Алдаа: " + error.message;
    });
});
