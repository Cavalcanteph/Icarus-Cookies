const listaProdutos = [
    { nome: "Cookie Classic", preco: 10.00 },
    { nome: "Cookie Oreo", preco: 12.00 },
    { nome: "Palha Italiana Tradicional", preco: 5.00 },
    { nome: "Palha Italiana Chocolate", preco: 6.00 }
];

//  PREENCHER O SELECT COM UM LOOP
const selectProduto = document.getElementById("produto");

// Limpa opções manuais 
selectProduto.innerHTML = ""; 

// Cria a opção padrão
const defaultOption = document.createElement("option");
defaultOption.text = "Selecione um produto...";
defaultOption.value = "0";
selectProduto.appendChild(defaultOption);

// Loop (forEach) para criar as opções dinamicamente
listaProdutos.forEach(function(produto) {
    const option = document.createElement("option");
    option.value = produto.preco; // O valor será o preço
    option.text = `${produto.nome} - R$ ${produto.preco.toFixed(2)}`;
    selectProduto.appendChild(option);
});

//  SIMULADOR DE COMPRA 
document.getElementById("formSimulador").addEventListener("submit", function(e) {
    e.preventDefault();

    const preco = Number(selectProduto.value);
    const qtd = Number(document.getElementById("quantidade").value);
    const resultado = document.getElementById("resultado");

    // Validação básica (Condicional)
    if (preco === 0) {
        resultado.textContent = "Por favor, selecione um produto!";
        resultado.style.color = "red";
        return;
    }

    if (qtd <= 0) {
        resultado.textContent = "Informe uma quantidade válida!";
        resultado.style.color = "red";
        return;
    }

    // Cálculo Lógico
    const total = preco * qtd;
    resultado.style.color = "var(--cor-destaque-azul)";
    resultado.textContent = `Total: R$ ${total.toFixed(2)}`;
});

//  FORMULÁRIO DE CONTATO 
document.getElementById("formContato").addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const msg = document.getElementById("mensagem").value;
    const feedback = document.getElementById("msgContato");

    if (nome === "" || telefone === "" || msg === "") {
        feedback.textContent = "Preencha todos os campos!";
        feedback.style.color = "red";
        return;
    }

    feedback.textContent = `Obrigado, ${nome}! Mensagem enviada com sucesso.`;
    feedback.style.color = "green";
    
    // Limpar formulário após envio
    e.target.reset();
});