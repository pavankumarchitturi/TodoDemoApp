const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');
const clearBtn = document.getElementById('clear')

document.addEventListener('DOMContentLoaded', loadItems);

itemForm.addEventListener('submit', addItem);
itemList.addEventListener('click', removeItem);
itemList.addEventListener('click', handleCheckboxChange);
clearBtn.addEventListener('click', clearItems);

function addItem(e){
    e.preventDefault();

    const newItem = itemInput.value.trim();

    if(newItem === ''){
        alert('Please add a task');
        return;
    }

    addItemToDOM(newItem, false);
    addItemToStorage(newItem);

    itemInput.value = '';
}

function addItemToDOM(text, completed = false) {
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-check';
    checkbox.checked = completed;

    const span = document.createElement('span');
    span.textContent = text;

    if(completed) {
        span.classList.add('completed');
    }

    const button = document.createElement('button');
    button.className = 'remove-item';

    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-xmark';

    button.appendChild(icon);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(button);

    itemList.appendChild(li);
}

function loadItems() {
    const items = getItemsFromStorage();

    items.forEach(item => {
        addItemToDOM(item.text, item.completed);
    });
}

function getItemsFromStorage() {
    return JSON.parse(localStorage.getItem('tasks')) || [];
}

function addItemToStorage(text) {
    const items = getItemsFromStorage();

    items.push({text: text, completed: false});

    localStorage.setItem('tasks', JSON.stringify(items));
}

function removeItem(e) {
    if(e.target.closest('.remove-item')) {
        const li = e.target.closest('li');
        const text = li.querySelector('span').textContent;

        li.remove();
        removeItemFromStorage(text);
    }
}

function removeItemFromStorage(text) {
    let items =  getItemsFromStorage();

    items = items.filter(item => item.text !== text);

    localStorage.setItem('tasks', JSON.stringify(items));
}

function handleCheckboxChange(e) {
    if(e.target.classList.contains('task-check')) {
        const li = e.target.closest('li');
        const span = li.querySelector('span');
        const text = span.textContent;

        if(e.target.checked) {
            span.classList.add('completed');
            updateStatusInStorage(text, true);
        } else {
            span.classList.remove('completed');
            updateStatusInStorage(text, false);
        }
    }
}

function updateStatusInStorage(text, status) {

    const items = getItemsFromStorage();

    items.forEach(item => {
        if(item.text === text) {
            item.completed = status;
        }
    });

    localStorage.setItem('tasks', JSON.stringify(items));
}

function clearItems() {
    itemList.innerHTML = '';
    localStorage.removeItem('tasks');
}

