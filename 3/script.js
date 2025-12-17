const button = document.getElementById("sendBtn");

// Товч дарахад ажиллах үйлдэл
button.addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/posts", {
    // Ямар төрлийн request вэ
    method: "POST",

    // Ямар форматтай дата явуулж байгаагаа заана
    headers: {
      "Content-Type": "application/json",
    },

    // Сервер рүү илгээж буй өгөгдөл
    body: JSON.stringify({
      title: "Hello",
      body: "This is my post",
      userId: 1,
    }),
  })
    // Серверээс ирсэн хариуг JSON болгож байна
    .then((response) => response.json())

    // Амжилттай ирсэн датаг консольд хэвлэнэ
    .then((data) => {
      console.log("Илгээгдсэн дата:", data);
    });
});
