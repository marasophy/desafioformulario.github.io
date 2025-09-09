const form = document.querySelector(".formulario");
const inputNome = document.querySelector("#nome");
const inputEmail = document.querySelector("#email");
const inputTelefone = document.querySelector("#telefone");
const inputMensagem = document.querySelector("#mensagem");
form.addEventListener("submit", function(event) {
    event.preventDefault(); 
    let ehValido = true; 
    const campos = [inputNome, inputEmail, inputTelefone, inputMensagem];
    campos.forEach(campo => {       
        const mensagemAntiga = campo.nextElementSibling;
        if (mensagemAntiga && mensagemAntiga.tagName === "SPAN") {
            mensagemAntiga.remove();
         }   
        if (campo.value.trim() === "") {      
            campo.style.cssText = "border: 2px solid #f52e2e !important;";
            ehValido = false;        
            const span = document.createElement("span");
            span.innerText = "Campo obrigatório";
            span.style.color = "#f52e2e";
            span.style.fontSize = "12px";
            campo.parentNode.insertBefore(span, campo.nextSibling);
        } else {
           
            campo.style.cssText = "border: 2px solid #00c22b !important;";
        }
    });
    if (ehValido) {
        console.log("Formulário válido, enviar!");
        form.submit(); 
    }
});