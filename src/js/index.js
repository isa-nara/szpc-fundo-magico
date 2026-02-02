document.addEventListener("DOMContentLoaded", function () {
	// Objetivo:
	// Enviar um texto de um formulário para uma API do n8n e exibir o resultado do código html, css e colocar a animação no fundo da tela do site.
	// Passos:
	// 1. No JavaScript, pegar o evento de submit do formulário para evitar o recarregamento da página.
	const formulario = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description");

	formulario.addEventListener("submit", async function (evento) {
		evento.preventDefault(); // Evita o recarregamento da página

	// 2. Obter o valor digitado pelo usuário no campo de texto.
		const descricao = descricaoInput.value;
		if(!descricao){
			return;
		}

	// 3. Exibir um indicador de carregamento enquanto a requisição está sendo processada.
		mostrarcarregamento(true);

	// 4. Fazer uma requisição HTTP (POST) para a API do n8n, enviando o texto do formulário no corpo da requisição em formato JSON.
		try{
			const resposta = await fetch("https://isa-nara.app.n8n.cloud/webhook/fundo-magico", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ descricao }),
			});

            const dados = await resposta.json();
            console.log(dados);

		} catch (error) {
			console.error("Erro ao enviar a requisição:", error);
		} finally{
			mostrarcarregamento(false);
		}
	});

		function mostrarcarregamento(estaCarregando) {
			const botaoEnviar = document.getElementById('generate-btn');
			if (estaCarregando) {
				botaoEnviar.textContent = "Carregando Background...";
			} else {
				botaoEnviar.textContent = "Gerar Background Mágico";
			}
		}
	});
