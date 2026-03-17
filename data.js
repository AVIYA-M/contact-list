const contacts = [
    { id: 1, name: "Israel Israeli", tel: "050-1234567" },
    { id: 2, name: "Noa Cohen", tel: "052-7654321" },
    { id: 3, name: "David Levi", tel: "054-9876543" },
    { id: 4, name: "Maya Avraham", tel: "053-1112223" }
];

export function addContact(name, tel) {
    const newContact = {
        id: Date.now(), 
        name: name,
        tel: tel
    };
    contacts.push(newContact);
}

export function getContacts() {
    return contacts;
}

export function render(container) {
    
    container.innerHTML = ""; 

    contacts.forEach(contact => {
        const contactDiv = document.createElement('div');
        contactDiv.style.padding = "5px";
        contactDiv.style.borderBottom = "1px solid #eee";
        contactDiv.innerHTML = `<span>${contact.name} - ${contact.tel}</span>`;
        container.appendChild(contactDiv);
    });
}