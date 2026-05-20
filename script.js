const inputBox = document.querySelector("#inputBox");
const list = document.querySelector("#list");

inputBox.addEventListener("keyup", function (event) {
  if (event.key === "Enter" && this.value.trim() !== "") {
    addItem(this.value.trim());
    this.value = "";
  }
});

function addItem(text) {
  const listItem = document.createElement("li");

  listItem.innerHTML = `<span class="task-text"></span><i aria-hidden="true"></i>`;
  listItem.querySelector(".task-text").textContent = text;

  listItem.addEventListener("click", function () {
    this.classList.toggle("done");
  });

  const delBtn = listItem.querySelector("i");
  delBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    listItem.remove();
  });

  list.appendChild(listItem);
}

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("todoTheme");

if (savedTheme === "dark") document.body.classList.add("dark-theme");

themeToggle.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("todoTheme", isDark ? "dark" : "light");
});
