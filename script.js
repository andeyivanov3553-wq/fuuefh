const animals = ["Кошка", "Собака", "Волк"];

// Функция для обновления информации на странице
function update() {
    // Получаем div элемент с классом info
    const infoDiv = document.querySelector('.info');
    
    // Очищаем содержимое div перед обновлением
    infoDiv.innerHTML = '';
    
    // Создаем список и добавляем все элементы массива animals
    const list = document.createElement('ul');
    animals.forEach(animal => {
        const listItem = document.createElement('li');
        listItem.textContent = animal;
        list.appendChild(listItem);
    });
    
    // Добавляем список в div
    infoDiv.appendChild(list);
}

// Получаем input и кнопку
const input = document.querySelector('.i-1');
const button = document.querySelector('.b-1');

// Добавляем обработчик события на кнопку
button.addEventListener('click', function() {
    // Получаем значение из input
    const newAnimal = input.value.trim();
    
    // Проверяем, что поле не пустое
    if (newAnimal) {
        // Добавляем новое животное в массив
        animals.push(newAnimal);
        
        // Очищаем поле input
        input.value = '';
        
        // Вызываем функцию обновления отображения
        update();
    }
});

// Инициализируем отображение при загрузке страницы
update();
