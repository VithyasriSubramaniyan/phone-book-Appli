const API = "https://jsonplaceholder.typicode.com/users";

let contacts = [];

window.onload = fetchContacts;
async function fetchContacts() {
    try {
        const res = await fetch(API);
        contacts = await res.json();
        displayContacts(contacts);
    } catch (error) {
        alert("Error Fetching Contacts");
    }
}
function displayContacts(data) {
    let list = document.getElementById("clist");
    list.innerHTML = "";

    data.forEach(contact => {
        list.innerHTML += `
        <div class="contact">
           <div>
            <h3>${contact.name}</h3>
            <p>📞 ${contact.phone}</p>
            </div>
            <div>
            <button  class="bt"onclick="deleteContact(${contact.id})">Delete🗑️</button>
            <button  class="bt1"onclick="editContact(${contact.id})">Edit✏️</button>
            </div>
        </div>
        `;
    });
}


async function Addcontact() {
    console.log("Add button clicked");

    let name = document.getElementById("name").value;
    let phone = document.getElementById("number").value;

    if(name === "" || phone === ""){
        alert("All fields required!");
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        alert("Enter valid 10-digit phone number");
        return;
    }

    try {
        const res = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                phone: phone
            
            })
        });

        if (!res.ok) {
            throw new Error("API failed");
        }

        const newContact = await res.json();

        newContact.id = contacts.length + 1;

        contacts.push(newContact);

        displayContacts(contacts);

        clearInputs();

    } catch (error) {
        console.log(error);
        alert("Error Adding Contact ❌");
    }
}

async function deleteContact(id){
    try{
        await fetch(`${API}/${id}`,{
            method:"DELETE"
        });

        contacts = contacts.filter(contact=>contact.id!==id);

        displayContacts(contacts);

    }catch(error){
        alert("Delete Failed");
    }
}

async function editContact(id){

    let newName = prompt("Enter New Name");
    let newPhone = prompt("Enter New Phone");

    try{
        await fetch(`${API}/${id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                id:id,
                name:newName,
                phone:newPhone
            })
        });

        contacts = contacts.map(contact=>{
            if(contact.id===id){
                return {...contact,name:newName,phone:newPhone}
            }
            return contact;
        });

        displayContacts(contacts);

    }catch(error){
        alert("Update Failed");
    }
}


function searchContact(){
    let searchValue = document.getElementById("search").value.toLowerCase();

    let filtered = contacts.filter(contact=>
        contact.name.toLowerCase().includes(searchValue)
    );

    displayContacts(filtered);
}

function clearInputs(){
    document.getElementById("name").value="";
    document.getElementById("number").value="";
}