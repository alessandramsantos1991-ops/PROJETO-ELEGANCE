let servicoEscolhido = "";
let profissionalEscolhido = "";
const botoes = document.querySelectorAll(".option-btn");

const botaoAgendar = document.querySelector(".btn-agendar");

if (botaoAgendar) {
    botaoAgendar.addEventListener("click", function() {
    alert("Seja bem-vinda ao Salão Elegance! Vamos agendar seu serviço.");
});
}


function selecionarServico(botao) {
    
    botao.classList.toggle("selecionado");

    
    const estaSelecionado = botao.classList.contains("selecionado");

    if (estaSelecionado) {
        botao.style.backgroundColor = "#e8a2a8";
        botao.style.color = "#ffffff"; 
    } else {
        botao.style.backgroundColor = "#fce8e6";
        botao.style.color = "#7a5053";
    }

    
    const marcados = document.querySelectorAll(".option-btn.selecionado");
    
    let listaNomes = [];
    let somaTotal = 0;

    marcados.forEach((btn) => {
        // 1. Pega o texto do preço dentro DESTE botão marcado: "(R$ 25,00)"
        const textoPreco = btn.querySelector(".preço")?.textContent || "";

        // 2. Separa só o nome do serviço (tira o texto do preço)
        const nomeLimpo = btn.textContent.replace(textoPreco, "").trim();
        listaNomes.push(nomeLimpo);

        // 3. Converte "(R$ 25,00)" em número (25.00) e soma
        const numeroLimpo = textoPreco
            .replace("(R$", "")
            .replace(")", "")
            .replace(",", ".")
            .trim();
        
        somaTotal += parseFloat(numeroLimpo) || 0;
    });

    // Formata o total de volta para Real brasileiro (ex: "R$ 70,00")
    const valorFormatado = "R$ " + somaTotal.toFixed(2).replace(".", ",");

    // Atualiza a mensagem na tela
    const mensagem = document.getElementById("mensagem");
    if (mensagem) {
        if (listaNomes.length > 0) {
            mensagem.textContent = "Serviço escolhido: " + listaNomes.join(", ") + " (" + valorFormatado + ")";
        } else {
            mensagem.textContent = "";
        }
    }

    // Salva no localStorage
    servicoEscolhido = listaNomes.join(", "); // mantém compatível com seu botão de avançar
    localStorage.setItem("servicosEscolhidos", servicoEscolhido);
    localStorage.setItem("valorTotal", valorFormatado);
}

function selecionarProfissional(div) {
  
    div.classList.toggle("selecionado");

    const estaSelecionado = div.classList.contains("selecionado");

    if (estaSelecionado) {
        div.style.backgroundColor = "#e8a2a8";
        div.style.color = "#ffffff"; 
    } else {
        div.style.backgroundColor = "#fce8e6";
        div.style.color = "#7a5053";
    }
    

    if (estaSelecionado) {
        const nomeProf = div.querySelector(".prof-sub")?.textContent.trim();
        if (nomeProf) {
            localStorage.setItem("profissionalEscolhido", nomeProf);
        }
    } else {
        localStorage.removeItem("profissionalEscolhido");
    }
}


function selecionarData(input) {
    const dataOriginal = input.value; // Ex: "2026-12-07"

    if (dataOriginal !== "") {
        // Quebra no "-", inverte a ordem e junta com "/" -> "07/12/2026"
        const dataFormatada = dataOriginal.split("-").reverse().join("/");
        localStorage.setItem("dataEscolhida", dataFormatada);
    } else {
        localStorage.removeItem("dataEscolhida");
    }
}


function selecionarHorário(div) {
  
    div.classList.toggle("selecionado");

    const estaSelecionado = div.classList.contains("selecionado");

    if (estaSelecionado) {
        div.style.backgroundColor = "#e8a2a8";
        div.style.color = "#ffffff"; 
    } else {
        div.style.backgroundColor = "#fce8e6";
        div.style.color = "#7a5053";
    }


    if (estaSelecionado) {
        const horario = div.textContent.trim();
        if (horario) {
            localStorage.setItem("horarioEscolhido", horario);
        }
    } else {
        localStorage.removeItem("horarioEscolhido");
    }

}


function irParaProfissional() {

    if (servicoEscolhido === "") {
        alert("Por favor, escolha um serviço.");
    } else {
        localStorage.setItem("servicoEscolhido", servicoEscolhido);

        window.location.href = "profissional.html";
    }
}
 

const resumoServico = document.getElementById("resumo-servico");

// Filtro: só executa se estivermos na página de resumo
if (resumoServico) {
    resumoServico.textContent = localStorage.getItem("servicosEscolhidos") || "Nenhum serviço";
    
    const resumoProf = document.getElementById("resumo-profissional");
    if (resumoProf) {
        resumoProf.textContent = localStorage.getItem("profissionalEscolhido") || "Não informado";
    }

    const resumoData = document.getElementById("resumo-data");
    if (resumoData) {
        resumoData.textContent = localStorage.getItem("dataEscolhida") || "--/--/----";
    }

    const resumoHorario = document.getElementById("resumo-horario");
    if (resumoHorario) {
        resumoHorario.textContent = localStorage.getItem("horarioEscolhido") || "--:--";
    }

    const resumoValor = document.getElementById("resumo-valor");
    if (resumoValor) {
        resumoValor.textContent = localStorage.getItem("valorTotal") || "R$ 0,00";
    }
}

// PARTE 1: Roda quando você clica em "CONFIRMAR AGENDAMENTO"
function finalizarAgendamento() {
    const inputNome = document.getElementById("input-nome");
    const inputTelefone = document.getElementById("input-telefone");

    const nome = inputNome ? inputNome.value.trim() : "";
    const telefone = inputTelefone ? inputTelefone.value.trim() : "";

    const servico = localStorage.getItem("servicosEscolhidos");
    const profissional = localStorage.getItem("profissionalEscolhido");
    const data = localStorage.getItem("dataEscolhida");
    const horario = localStorage.getItem("horarioEscolhido");

    // Se faltar algum dado, avisa e não sai da página
    if (!nome || !telefone || !servico || !profissional || !data || !horario) {
        alert("Por favor, preencha todos os dados antes de confirmar!");
        return;
    }

    // Salva nome, telefone e uma marca dizendo que o agendamento foi finalizado
    localStorage.setItem("nomeCliente", nome);
    localStorage.setItem("telefoneCliente", telefone);
    localStorage.setItem("agendamentoConfirmado", "sim");

    // Vai para o index.html
    window.location.href = "index.html";
}

// PARTE 2: Roda automaticamente assim que o index.html carrega
const cardConfirmacao = document.getElementById("card-confirmacao") || document.getElementById("card-confirmação");

// Filtro: só executa no index.html (onde a div existe)
if (cardConfirmacao) {
    const confirmado = localStorage.getItem("agendamentoConfirmado");

    if (confirmado === "sim") {
        const elNome = document.getElementById("conf-nome");
        const elTel = document.getElementById("conf-telefone");
        const elServ = document.getElementById("conf-servico");
        const elProf = document.getElementById("conf-profissional");
        const elData = document.getElementById("conf-data");
        const elHora = document.getElementById("conf-horario");
        const elValor = document.getElementById("conf-valor");

        if (elNome) elNome.textContent = localStorage.getItem("nomeCliente") || "";
        if (elTel) elTel.textContent = localStorage.getItem("telefoneCliente") || "";
        if (elServ) elServ.textContent = localStorage.getItem("servicosEscolhidos") || "";
        if (elProf) elProf.textContent = localStorage.getItem("profissionalEscolhido") || "";
        if (elData) elData.textContent = localStorage.getItem("dataEscolhida") || "";
        if (elHora) elHora.textContent = localStorage.getItem("horarioEscolhido") || "";
        if (elValor) elValor.textContent = localStorage.getItem("valorTotal") || "R$ 0,00";

        // Mostra a div no index.html!
        cardConfirmacao.style.display = "block";
    } else {
        // Se ninguém agendou ainda, mantém oculta
        cardConfirmacao.style.display = "none";
    }
}

