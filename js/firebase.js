import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDla4uu1MVj1LoVcneb_9B9FY7-lk0h07Y",
  authDomain: "rbl-transfer-24ca7.firebaseapp.com",
  projectId: "rbl-transfer-24ca7",
  storageBucket: "rbl-transfer-24ca7.firebasestorage.app",
  messagingSenderId: "403951316421",
  appId: "1:403951316421:web:9c9f140c0d252dc3a8efac"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);





import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";


const botao = document.querySelector("#btnLogin");


botao.addEventListener("click", async () => {

    const email = document.querySelector("#email").value;
    const senha = document.querySelector("#senha").value;


    try {

        await signInWithEmailAndPassword(
            auth,
            email,
            senha
        );

        window.location.href = "dashboard.html";


    } catch(error) {

        alert("Email ou senha incorretos");

    }

});