function initAnimations() {
    // Registra o plugin
    gsap.registerPlugin(ScrollTrigger);

    // Asegúrate de envolver esto en tu script principal
    const openMenuBtn = document.getElementById('open-menu');
    const closeMenuBtn = document.getElementById('close-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    const mobileMenu = document.getElementById('mobile-menu');

    // Timeline de GSAP
    const navTl = gsap.timeline({ paused: true, reversed: true });

    navTl.set(menuOverlay, { display: "block" })
        .to(menuOverlay, { opacity: 1, duration: 0.3 })
        .to(mobileMenu, {
            x: 0,
            duration: 0.5,
            ease: "power3.out"
        }, "-=0.2")
        .from(".mobile-link", {
            x: 30,
            opacity: 0,
            stagger: 0.1,
            duration: 0.3
        }, "-=0.3");

    // Funciones para abrir y cerrar
    function toggleMobileMenu() {
        if (navTl.reversed()) {
            navTl.play();
            document.body.style.overflow = 'hidden'; // Evita scroll
        } else {
            navTl.reverse();
            document.body.style.overflow = ''; // Habilita scroll
        }
    }

    // Listeners
    openMenuBtn.onclick = toggleMobileMenu;
    closeMenuBtn.onclick = toggleMobileMenu;
    menuOverlay.onclick = toggleMobileMenu;

    // Cerrar al pulsar un enlace
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.onclick = toggleMobileMenu;
    });


    // 1. Revelação das Seções
    gsap.utils.toArray("section").forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            y: 30,
            duration: 1,
            ease: "power2.out"
        });
    });

    // 2. Efeito Cascata nos Cards (Planos) - VERSÃO DEFINITIVA
    const pricingCards = gsap.utils.toArray("#planos .grid > div");

    if (pricingCards.length > 0) {
        gsap.from(pricingCards, {
            scrollTrigger: {
                trigger: "#planos .grid",
                start: "top 85%", // Dispara um pouco antes para garantir visibilidade
                toggleActions: "play none none none"
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.2, // Faz um por um: Mensal -> Trimestral -> Personalizado
            ease: "power2.out",
            clearProps: "all" // IMPORTANTE: Remove qualquer estilo do GSAP após terminar (força voltar ao CSS original)
        });
    }

    // Animação da Seção de Contato
    gsap.from("#contato .bg-surface-bright", {
        scrollTrigger: {
            trigger: "#contato",
            start: "top 80%",
        },
        opacity: 0,
        x: -30, // Vem levemente da esquerda
        duration: 1,
        ease: "power2.out",
        clearProps: "all"
    });

    gsap.from("#contato iframe", {
        scrollTrigger: {
            trigger: "#contato",
            start: "top 80%",
        },
        opacity: 0,
        x: 30, // O mapa vem da direita
        duration: 1,
        delay: 0.2,
        ease: "power2.out",
        clearProps: "all"
    });

    // Animação da Section Horário
    if (document.querySelector("#horario")) {
        gsap.from(".schedule-card", {
            scrollTrigger: {
                trigger: "#horario",
                start: "top 80%",
            },
            opacity: 0,
            scale: 0.9,
            y: 30,
            stagger: 0.3,
            duration: 1,
            ease: "power4.out",
            clearProps: "all"
        });
    };

    // Animación para la sección de Equipo
    gsap.from("#equipo .text-center > *", {
        scrollTrigger: {
            trigger: "#equipo",
            start: "top 80%", // Se activa cuando el top de la sección llega al 80% de la pantalla
        },
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from("#equipo .group", {
        scrollTrigger: {
            trigger: "#equipo .grid",
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.3, // Esto hace que el primer coach aparezca y luego el segundo
        ease: "power4.out"
    });

    // Efecto sutil extra para la línea de color primary
    gsap.from("#equipo .bg-primary", {
        scrollTrigger: {
            trigger: "#equipo",
            start: "top 80%",
        },
        scaleX: 0,
        transformOrigin: "center",
        duration: 1,
        delay: 0.5,
        ease: "expo.out"
    });


    // 1. Configuración GTM inicial
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}

// 2. Elementos
const banner = document.getElementById('cookie-banner');
const modal = document.getElementById('cookie-modal');

// 3. Función para actualizar consentimiento en GTM
function updateConsent(analytics, marketing) {
    const consentObj = {
        'analytics_storage': analytics ? 'granted' : 'denied',
        'ad_storage': marketing ? 'granted' : 'denied'
    };
    
    gtag('consent', 'update', consentObj);
    localStorage.setItem('cookie-prefs', JSON.stringify(consentObj));
    
    // Disparamos evento para GTM
    window.dataLayer.push({
        'event': 'consent_updated',
        'analytics_allowed': analytics,
        'marketing_allowed': marketing
    });

    closeAll();
}

// 4. Acciones de botones
document.getElementById('accept-all').onclick = () => updateConsent(true, true);
document.getElementById('reject-all').onclick = () => updateConsent(false, false);

document.getElementById('open-settings').onclick = () => modal.classList.replace('hidden', 'flex');

document.getElementById('save-settings').onclick = () => {
    const ana = document.getElementById('check-analytics').checked;
    const mark = document.getElementById('check-marketing').checked;
    updateConsent(ana, mark);
};

// 5. Mostrar banner si no hay decisión
if (!localStorage.getItem('cookie-prefs')) {
    gsap.to(banner, { y: 0, duration: 1, delay: 1, ease: "power4.out" });
}

function closeAll() {
    gsap.to([banner, modal], { opacity: 0, duration: 0.5, onComplete: () => {
        banner.style.display = 'none';
        modal.style.display = 'none';
    }});
};

const cookieAnchor = document.getElementById('cookie-anchor');

// Abrir el modal desde el botón flotante
cookieAnchor.onclick = () => {
    // Al abrir desde el ancla, forzamos que el modal se vea
    modal.classList.replace('hidden', 'flex');
    gsap.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    
    // Sincronizar los checkboxes con lo que hay guardado
    const savedPrefs = JSON.parse(localStorage.getItem('cookie-prefs'));
    if (savedPrefs) {
        document.getElementById('check-analytics').checked = savedPrefs.analytics_storage === 'granted';
        document.getElementById('check-marketing').checked = savedPrefs.ad_storage === 'granted';
    }
};

// Modificamos la función closeAll para que solo oculte, no elimine
function closeAll() {
    gsap.to([banner, modal], { 
        opacity: 0, 
        duration: 0.5, 
        onComplete: () => {
            banner.style.display = 'none';
            modal.classList.replace('flex', 'hidden');
            // Reset de opacidad para futuros usos
            gsap.set([banner, modal], { opacity: 1 });
        }
    });
}

    console.log("🔥 GSAP: Sistema de animação ativo.");
}

// Tenta inicializar. Se o GSAP não carregar a tempo, ele espera 500ms e tenta de novo.
function checkGsap() {
    if (typeof gsap !== "undefined") {
        initAnimations();
    } else {
        console.log("Aguardando GSAP...");
        setTimeout(checkGsap, 500);
    }
}

window.addEventListener('load', checkGsap);