const input = document.querySelector('#input');
const select = document.querySelector('#select');

const addBtn = document.querySelector('.add');
const itemsBox = document.querySelector('.to-do-lists');

let database = JSON.parse(localStorage.getItem('database')) || []
// localStorage.setItem('database', JSON.stringify(database))
let id = database.length ? database.at(-1).id+1 : 0

window.addEventListener('DOMContentLoaded', () => {
    database = JSON.parse(localStorage.getItem('database')) || []
    renderItems()
})


// BuildItem constructor
function BuildItem(id, task, timing) {
    this.id = id
    this.task = task
    this.timing = timing
}


// Add Task when click addBtn
addBtn.addEventListener('click', () => {

    const selectedOption = select.value;
    let dbItem = new BuildItem(id, input.value, selectedOption)

    // let dbItem = {}
    // dbItem.id = id
    // dbItem.task = input.value
    // dbItem.timing = selectedOption

    createItem(dbItem)
})


// Create Item function
function createItem(dbItemParam) {

    if (String(input.value)) {
        database.push(dbItemParam)
        id++
    }
    input.value = ''
    updateLocalStorage(database)
    renderItems()
}


// Render Items
function renderItems() {

    database = JSON.parse(localStorage.getItem('database')) || []
    console.log(database);

    itemsBox.innerHTML = ""

    database.forEach(dbItem => {

        itemsBox.innerHTML += `
            <div class="item">
                <span class="task-name">${dbItem.task}</span>
                <span class="task-timing">${dbItem.timing}</span>
                <div class="btns">
                    <button class="edit"  onclick="editItem(${dbItem.id})">Edit</button>
                    <button class="delete"  onclick="deleteItem(${dbItem.id})">Delete</button>
                </div>
            </div>
        `
    })
}


// Edit Item
function editItem(idParam) {

    const editingItemIndex = database.findIndex(dbItem => dbItem.id == idParam)
    const newValue = prompt('Enter new value');

    if (newValue == database[editingItemIndex].task || !newValue) {
        alert("Enter new value!")
        return
    }

    database[editingItemIndex].task = newValue;
    updateLocalStorage(database)
    renderItems()
}


// Delete Item
function deleteItem(idParam) {

    const deletingItemIndex = database.findIndex(dbItem => dbItem.id == idParam)

    database.splice(deletingItemIndex, 1)
    updateLocalStorage(database)
    renderItems()

    // If db is empty after delete, id starts from 0 again
    id = database.length ? database.at(-1).id+1 : 0
}


// Update localStorage based on local db
function updateLocalStorage(base){

    if (database) {
        localStorage.setItem("database", JSON.stringify(base))
    }
}