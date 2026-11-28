async function salvarProduto() {
    const inputFile = document.getElementById("foto");
    const mensagem = document.getElementById("mensagem");
    if (mensagem) mensagem.innerHTML = "";

    const formData = new FormData();
    formData.append("nome", document.getElementById("nome")?.value ?? "");
    formData.append("quantidade", document.getElementById("quantidade")?.value ?? "");
    formData.append("preco", document.getElementById("preco")?.value ?? "");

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

        const textoResposta = await resposta.text();
        console.log("Resposta bruta do PHP:", textoResposta);
        const dados = JSON.parse(textoResposta);

        if (resposta.ok && dados.sucesso) {
            if (typeof Swal !== "undefined") {
                await Swal.fire({
                    icon: "success",
                    title: "Sucesso!",
                    text: dados.mensagem
                });
            }

            if (dados.redirecionar) {
                window.location.href = dados.redirecionar;
            }
        } else if (mensagem) {
            mensagem.innerHTML = dados.mensagem || "Não foi possível salvar o produto.";
            mensagem.style.color = "red";
        }
    } catch (erro) {
        if (mensagem) {
            mensagem.innerHTML = erro.message || "Erro de comunicação com o servidor.";
            mensagem.style.color = "red";
        }
    }
}

async function alterarProduto() {
    const id = document.getElementById("id")?.value ?? "";
    const nome = document.getElementById("nome")?.value ?? "";
    const quantidade = document.getElementById("quantidade")?.value ?? "";
    const preco = document.getElementById("preco")?.value ?? "";
    const mensagem = document.getElementById("mensagem");

    if (mensagem) mensagem.innerHTML = "";

    const produto = {
        id: id,
        nome: nome,
        quantidade: quantidade,
        preco: preco
    };

    try {
        const resposta = await fetch(
            "http://localhost/Underground-Ring/controladores/rota.php?acao=alterarProduto",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(produto)
            }
        );

        const textoResposta = await resposta.text();
        console.log("Resposta bruta do PHP:", textoResposta);
        const dados = JSON.parse(textoResposta);

        if (resposta.ok && dados.sucesso) {
            if (typeof Swal !== "undefined") {
                await Swal.fire({
                    icon: "success",
                    title: "Sucesso!",
                    text: dados.mensagem
                });
            }

            if (dados.redirecionar) {
                window.location.href = dados.redirecionar;
            }
        } else if (mensagem) {
            mensagem.innerHTML = dados.mensagem || "Não foi possível alterar o produto.";
            mensagem.style.color = "red";
        }
    } catch (erro) {
        if (mensagem) {
            mensagem.innerHTML = erro.message || "Erro de comunicação com o servidor.";
            mensagem.style.color = "red";
        }
    }
}

async function excluirProduto(id) {
    const mensagem = document.getElementById("mensagem");
    if (mensagem) mensagem.innerHTML = "";

    try {
        const resposta = await fetch(
            "http://localhost/Underground-Ring/controladores/rota.php?acao=excluirProduto",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id: id })
            }
        );

        const textoResposta = await resposta.text();
        console.log("Resposta bruta do PHP:", textoResposta);
        const dados = JSON.parse(textoResposta);

        if (resposta.ok && dados.sucesso) {
            if (typeof Swal !== "undefined") {
                await Swal.fire({
                    icon: "success",
                    title: "Sucesso!",
                    text: dados.mensagem
                });
            }

            if (dados.redirecionar) {
                window.location.href = dados.redirecionar;
            }
        } else if (mensagem) {
            mensagem.innerHTML = dados.mensagem || "Não foi possível excluir o produto.";
            mensagem.style.color = "red";
        }
    } catch (erro) {
        if (mensagem) {
            mensagem.innerHTML = erro.message || "Erro de comunicação com o servidor.";
            mensagem.style.color = "red";
        }
    }
}