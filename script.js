
document.getElementById("cep").addEventListener("blur", (evento)=> {

    const elemento = evento.target;
    const cepInformado = elemento.value;
    
    if(!(cepInformado.length === 8) || isNaN(cepInformado))
        return;
 
    //Fetch API

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {

            // Processamento dos dados

            if(!data.erro){

                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;

                salvarDados();

            }else{

                alert("CEP não encontrado.")
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP: ", error));
});

// Web Storage API - Salvar

function salvarDados(){

    const usuario = {

        cep: document.getElementById("cep").value,
        logradouro: document.getElementById("logradouro").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
        numero: document.getElementById("numero").value
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));
}

// Botão de Salvar e impedir recarregamento da página

document.querySelector("form").addEventListener("submit", (e) => {

    e.preventDefault(); 

    salvarDados();

    alert("Dados salvos com sucesso!");
});

// Web Storage API - Restaurar dados

window.addEventListener("load", () => {

    const dadosSalvos = localStorage.getItem("usuario");

    if(dadosSalvos){

        const usuario = JSON.parse(dadosSalvos);

        document.getElementById("cep").value = usuario.cep;
        document.getElementById("logradouro").value = usuario.logradouro;
        document.getElementById("bairro").value = usuario.bairro;
        document.getElementById("cidade").value = usuario.cidade;
        document.getElementById("estado").value = usuario.estado;
        document.getElementById("numero").value = usuario.numero;
    }
});