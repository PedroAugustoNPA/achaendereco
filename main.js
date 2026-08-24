function limparJSONcep(dados) {
    return {
        ZIPCODE: dados.cep,
        logradouro: dados.logradouro,
        bairronovo: dados.bairro,
        cidade: dados.localidade,
        UF: dados.uf,
        observacao: dados.complemento,
        ZIPIBGE: dados.ibge
    };
}

async function buscarCep(cep) {
    try{    
        const url = `https://viacep.com.br/ws/${cep}/json/`;

        const resp = await fetch(url);
        
        if(!resp.ok){
            throw new Error(`Erro HTTP: $(resp.status)`)
        }
        const dados = await resp.json();
        return dados;
    } catch(erro){
        console.error("Falha", erro.message);
    }

}

async function buscarEndereco(uf, cidade, logradouro) {
    try{    
        const url = `https://viacep.com.br/ws/${uf}/${cidade}/${logradouro}/json/`;

        const resp = await fetch(url);

        if(!resp.ok){
            throw new Error (`Erro HTTP: ${resp.status}`)
        }
        const dados = await resp.json();
        return dados;
    } catch (erro){
        console.error("Falha", erro.message);
    }
    
}

function mostrarResultado(resultado) {
    const listaEnderecos = document.getElementById("lista-enderecos");

    listaEnderecos.innerHTML = "";

    if (!resultado || (Array.isArray(resultado) && resultado.length === 0)) {
        const elemento = document.createElement("p");
        elemento.textContent = "Nenhum endereço encontrado.";
        listaEnderecos.appendChild(elemento);
        return;
    }

    if (!Array.isArray(resultado)) {
        const endereco = limparJSONcep(resultado);

        const elemento = document.createElement("p");
        elemento.textContent = `${endereco.ZIPCODE} - ${endereco.logradouro} - ${endereco.bairronovo}`;

        listaEnderecos.appendChild(elemento);
        return;
    }

    const resultadoLimpo = resultado.map(limparJSONcep);

    resultadoLimpo.forEach(endereco => {
        const elemento = document.createElement("p");
        elemento.textContent = `${endereco.ZIPCODE} - ${endereco.logradouro} - ${endereco.bairronovo} - ${endereco.observacao}`;

        listaEnderecos.appendChild(elemento);
    });
}

const botaoCep = document.getElementById("buscar-cep");

botaoCep.addEventListener("click", async () => {
    const inputCep = document.getElementById("cep");
    const valorCep = inputCep.value;

    const resultado = await buscarCep(valorCep);

    mostrarResultado(resultado);
});

const botaoEndereco = document.getElementById("buscar-endereco");

botaoEndereco.addEventListener("click", async () => {
    const uf = document.getElementById("uf").value;
    const cidade = document.getElementById("cidade").value;
    const logradouro = document.getElementById("logradouro").value;

    const resultado = await buscarEndereco(uf, cidade, logradouro);

    mostrarResultado(resultado);
});