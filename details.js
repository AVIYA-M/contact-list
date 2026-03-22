import { cont } from './data.js';

// 1. שליפת ה-ID מתוך הכתובת (Query String)
const urlParams = new URLSearchParams(window.location.search);
const idFromUrl = Number(urlParams.get('id'));

// 2. חיפוש איש הקשר במערך לפי ה-ID
const contact = cont.find(c => c.id === idFromUrl);

// 3. הצגת הנתונים באלמנטים המתאימים
if (contact) {
    document.getElementById('contact-name').textContent = contact.name;
    document.getElementById('contact-tel').textContent = contact.tel;
    document.getElementById('contact-category').textContent = contact.category || "ללא קטגוריה";
} else {
    document.getElementById('contact-name').textContent = "אין איש קשר.";
}