const contactsArray=JSON.parse(localStorage.getItem('contactsArray'))||[];
export function addContact(name ,tel,category){
    const newContact={
    name: name,
    phone:tel,
    id:Date.now(),
    category:category
};
contactsArray.push(newContact);
 localStorage.setItem('contactsArray', JSON.stringify(contactsArray))
}
export function render(){
    const contactsList=document.querySelector('#contacts');
    const allcategory=document.querySelector('#allcategory');
    contactsList.innerHTML = '';
    
    contactsArray.forEach(contact => {
    if (allcategory.value === contact.category || allcategory.value === 'All') {
        const item = document.createElement('div');

        // יצירת האייקון
        const iconSpan = document.createElement('span');
        const icons = { 'Friends': '👥', 'Family': '🏠', 'Work': '💼', 'General': '✨' };
        iconSpan.textContent = icons[contact.category] || '👤';

        // יצירת מיכל לטקסט
        const detailsDiv = document.createElement('div');
        const nameElement = document.createElement('strong');
        nameElement.textContent = contact.name;

        const categoryElement = document.createElement('small');
        categoryElement.textContent = contact.category;

        detailsDiv.appendChild(nameElement);
        detailsDiv.appendChild(categoryElement);

        // יצירת הטלפון
        const phoneElement = document.createElement('p');
        phoneElement.textContent = contact.phone;

        // חיבור הכל ל-item
        item.appendChild(iconSpan);
        item.appendChild(detailsDiv);
        item.appendChild(phoneElement);
        item.onclick = () =>
              window.location.href = `contact-details.html?id=${contact.id}`;
        contactsList.appendChild(item);
    }
});
}

export function changeCategory(id,newCategory){
    contactsArray.forEach(contact =>{
        if(contact.id==id)
        {
           contact.category=newCategory;
        }
    })
    localStorage.setItem('contactsArray', JSON.stringify(contactsArray))
}

export function removeCotacts(){
    contactsArray.length = 0;
    localStorage.removeItem('contactsArray')
    render();
}