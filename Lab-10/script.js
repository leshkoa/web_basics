
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Світла тема";
    } else {
        themeBtn.textContent = "Темна тема";
    }
});

const buttons = document.querySelectorAll(".want");
const count = document.getElementById("count");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        button.classList.toggle("added");

        if (button.classList.contains("added")) {
            button.textContent = "У списку";
        } else {
            button.textContent = "Хочу прочитати";
        }

        count.textContent = document.querySelectorAll(".added").length;
    });
});

const form = document.getElementById("form");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const name = document.getElementById("name").value.trim();
    const text = document.getElementById("text").value.trim();

    if (name === "" || text === "") {
        message.textContent = "Заповніть усі поля!";
    } else {
        message.textContent = "Дякую за відгук, " + name + "!";
        form.reset();
    }
});