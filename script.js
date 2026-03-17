const contacts = [
    { name: "Israel Israeli", tel: "050-1234567" },
    { name: "Noa Cohen", tel: "052-7654321" },
    { name: "David Levi", tel: "054-9876543" },
    { name: "Maya Avraham", tel: "053-1112223" }
];


const nameInput = document.getElementById('name');
const telInput = document.getElementById('tel');
const form = document.getElementById('contact-form');


telInput.onkeydown=function(event){

  const char=event.key;
  if((char<'0'||char>'9')&&char!='-'&&char!='Backspace')  {
    event.preventDefault();
  }

}



const nameValue = nameInput.value;
const telValue = telInput.value;
form.onsubmit = function(event) {
  
    if (nameValue !== "" && telValue !== "") {
        const newContact = {
            name: nameValue,
            tel: telValue
        };

        contacts.push(newContact);

        nameInput.value = "";
        telInput.value = "";

        console.log(contacts);
    }
}    
