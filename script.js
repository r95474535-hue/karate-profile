
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".navigation button");
    const pages = document.querySelectorAll(".page");

    // Переключение разделов
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const pageId = button.getAttribute("data-page");

            pages.forEach(page => page.classList.remove("active-page"));
            buttons.forEach(item => item.classList.remove("active"));

            const target = document.getElementById(pageId);

            if (target) {
                target.classList.add("active-page");
                button.classList.add("active");
            }
        });
    });

    const saveButton = document.getElementById("saveResult");
    const nameInput = document.getElementById("eventName");
    const placeInput = document.getElementById("eventPlace");
    const resultInput = document.getElementById("eventResult");
    const achievementResults = document.getElementById("achievementResults");

    const STORAGE_KEY = "karateProfileResults";

    function getResults() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    }

    function renderResults() {
        achievementResults.innerHTML = "";

        const results = getResults();

        results.forEach(result => {
            const item = document.createElement("p");

            item.classList.add("result");

            if (result.result === "1-е место") {
                item.classList.add("gold-text");
                item.textContent = "🥇 " + result.result + ": " + result.name + " — " + result.place;
            } else if (result.result === "2-е место") {
                item.classList.add("silver-text");
                item.textContent = "🥈 " + result.result + ": " + result.name + " — " + result.place;
            } else if (result.result === "3-е место") {
                item.classList.add("bronze-text");
                item.textContent = "🥉 " + result.result + ": " + result.name + " — " + result.place;
            } else {
                item.textContent = result.result + ": " + result.name + " — " + result.place;
            }

            achievementResults.appendChild(item);
        });
    }

    renderResults();

    if (saveButton) {
        saveButton.addEventListener("click", () => {
            const name = nameInput.value.trim();
            const place = placeInput.value.trim();
            const result = resultInput.value;

            if (!name || !place) {
                alert("Заполни название и место проведения.");
                return;
            }

            const results = getResults();

            results.push({ name, place, result });

            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
            } catch {
                alert("Не удалось сохранить результат.");
                return;
            }

            renderResults();

            nameInput.value = "";
            placeInput.value = "";

            alert("Достижение добавлено!");
        });
    }
});
