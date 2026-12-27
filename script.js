
// Начальное значение и ограничения

let count = Number(localStorage.getItem("count") ?? 0);
const MIN = -20;
const MAX = 20;

// Получаем элементы из HTML
const display = document.getElementById("count");
const minus = document.getElementById("minus");
const plus = document.getElementById("plus");
const reset = document.getElementById("reset");

// Обновляем внешний вид
function update() {
    display.textContent = count;

    if (count < 0) {
        display.style.color = "#ef4444";
    } else if (count > 0) {
        display.style.color = "#22c55e";
    } else {
        display.style.color = "white";
    }

    minus.disabled = count <= MIN;
    plus.disabled = count >= MAX;
    reset.disabled = count === 0;
    localStorage.setItem("count", count);

}

// Нажатие левой кнопки
minus.addEventListener("click", () => {
    if (count > MIN) {
        count-=2;
        update();
    }
});

// Нажатие правой кнопки
plus.addEventListener("click", () => {
    if (count < MAX) {
        count+=2;
        update();
    }
});

reset.addEventListener("click", () => {
    count = 0;
    update();
});

// Первоначальное обновление
update();
