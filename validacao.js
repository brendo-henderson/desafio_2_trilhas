const formulario = document.querySelector("formulario");


// =====================================
// 2. VALIDAÇÃO DO TELEFONE
// Campo opcional: se preenchido, precisa ser válido.
// =====================================

function validarTelefone(telefone) {

    if (telefone.trim() === "") return true;

    // Aceita números, espaços, parênteses, hífen e sinal de +
    if (!/^[0-9()\s+-]+$/.test(telefone)) return false;

    // Remove caracteres que não sejam números
    const numero = telefone.replace(/\D/g, "");

    // Deve possuir 10 ou 11 dígitos
    if (numero.length !== 10 && numero.length !== 11) {
        return false;
    }

    // Verifica o DDD
    const ddd = Number(numero.substring(0, 2));

    if (ddd < 11 || ddd > 99) return false;

    // Verifica o primeiro dígito do telefone
    const primeiroDigito = numero[2];

    if (numero.length === 11) {
        return primeiroDigito === "9";
    }

    return ["2", "3", "4", "5"].includes(primeiroDigito);
}



function validarEmail(email) {

    if (email.trim() === "") return true;

    const regex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

    return regex.test(email.trim());
}


function validarCPF(cpf) {

    // Remove pontos, traços e outros caracteres
    const numero = cpf.replace(/\D/g, "");

    // CPF precisa ter 11 números
    if (numero.length !== 11) return false;

    // Impede CPFs com números repetidos
    if (/^(\d)\1{10}$/.test(numero)) return false;

    // Calcula o primeiro dígito verificador
    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(numero[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;

    if (resto === 10) resto = 0;

    if (resto !== Number(numero[9])) return false;

    // Calcula o segundo dígito verificador
    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numero[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10) resto = 0;

    if (resto !== Number(numero[10])) return false;

    return true;
}



function validarDataNascimento(data) {

    const resultado = data.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

    if (!resultado) return false;

    const dia = Number(resultado[1]);
    const mes = Number(resultado[2]);
    const ano = Number(resultado[3]);

    if (ano < 1900) return false;

    
    const dataInformada = new Date(0);

    dataInformada.setHours(0, 0, 0, 0);
    dataInformada.setFullYear(ano, mes - 1, dia);

    if (
        dataInformada.getFullYear() !== ano ||
        dataInformada.getMonth() !== mes - 1 ||
        dataInformada.getDate() !== dia
    ) {
        return false;
    }

    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

    return dataInformada <= hoje;
}

// =====================================
// 6. EXIBIÇÃO E REMOÇÃO DE ERROS
// =====================================

function mostrarErro(campoId, erroId) {

    const campo = document.getElementById(campoId);
    const mensagem = document.getElementById(erroId);

    campo.classList.add("erro");
    campo.setAttribute("aria-invalid", "true");

    mensagem.style.display = "block";
}

function removerErro(campoId, erroId) {

    const campo = document.getElementById(campoId);
    const mensagem = document.getElementById(erroId);

    campo.classList.remove("erro");
    campo.removeAttribute("aria-invalid");

    mensagem.style.display = "none";
}

// =====================================
// 7. VALIDAÇÃO DO FORMULÁRIO
// =====================================

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Captura os valores dos campos
    const nome = document.getElementById("nome").value.trim();

    const nascimento = document.getElementById("nascimento").value.trim();

    const cpf = document.getElementById("cpf").value.trim();

    const sexo = document.getElementById("sexo").value;

    const email = document.getElementById("email").value.trim();

    const telefone = document.getElementById("telefone").value.trim();

    const termos = document.getElementById("termos").checked;

    let formularioValido = true;

    // Lista de validações
    const validacoes = [

        {
            valido: validarNome(nome),
            campo: "nome",
            erro: "erroNome"
        },

        {
            valido: validarDataNascimento(nascimento),
            campo: "nascimento",
            erro: "erroNascimento"
        },

        {
            valido: validarCPF(cpf),
            campo: "cpf",
            erro: "erroCPF"
        },

        {
            valido: sexo !== "",
            campo: "sexo",
            erro: "erroSexo"
        },

        {
            valido: validarEmail(email),
            campo: "email",
            erro: "erroEmail"
        },

        {
            valido: validarTelefone(telefone),
            campo: "telefone",
            erro: "erroTelefone"
        },

        {
            valido: termos,
            campo: "termos",
            erro: "erroTermos"
        }

    ];

    // Executa todas as validações
    validacoes.forEach(({ valido, campo, erro }) => {

        if (valido) {

            removerErro(campo, erro);

        } else {

            mostrarErro(campo, erro);

            formularioValido = false;
        }

    });

    // Resultado da validação
    if (formularioValido) {

        alert("Inscrição realizada com sucesso!");

        formulario.reset();

    } else {

        // Leva o usuário até o primeiro campo inválido
        const primeiroCampoComErro =
            formulario.querySelector('[aria-invalid="true"]');

        if (primeiroCampoComErro) {
            primeiroCampoComErro.focus();
        }
    }

});

// =====================================
// 8. LIMPAR ERROS AO CANCELAR
// =====================================

formulario.addEventListener("reset", function() {

    document.querySelectorAll(".mensagem-erro").forEach(mensagem => {

        mensagem.style.display = "none";

    });

    formulario.querySelectorAll(".erro").forEach(campo => {

        campo.classList.remove("erro");

        campo.removeAttribute("aria-invalid");

    });

});

// =====================================
// 9. REMOVER ERRO AO CORRIGIR O CAMPO
// =====================================

[
    ["nome", "erroNome"],
    ["nascimento", "erroNascimento"],
    ["cpf", "erroCPF"],
    ["sexo", "erroSexo"],
    ["email", "erroEmail"],
    ["telefone", "erroTelefone"],
    ["termos", "erroTermos"]

].forEach(([campoId, erroId]) => {

    const campo = document.getElementById(campoId);

    const evento =
        campo.type === "checkbox" || campo.tagName === "SELECT"
        ? "change"
        : "input";

    campo.addEventListener(evento, function() {

        let valido;

        switch (campoId) {

            case "nome":
                valido = validarNome(campo.value);
                break;

            case "nascimento":
                valido = validarDataNascimento(campo.value.trim());
                break;

            case "cpf":
                valido = validarCPF(campo.value);
                break;

            case "sexo":
                valido = campo.value !== "";
                break;

            case "email":
                valido = validarEmail(campo.value);
                break;

            case "telefone":
                valido = validarTelefone(campo.value);
                break;

            case "termos":
                valido = campo.checked;
                break;
        }

        if (valido) {
            removerErro(campoId, erroId);
        }

    });

});
