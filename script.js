let newWindow = window.open("index.html");
import { addContact ,render,removeCotacts} from './logic.js';
 render();
const yourName=document.querySelector('#yourName');
const yourTel=document.querySelector('#tel');
const category=document.querySelector('#category');
const allcategory=document.querySelector('#allcategory');
const contactForm = document.querySelector('form');
contactForm.addEventListener('submit', (ev) => {
       ev.preventDefault();
       if(yourName.value.trim()!==''&&yourTel.value.trim()!==''){
        addContact(yourName.value,yourTel.value,category.value);
        yourName.value='';
        yourTel.value='';
        render();
       }
       else{
        alert('Please fill in all the fields');
       }
    })
yourTel.addEventListener('beforeinput',(ev)=>{       
   if(!(( ev.data>='0'&&ev.data<='9')||ev.data=='-'))
       ev.preventDefault();

})  
allcategory.addEventListener('change',()=> render())
document.querySelector('#remove').addEventListener('click', () =>  removeCotacts());
