const contacts = [
    { id: 1, name: "Israel Israeli", tel: "050-1234567", category: "" },
    { id: 2, name: "Noa Cohen", tel: "052-7654321", category: "" },
    { id: 3, name: "David Levi", tel: "054-9876543", category: "" },
    { id: 4, name: "Maya Avraham", tel: "053-1112223", category: "" }
];
export let cont = JSON.parse(localStorage.getItem('contacts')) || contacts;

export function addContact(name, tel) {
    const newContact = {
        id: Date.now(), 
        name: name,
        tel: tel,
        category: ""
    };
    cont.push(newContact);
    
    
    localStorage.setItem('contacts', JSON.stringify(cont));
}

export function getContacts() {
    return contacts;
}

export function render(container) {
    if (!container) return;
    if (cont.length === 0) {
        container.innerHTML = "אין אנשי קשר.";
        return;
    } 
    container.innerHTML = ""; 

    cont.forEach(contact => {
        
        const contactDiv = document.createElement('div');
        contactDiv.style.margin = "10px 0";
        contactDiv.style.borderBottom = "1px solid #eee";

        const info = document.createElement('span');

        // יצירת הקישור לשם - השתמשתי ב-class שלך כדי שהעיצוב מה-CSS יישמר
        const nameLink = document.createElement('a');
        nameLink.href = `contact-details.html?id=${contact.id}`;
        nameLink.className = "contact-name"; 
        nameLink.textContent = contact.name;
        // ביטול הקו התחתון של קישור כדי שלא ייראה שונה מהמקור
        nameLink.style.textDecoration = "none";

        info.innerHTML = `<strong>${contact.category}</strong> `;
        info.appendChild(nameLink);
        info.innerHTML += ` ${contact.tel}`;
        
        const select = document.createElement('select');
        select.innerHTML = `
            <option value="">בחר קטגוריה</option>
            <option value="🏠">משפחה</option>
            <option value="🧑‍🤝‍🧑">חברים</option>
            <option value="💻">עבודה</option>
        `;

        select.value = contact.category;

        select.onchange = () => {
           updateCategoryById(contact.id, select.value);
           render(container); 
        };
        
        contactDiv.appendChild(info);
        contactDiv.appendChild(select);
        container.appendChild(contactDiv);
    });
}
/**
 * עדכון קטגוריה לפי מזהה ייחודי ושמירה בזיכרון
 */
export function updateCategoryById(id, newCategory) {
    const contact = cont.find(c => c.id === id);
    
    if (contact) {
        contact.category = newCategory;
        
        localStorage.setItem('contacts', JSON.stringify(cont));
    }
}