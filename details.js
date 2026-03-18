import{changeCategory}from './logic.js'
const params = new URLSearchParams(window.location.search);
let id=params.get("id")
const contactsArray = JSON.parse(localStorage.getItem('contactsArray')) || [];
const contact = contactsArray.find(c => c.id == id);
const icons = { 'Friends': '👥', 'Family': '🏠', 'Work': '💼', 'General': '✨' };

const categorySelector = document.querySelector('#category-select');
const categoryDisplay = document.getElementById("category-text");
const iconContainer = document.getElementById("icon-container");

if (contact) {
    document.getElementById("name").textContent = contact.name;
    document.getElementById("phone").textContent = contact.phone;
    categoryDisplay.textContent = contact.category;
   
    if (iconContainer) {
        iconContainer.textContent = icons[contact.category] || '👤';
        iconContainer.style.fontSize = "4rem";
    }
    if (categorySelector) {
        categorySelector.value = contact.category;
    }

}
 else {
    console.error("איש קשר לא נמצא!");
}
if (categorySelector) {
    categorySelector.addEventListener('change',()=>{
        const newValue = categorySelector.value;
        changeCategory(id, newValue);
        categoryDisplay.textContent = newValue;
        if (iconContainer) {
            iconContainer.textContent = icons[newValue] || '👤';
        }
})
}