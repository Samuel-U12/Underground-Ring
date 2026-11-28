async function SalvarProduto() {
    const inputFile = document.getElementById("foto");
    const formData = new FormData();

    formData.append("nome", document.getElementById("nome").value);
    formData.append("quantidade", document.getElementById("quantidade").value);
    formData.append("preco", document.getElementById("preco").value);

    if (inputFile && inputFile.files.length > 0) {
        formData.append("foto", inputFile.files[0]);
    }

    try {
        const resposta = await fetch(
            "http://localhost/Underground-Ring/controladores/rota.php?acao=salvarProduto",
            {
                method: "POST",
                body: formData
            }
        );

        const resultado = await resposta.json();

        if (!resposta.ok || resultado.sucesso === false) {
            throw new Error(resultado.mensagem || "Erro ao salvar produto");
        }

        console.log("Sucesso:", resultado);
        alert("Produto cadastrado com sucesso!");
    } catch (erro) {
        console.error("Erro ao enviar:", erro);
        alert("Erro ao cadastrar produto: " + erro.message);
    }
};

async function AlterarProduto() {
    const nome = document.getElementById("nome").value;
    const quantidade = document.getElementById("quantidade").value;
    const preco = document.getElementById("preco").value;
    
    const alterarProduto = {
        nome:nome,
        quantidade:quantidade,
        preco:preco
    }
    try{
        const resposta = await fetch(
        "http://localhost/agenda/controladores/rota.php?acao=alterarProduto",{
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body:JSON.stringify(Produto)
        });
        const dados = await resposta.json();
       
        if(resposta.ok){
            Swal.fire(
                {
                    icon:'success',
                    title:'Sucesso!',
                    text: dados.mensagem
                }
            )
        }
    }
}