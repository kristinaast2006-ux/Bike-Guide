// Переключение вкладок
function showTab(tabName) {
    // Убираем активный класс у всех кнопок
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(btn => btn.classList.remove('active'));

    // Скрываем обе секции
    document.getElementById('route-section').classList.add('hidden');
    document.getElementById('checkin-section').classList.add('hidden');

    // Показываем нужную секцию и делаем кнопку активной
    if (tabName === 'route') {
        document.getElementById('route-section').classList.remove('hidden');
        tabs[0].classList.add('active');
    } else {
        document.getElementById('checkin-section').classList.remove('hidden');
        tabs[1].classList.add('active');
    }
}

// --- ЛОГИКА МАРШРУТА (Тесты 1, 2, 3) ---
const distanceInput = document.getElementById('distance');
const buildBtn = document.getElementById('buildBtn');

// Тест 3: Динамическая проверка (красная рамка и блокировка кнопки)
distanceInput.addEventListener('input', function() {
    const val = parseFloat(this.value);
    if (val < 0) {
        this.classList.add('error');
        buildBtn.disabled = true;
    } else {
        this.classList.remove('error');
        buildBtn.disabled = false;
    }
});

buildBtn.addEventListener('click', function() {
    const distance = parseFloat(distanceInput.value);
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');

    if (isNaN(distance) || distance <= 0) {
        alert("Ошибка: Введите положительное число.");
        return;
    }

    // Тест 2: Граничное значение (больше 150)
    if (distance > 150) {
        alert("Ошибка: Максимальная дистанция 150 км (согласно ТЗ).");
        return;
    }
    
    // Тест 1: Успешное построение
    const calories = Math.round(6.8 * 70 * (distance / 15)); 
    resultText.innerHTML = `Дистанция: <b>${distance} км</b><br>Ожидаемый расход: <b>~${calories} ккал</b>`;
    resultBox.classList.remove('hidden');
});


// --- ЛОГИКА SMART CHECK-IN (Тесты 4, 5) ---
document.getElementById('confirmBtn').addEventListener('click', function() {
    const isGpsOn = document.getElementById('gpsToggle').checked;
    const distance = parseFloat(document.getElementById('checkinDist').value);
    const timeLeft = parseFloat(document.getElementById('checkinTime').value);
    const checkinResult = document.getElementById('checkinResult');
    const checkinText = document.getElementById('checkinText');

    // Тест 5: GPS выключен
    if (!isGpsOn) {
        alert("Ошибка: Включите GPS для подтверждения.\nОтправка через SMS (резервный канал).");
        checkinText.innerHTML = "Ожидается подтверждение по SMS";
        checkinResult.classList.remove('hidden');
        return;
    }

    // Тест 4: Успешный Check-in
    if (distance <= 500 && timeLeft <= 30) {
        checkinText.innerHTML = "<b>Статус: Confirmed</b><br>Клиент получил Push-уведомление «Гид на месте»";
    } else {
        alert("Вы находитесь слишком далеко от точки сбора (макс 500 м) или до тура больше 30 минут.");
        checkinText.innerHTML = "Статус: Ожидание";
    }
    checkinResult.classList.remove('hidden');
});
