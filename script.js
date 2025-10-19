const form = document.getElementById('todoForm');
const input = document.getElementById('todoInput');
const list = document.getElementById('todoList');

document.addEventListener('DOMContentLoaded', loadTasks);

function createTaskElement(taskText, isCompleted = false) {
    const listItem = document.createElement('li');
    if (isCompleted) {
        listItem.classList.add('completed');
    }
    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;
    taskSpan.classList.add('task-text');
    listItem.addEventListener('click', function(event) {
        const target = event.target;
        if (target === listItem || target.classList.contains('task-text')) {
            if (!listItem.querySelector('input[type="text"]')) {
                listItem.classList.toggle('completed');
                saveTasks(); 
            }
        }
    });

    taskSpan.addEventListener('dblclick', function() {
        if (listItem.classList.contains('completed')) return; 
        const currentText = taskSpan.textContent;
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.value = currentText;
        editInput.classList.add('edit-input');
        listItem.replaceChild(editInput, taskSpan);
        editInput.focus();
        const saveEdit = () => {
            const newText = editInput.value.trim();
            if (newText !== "") {
                taskSpan.textContent = newText;
            } else {
                taskSpan.textContent = currentText; 
            }
            listItem.replaceChild(taskSpan, editInput);
            saveTasks(); 
        };
        editInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                saveEdit();
            }
        });
        editInput.addEventListener('blur', saveEdit);
    });
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '×'; 
    deleteBtn.classList.add('delete-btn');
    deleteBtn.title = 'Delete';
    
    deleteBtn.addEventListener('click', function() {
        listItem.remove();
        saveTasks(); 
    });
    listItem.appendChild(taskSpan);
    listItem.appendChild(deleteBtn);
    return listItem;
}

form.addEventListener('submit', function(event) {
    event.preventDefault(); 
    const taskText = input.value.trim();
    if (taskText !== '') {
        const newTask = createTaskElement(taskText);
        list.appendChild(newTask);
        input.value = ''; 
        input.focus();
        saveTasks(); 
    }
});

function saveTasks() {
    const tasks = [];
    list.querySelectorAll('li').forEach(item => {
        tasks.push({
            text: item.querySelector('.task-text') ? item.querySelector('.task-text').textContent : item.querySelector('.edit-input').value,
            completed: item.classList.contains('completed')
        });
    });
    localStorage.setItem('creativeTodoList', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem('creativeTodoList');
    if (savedTasks) {
        const tasks = JSON.parse(savedTasks);
        tasks.forEach(task => {
            const newTask = createTaskElement(task.text, task.completed);
            list.appendChild(newTask);
        });
    }
}