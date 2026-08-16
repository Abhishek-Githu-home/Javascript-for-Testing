const ListContainer = document.getElementById('List-Container');
const inputbox = document.getElementById('input-box');

function addtask() {

    if (inputbox.value === '') {
        alert("Please Enter the To-Do")
    } else {
        let li = document.createElement("li")
        li.innerHTML = inputbox.value;
        ListContainer.appendChild(li)
    }

    inputbox.value = '';
    savetask();

    let span = document.createElement("span")
    span.innerHTML = "\u00d7"

    li.appendChild('span');
    ListContainer.appendChild(li)
}

ListContainer.addEventListener('click', function (e) {
    const item = e.target.closest('li');
    const deleteBtn = e.target.closest('span');

    if (deleteBtn && item) {
        item.remove();
        savetask();
        return;
    }

    if (item) {
        item.classList.toggle('checked');
        savetask();
    }


});

function savetask() {
    localStorage.setItem('data', ListContainer.innerHTML);
}


function showtask() {
    ListContainer.innerHTML = localStorage.getItem("data");
}

showtask();

