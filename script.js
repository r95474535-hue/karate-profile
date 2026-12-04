
document.addEventListener("DOMContentLoaded", () => {
    // Навигация между разделами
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

    // Сохранение результатов
    const saveButton = document.getElementById("saveResult");
    const resultsContainer = document.getElementById("savedResults");

    const STORAGE_KEY = "karateProfileResults";

    function getResults() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            const results = saved ? JSON.parse(saved) : [];
            return Array.isArray(results) ? results : [];
        } catch (error) {
            console.error("Ошибка чтения результатов:", error);
            return [];
        }
    }

    function renderResults() {
        const results = getResults();
        resultsContainer.innerHTML = "";

        results.forEach((result) => {
            const item = document.createElement("p");
            item.textContent = `${result.result}: ${result.name}, ${result.place}`;
            resultsContainer.appendChild(item);
        });
    }

    if (saveButton && resultsContainer) {
        // Показываем ранее сохранённые результаты
        renderResults();

        saveButton.addEventListener("click", () => {
            const name = document.getElementById("eventName").value.trim();
            const place = document.getElementById("eventPlace").value.trim();
            const result = document.getElementById("eventResult").value;

            if (!name || !place) {
                alert("Заполни название и место проведения.");
                return;
            }

            const results = getResults();

            results.push({
                name: name,
                place: place,
                result: result
            });

            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
            } catch (error) {
                alert("Не удалось сохранить результат в браузере.");
                console.error(error);
                return;
            }

            renderResults();

            document.getElementById("eventName").value = "";
            document.getElementById("eventPlace").value = "";

            alert("Результат успешно сохранён!");
        });
    }
});
