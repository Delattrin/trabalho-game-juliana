 const form = document.getElementById("quizForm");
        const resultado = document.getElementById("resultado");

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            let pontos = 0;
            resultado.classList.remove("d-none");
            resultado.innerHTML = "";

            // PEGANDO RESPOSTAS
            const q1 = document.querySelector("input[name='q1']:checked");
            const q2 = document.querySelectorAll("input[name='q2']:checked");
            const q3 = document.querySelector("select[name='q3']").value;

            // VALIDAÇÃO SIMPLES
            if (!q1 || q2.length === 0 || q3 === "") {
                resultado.innerHTML = `<h4 class="text-danger">⚠️ Responda todas as perguntas!</h4>`;
                return;
            }

            // CORREÇÃO
            if (q1.value === "charmander") pontos++;

            const corretasQ2 = ["agua", "voador"];
            const marcadas = [...q2].map(item => item.value);

            const acertouQ2 =
                marcadas.length === corretasQ2.length &&
                marcadas.every(v => corretasQ2.includes(v));

            if (acertouQ2) pontos++;

            if (q3 === "pikachu") pontos++;

            // MENSAGEM FINAL
            let msg = "";

            if (pontos === 3) msg = "🔥 Mestre Pokémon! Você acertou tudo!";
            else if (pontos === 2) msg = "⚡ Mandou bem, continue treinando!";
            else msg = "💤 Parece que você precisa capturar mais conhecimento!";

            resultado.innerHTML = `
                <h4>${msg}</h4>
                <p>Pontuação: <strong>${pontos}/3</strong></p>
            `;

            // BOTÃO REINICIAR
            const btn = document.createElement("button");
            btn.textContent = "Tentar novamente";
            btn.className = "btn btn-warning mt-3";
            btn.onclick = () => location.reload();

            resultado.appendChild(btn);
        });