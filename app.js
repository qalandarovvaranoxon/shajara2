document.addEventListener("DOMContentLoaded", function () {

    // Oila ma’lumotlari (bola -> ota)
    const family = [
        { name: "Xolmuhammad", parent: null },
        { name: "Jumaniyoz", parent: "Xolmuhammad" },
        { name: " Xolmuhammadov Muhammad Sharif", parent: "Jumaniyoz" },
        { name: "Jumaniyozov Qalandar", parent: "Xolmuhammadov Muhammad Sharif" },
        { name: "Jumaiyozov Azizbek", parent: "Jumaniyozov Qalandar" },
        { name: "Qalandarov Foziljon", parent: "Jumaniyozov Azizbek" }
    ];

    const tree = document.getElementById("tree");
    const result = document.getElementById("result");
    const input = document.getElementById("nameInput");

    // Shajarani chizish
    function renderTree() {
        tree.innerHTML = "";

        family.forEach((person, index) => {
            const div = document.createElement("div");
            div.className = "box";
            div.setAttribute("data-name", person.name);
            div.textContent = (index + 1) + ". " + person.name;
            tree.appendChild(div);
        });
    }

    // Highlightni tozalash
    function clearHighlight() {
        const boxes = document.querySelectorAll(".box");
        boxes.forEach(box => box.classList.remove("highlight"));
    }

    // Qidirish funksiyasi (global bo‘lishi uchun window.ga biriktiramiz)
    window.searchPerson = function () {
        clearHighlight();

        const value = input.value.trim().toUpperCase();

        if (value === "") {
            result.textContent = "";
            return;
        }

        const index = family.findIndex(p => p.name === value);

        if (index === -1) {
            result.textContent = "❌ Bunday inson mavjud emas";
            result.style.color = "red";
            return;
        }

        const person = family[index];
        const order = index + 1;

        let text = "✅ " + person.name + " topildi. O‘rni: " + order;

        if (person.parent) {
            text += ". Otasi: " + person.parent;
        } else {
            text += ". Otasi yo‘q (eng katta avlod)";
        }

        result.textContent = text;
        result.style.color = "green";

        // O‘zi highlight
        const personBox = document.querySelector(
            '.box[data-name="' + person.name + '"]'
        );
        if (personBox) personBox.classList.add("highlight");

        // Otasini highlight
        if (person.parent) {
            const parentBox = document.querySelector(
                '.box[data-name="' + person.parent + '"]'
            );
            if (parentBox) parentBox.classList.add("highlight");
        }
    };

    // Boshlang‘ich chizish
    renderTree();

});