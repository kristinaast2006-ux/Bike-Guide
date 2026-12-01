document.getElementById('buildBtn').addEventListener('click', function() {
    const distance = parseFloat(document.getElementById('distance').value);
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');

    // Валидация (из ЛР5)
    if (isNaN(distance) || distance <= 0) {
        alert("Ошибка: Дистанция должна быть больше 0 км.");
        return;
    }
    if (distance > 150) {
        alert("Ошибка: Максимальная дистанция 150 км (согласно ТЗ).");
        return;
    }

    // Имитация расчета калорий (как в ЛР4)
    const weight = 70; 
    const speed = 15; 
    const hours = distance / speed;
    const calories = Math.round(6.8 * weight * hours);

    resultText.innerHTML = `Дистанция: <b>${distance} км</b><br>Ожидаемый расход: <b>~${calories} ккал</b>`;
    resultBox.classList.remove('hidden');
});
