import { addContact, getContacts, render } from './data.js';

const nameInput = document.getElementById('name');
const telInput = document.getElementById('tel');
const form = document.getElementById('contact-form');
const contactsContainer = document.getElementById('contacts');

telInput.onkeydown = function(event) {
    const char = event.key;
    if ((char < '0' || char > '9') && char != '-' && char != 'Backspace') {
        event.preventDefault();
    }
}

form.onsubmit = function(event) {
    event.preventDefault();

    if (nameInput.value !== "" && telInput.value !== "") {
        addContact(nameInput.value, telInput.value);
        nameInput.value = "";
        telInput.value = "";
        render(contactsContainer);
    }
}

render(contactsContainer);

document.getElementById('btn-print').onclick = () => {
    window.print();
};

document.getElementById('btn-clear-storage').onclick = () => {
    if (confirm("האם אתה בטוח שברצונך למחוק את הנתונים?")) {
        localStorage.removeItem('contacts'); 
        location.reload();
    }
};

document.getElementById('btn-close').onclick = () => {
    window.close();
};