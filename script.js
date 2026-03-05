window.addEventListener('DOMContentLoaded', updateLocalStorage)



const input = document.querySelector('#input');
const select = document.querySelector('#select');

const addBtn = document.querySelector('.add');
const itemsBox = document.querySelector('.to-do-lists');

const database = [];
// localStorage.setItem('database', JSON.stringify(database))
// let database = JSON.parse(localStorage.getItem('database'))

let id = 0


// Add Task when click addBtn
addBtn.addEventListener('click', () => {
    const selectedOption = select.value;
    let dbItem = {}

    dbItem.id = id
    dbItem.task = input.value
    dbItem.timing = selectedOption

    createItem(dbItem)
})


// Create Item function
function createItem(dbItemParam) {

    if (input.value != false) {
        database.push(dbItemParam)
    }
    input.value = ''
    id++
    updateLocalStorage(database)
    renderItems()
}


// Render Items
function renderItems() {
    let updatedDb = JSON.parse(localStorage.getItem('database'))
    console.log(updatedDb);
    

    itemsBox.innerHTML = ""

    updatedDb.forEach(dbItem => {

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

}

function updateLocalStorage(base){

    if (database) {
        localStorage.setItem("database", JSON.stringify(base))
    }
}

// localStorage.clear()


