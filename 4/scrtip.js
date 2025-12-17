const loading = document.getElementById("loading");
const userList = document.getElementById("userList");

async function getUsers() {
  // 1️⃣ Дата ирэхээс өмнө Loading харуулна
  loading.style.display = "block";

  try {
    // 2️⃣ API руу хүсэлт явуулна
    const res = await fetch(
      "https://api.mockaroo.com/api/399dc950?count=1000&key=e9a2c6d0"
    );

    // 3️⃣ Серверээс алдаа ирвэл алдаа шиднэ
    if (!res.ok) throw new Error("API алдаа");

    // 4️⃣ JSON өгөгдлийг JavaScript объект руу хөрвүүлнэ
    const data = await res.json();

    // 5️⃣ Эхний 10 хэрэглэгчийг авч байна
    const firstTen = data.slice(0, 10);

    // 6️⃣ HTML-д харуулах
    userList.innerHTML = firstTen
      .map(
        (user) =>
          `<li>${user.company} ${user.last_name}  ${user.gender} (${user.email})</li>`
      )
      .join("");
  } catch (error) {
    // 7️⃣ Алдаа гарвал консолд харуулна
    console.error("Алдаа:", error);
  } finally {
    // 8️⃣ Дата ирсэний дараа Loading нуух
    loading.style.display = "none";
  }
}

// Функцыг дуудаж ажилуулна
getUsers();
