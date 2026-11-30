const subjectInput = document.getElementById('subject-input');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const addBtn = document.getElementById('add-btn');
const activeList = document.getElementById('active-list');
const doneList = document.getElementById('done-list');

let tasks = JSON.parse(localStorage.getItem('myTasksV8')) || [];

function renderTasks() {
    activeList.innerHTML = '';
    doneList.innerHTML = '';

    tasks.sort((a, b) => new Date(a.date) - new Date(b.date));

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    tasks.forEach((task, index) => {
        let dateDisplay = "Без даты";
        let diffDisplay = "";
        let isUrgent = false;

        if (task.date) {
            const d = new Date(task.date);
            d.setHours(0, 0, 0, 0);
            
            const diffTime = d - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            const months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
            dateDisplay = `${d.getDate()} ${months[d.getMonth()]}`;

            if (diffDays === 0) {
                diffDisplay = "Сегодня";
                isUrgent = true;
            } else if (diffDays === 1) {
                diffDisplay = "Остался 1 день";
                isUrgent = true;
            } else if (diffDays > 1 && diffDays <= 3) {
                diffDisplay = `Осталось ${diffDays} дн.`;
                isUrgent = true;
            } else if (diffDays < 0) {
                diffDisplay = "Просрочено";
                isUrgent = true;
            } else {
                diffDisplay = `Осталось ${diffDays} дн.`;
            }
        }

        const tr = document.createElement('tr');

        if (task.done) {
            tr.classList.add('done-row');
            tr.innerHTML = `
                <td class="date-cell">
                    <span class="date-main">${dateDisplay}</span>
                </td>
                <td class="subject-cell">${task.subject || '-'}</td>
                <td>${task.text}</td>
                <td>
                    <button class="btn-return" onclick="toggleTask(${index})">Вернуть</button>
                    <button class="btn-delete" onclick="deleteTask(${index})">Удалить</button>
                </td>
            `;
            doneList.appendChild(tr);
        } else {
            if (isUrgent) tr.classList.add('urgent-row');
            tr.innerHTML = `
                <td class="date-cell">
                    <span class="date-main ${isUrgent ? 'urgent' : ''}">${dateDisplay}</span>
                    <span class="date-sub ${isUrgent ? 'urgent' : ''}">${diffDisplay}</span>
                </td>
                <td class="subject-cell">${task.subject || '-'}</td>
                <td>${task.text}</td>
                <td>
                    <button class="btn-done" onclick="toggleTask(${index})">Готово</button>
                </td>
            `;
            activeList.appendChild(tr);
        }
    });
}

addBtn.addEventListener('click', () => {
    const subject = subjectInput.value;
    const text = taskInput.value;
    const date = dateInput.value;

    if (text === '') {
        alert('Напиши, что задано!');
        return;
    }

    tasks.push({ subject: subject, text: text, date: date, done: false });
    localStorage.setItem('myTasksV8', JSON.stringify(tasks));

    subjectInput.value = '';
    taskInput.value = '';
    dateInput.value = '';
    renderTasks();
});

window.toggleTask = function(index) {
    tasks[index].done = !tasks[index].done;
    localStorage.setItem('myTasksV8', JSON.stringify(tasks));
    renderTasks();
}

window.deleteTask = function(index) {
    tasks.splice(index, 1);
    localStorage.setItem('myTasksV8', JSON.stringify(tasks));
    renderTasks();
}

renderTasks();