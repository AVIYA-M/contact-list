import { cont } from './data.js';

const urlParams = new URLSearchParams(window.location.search);
const idFromUrl = Number(urlParams.get('id'));

const contact = cont.find(c => c.id === idFromUrl);

if (contact) {
    document.getElementById('contact-name').textContent = contact.name;
    document.getElementById('contact-tel').textContent = contact.tel;
    document.getElementById('contact-category').textContent = contact.category || "ללא קטגוריה";
} else {
    document.getElementById('contact-name').textContent = "אין איש קשר.";
}