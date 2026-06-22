import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";


// ========================
// CADASTRO MOTORISTA
// ========================
function cadastrarMotorista(){

    const nome = document.getElementById("nome");
    const cpf = document.getElementById("cpf");
    const telefone = document.getElementById("telefone");
    const placa = document.getElementById("placa");
    const ano = document.getElementById("ano");

    if(!nome || !cpf || !placa) return;

    if(nome.value.trim() === ""){
        alert("Informe o nome do motorista.");
        nome.focus();
        return;
    }

    if(cpf.value.length !== 11){
        alert("CPF inválido. Deve conter 11 números.");
        cpf.focus();
        return;
    }

    if(telefone.value.length < 14){
        alert("Telefone inválido.");
        telefone.focus();
        return;
    }

    if(placa.value.trim() === ""){
        alert("Informe a placa.");
        placa.focus();
        return;
    }

    if(ano.value !== "" && (ano.value < 1990 || ano.value > 2035)){
        alert("Ano inválido.");
        ano.focus();
        return;
    }

    alert("✅ Motorista cadastrado com sucesso!");
    document.querySelector("form").reset();
}


// ========================
// CANCELAR
// ========================
const cancelar = document.querySelector(".cancelar");

if(cancelar){

    cancelar.addEventListener("click", () => {
        if(confirm("Deseja cancelar o cadastro?")){
            document.querySelector("form").reset();
        }
    });

}


// ========================
// MUDAR PÁGINA
// ========================
function abrirPagina(pagina){
    window.location.href = pagina;
}


// ========================
// MOSTRAR / OCULTAR SENHA
// ========================
const olho = document.getElementById("toggleSenha");
const senhaInput = document.getElementById("senha");

if(olho && senhaInput){

    olho.addEventListener("click", () => {

        if(senhaInput.type === "password"){
            senhaInput.type = "text";
            olho.innerHTML = "🙈";
        } else {
            senhaInput.type = "password";
            olho.innerHTML = "👁️";
        }

    });

}


// ========================
// LOGIN FIREBASE
// ========================
const botao = document.addEventListener("DOMContentLoaded", () => {

    const btn = document.querySelector("#btnLogin");

    if (btn) {
        btn.addEventListener("click", async () => {

            const email = document.querySelector("#email").value;
            const senha = document.querySelector("#senha").value;

            try {
                await signInWithEmailAndPassword(auth, email, senha);
                alert("Login feito com sucesso!");
                window.location.href = "dashboard.html";
            } catch (e) {
                alert("Email ou senha incorretos");
            }

        });
    }

});