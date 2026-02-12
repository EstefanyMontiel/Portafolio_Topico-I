
// ===================================
// NAVEGACIÓN ENTRE SECCIONES
// ===================================
/**
 * Configura la navegación desde el menú principal
 */
function initSectionNavigation() {
    const opcionCards = document.querySelectorAll('.opcion-card');
    const sections = document.querySelectorAll('section');
    const btnVolver = document.querySelectorAll('.btn-volver');

    // Navegación desde menú principal
    opcionCards.forEach(card => {
        card.addEventListener('click', () => {
            const targetSection = card.getAttribute('data-section');
            navigateToSection(targetSection, sections);
        });
    });

    // Botones de volver
    btnVolver.forEach(btn => {
        btn.addEventListener('click', () => {
            navigateToSection('menu-principal', sections);
        });
    });
}

/**
 * Navega a una sección específica
 */
function navigateToSection(targetId, sections) {
    // Ocultar todas las secciones
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar sección objetivo
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ===================================
// MAPA INTERACTIVO - NIVELES
// ===================================

/**
 * Inicializa la funcionalidad de expansión de niveles
 */
function initPyramidLevels() {
    const levels = document.querySelectorAll('.level');
    
    levels.forEach(level => {
        level.addEventListener('click', (event) => {
            handleLevelClick(level, levels);
        });
    });
}

/**
 * Maneja el clic en un nivel de la pirámide
 */
function handleLevelClick(clickedLevel, allLevels) {
    // Cerrar otros niveles
    allLevels.forEach(level => {
        if (level !== clickedLevel) {
            level.classList.remove('expanded');
        }
    });

    // Toggle nivel actual
    clickedLevel.classList.toggle('expanded');
}

// ===================================
// ANIMACIONES DE ENTRADA
// ===================================

/**
 * Configura el observador de intersección para animaciones
 */
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

/**
 * Callback del observador de intersección
 */
function handleIntersection(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}

/**
 * Animación escalonada de niveles al cargar la página
 */
function animatePyramidLevelsOnLoad() {
    const levels = document.querySelectorAll('.level');
    
    levels.forEach((level, index) => {
        // Establecer estado inicial
        level.style.opacity = '0';
        level.style.transform = 'translateX(-50px)';
        
        // Animar con delay escalonado
        setTimeout(() => {
            level.style.transition = 'all 0.6s ease';
            level.style.opacity = '1';
            level.style.transform = 'translateX(0)';
        }, index * 100);
    });
}

// ===================================
// UTILIDADES
// ===================================

/**
 * Función para debugging (opcional)
 */
function logDebugInfo() {
    console.log('🎓 Taxonomía de Bloom - Era Digital');
    console.log('✅ Scripts cargados correctamente');
}

// ===================================
// INICIALIZACIÓN
// ===================================

/**
 * Función principal de inicialización
 * Se ejecuta cuando el DOM está completamente cargado
 */
function init() {
    // Inicializar funcionalidades
    initSectionNavigation();
    initPyramidLevels();
    initIntersectionObserver();
    
    // Animaciones de carga
    animatePyramidLevelsOnLoad();
    
    // Log de debug (opcional)
    logDebugInfo();
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===================================
// EXPORTAR FUNCIONES (si se usa módulos)
// ===================================

// Descomenta si usas módulos ES6
/*
export {
    initHamburgerMenu,
    initSectionNavigation,
    initPyramidLevels,
    navigateToSection,
    handleLevelClick
};
*/