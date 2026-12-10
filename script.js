
document.addEventListener("DOMContentLoaded", () => {

    // MENU RESPONSIVO
    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            const aberto = nav.classList.toggle("open");

            menuToggle.textContent = aberto ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", String(aberto));
            menuToggle.setAttribute(
                "aria-label",
                aberto ? "Fechar menu" : "Abrir menu"
            );
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menu");
            });
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                nav.classList.remove("open");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // ANIMAÇÕES AO ROLAR A PÁGINA
    const elementos = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver((entradas, observer) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observer.unobserve(entrada.target);
                }
            });
        }, {
            threshold: 0.12
        });

        elementos.forEach(elemento => observador.observe(elemento));
    } else {
        elementos.forEach(elemento => elemento.classList.add("visible"));
    }

    // GALERIA: AMPLIAR FOTOGRAFIAS
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");

    if (lightbox && lightboxImage) {
        document.querySelectorAll(".gallery-card").forEach(card => {
            card.addEventListener("click", () => {
                const imagem = card.dataset.image;

                if (!imagem) return;

                lightboxImage.src = imagem;
                lightboxImage.alt = card.querySelector("img")?.alt || "Imagem ampliada";
                lightbox.classList.add("open");
                lightbox.setAttribute("aria-hidden", "false");
                document.body.style.overflow = "hidden";
                lightboxClose?.focus();
            });
        });

        function fecharGaleria() {
            lightbox.classList.remove("open");
            lightbox.setAttribute("aria-hidden", "true");
            lightboxImage.src = "";
            document.body.style.overflow = "";
        }

        lightboxClose?.addEventListener("click", fecharGaleria);

        lightbox.addEventListener("click", event => {
            if (event.target === lightbox) {
                fecharGaleria();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && lightbox.classList.contains("open")) {
                fecharGaleria();
            }
        });
    }

});
