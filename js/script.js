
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
    }

    // ANIMAÇÕES AO ROLAR A PÁGINA
    const elementos = document.querySelectorAll(
        ".reveal, .section-heading, .feature-card, .attraction-card"
    );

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

        elementos.forEach(elemento => {
            elemento.classList.add("reveal");
            observador.observe(elemento);
        });
    } else {
        elementos.forEach(elemento => {
            elemento.classList.add("visible");
        });
    }

    // GALERIA DE FOTOS
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");

    if (lightbox && lightboxImage) {

        document.querySelectorAll(".gallery-card").forEach(card => {
            card.addEventListener("click", () => {
                const imagem = card.dataset.image;

                if (!imagem) return;

                const imagemDaGaleria = card.querySelector("img");

                lightboxImage.src = imagem;
                lightboxImage.alt = imagemDaGaleria
                    ? imagemDaGaleria.alt
                    : "Fotografia ampliada da Pedra do Caladão";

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
            if (
                event.key === "Escape" &&
                lightbox.classList.contains("open")
            ) {
                fecharGaleria();
            }
        });
    }

});
