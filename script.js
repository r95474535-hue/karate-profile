
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".navigation button");
    const pages = document.querySelectorAll(".page");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const pageId = button.getAttribute("data-page");

            pages.forEach((page) => {
                page.classList.remove("active-page");
            });

            buttons.forEach((item) => {
                item.classList.remove("active");
            });

            const target = document.getElementById(pageId);

            if (target) {
                target.classList.add("active-page");
                button.classList.add("active");
            }
        });
    });

    const saveButton = document.getElementById("saveResult");

    saveButton.addEventListener("click", () => {
        const name = document.getElementById("eventName").value.trim();
        const place = document.getElementById("eventPlace").value.trim();
        const result = document.getElementById("eventResult").value;

        if (!name || !place) {
            alert("Заполни название и место проведения.");
            return;
        }

        const item = document.createElement("p");
        item.textContent = `${result}: ${name}, ${place}`;

        document.getElementById("savedResults").appendChild(item);

        document.getElementById("eventName").value = "";
        document.getElementById("eventPlace").value = "";

        alert("Результат добавлен!");
    });
});
