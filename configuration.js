// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD8NFUU2Rkle9sccuwuM_wQ6SvG-XXH4uA",
  authDomain: "kwizera-e8699.firebaseapp.com",
  databaseURL: "https://kwizera-e8699-default-rtdb.firebaseio.com",
  projectId: "kwizera-e8699",
  storageBucket: "kwizera-e8699.firebasestorage.app",
  messagingSenderId: "268632774965",
  appId: "1:268632774965:web:932bf26ce3c4ad966dd47c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

import { getDatabase,ref,set} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";



let button = document.getElementById('last_button');

button.addEventListener('click',submitForm);
function submitForm(event){
  event.preventDefault();

let email = document.getElementById('email').value;
let phone = document.getElementById('phone').value;
let message = document.getElementById('message').value;

if(email == "" || phone == "" || message == "" ){
  alert("Fill empty space plz!");
}
else{
  sendMessage(email, phone, message);
//Send Message to Firebase(4)
    function sendMessage(email, phone, message) {
      const database = getDatabase();

      set(ref(database, 'users/' + Math.floor(Math.random() * 10000000)), {
       
        email: email,
        phone: phone,
        message: message
       
      }).then(() => {
          //Show Alert Message(5)
       document.querySelector('.alert').style.display = 'block';
        //Hide Alert Message After Seven Seconds(6)
setTimeout(function () {
       document.querySelector('.alert').style.display = 'none';
       
       }, 3000);
       document.getElementById('contact_form').reset();
      }).catch((error) => {
        alert(error)
      })

}
}
//console.log(email);


//helllll
}