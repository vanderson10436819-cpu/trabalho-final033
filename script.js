
// Menu responsivo
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("open");

        const aberto = menu.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", aberto);
        menuToggle.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );
    });
}

// Destaca a página atual no menu
const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".menu a").forEach(link => {
    if (link.getAttribute("href") === paginaAtual) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

// Formulário de contato
const formulario = document.querySelector("#contact-form");

if (formulario) {
    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const status = document.querySelector("#form-status");
        const botao = formulario.querySelector("button");

        const nome = document.querySelector("#nome").value.trim();
        const email = document.querySelector("#email").value.trim();
        const mensagem = document.querySelector("#mensagem").value.trim();

        if (!nome || !email || !mensagem) {
            status.textContent = "Preencha todos os campos.";
            return;
        }

        botao.disabled = true;
        botao.textContent = "Enviando...";

        try {
            if (!window.supabaseClient) {
                throw new Error("Supabase ainda não foi configurado.");
            }

            const { error } = await window.supabaseClient
                .from("contatos_caladao")
                .insert([{ nome, email, mensagem }]);

            if (error) throw error;

            status.textContent = "Mensagem enviada com sucesso!";
            formulario.reset();

        } catch (erro) {
            console.error(erro);
            status.textContent =
                "Não foi possível enviar. Verifique a configuração do sistema.";
        } finally {
            botao.disabled = false;
            botao.textContent = "Enviar mensagem";
        }
    });
}
