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

    const nameValue = nameInput.value;
    const telValue = telInput.value;

    if (nameValue !== "" && telValue !== "") {
        addContact(nameValue, telValue);

        nameInput.value = "";
        telInput.value = "";
        render(contactsContainer);

        console.log(getContacts());
    }
}

render(contactsContainer);