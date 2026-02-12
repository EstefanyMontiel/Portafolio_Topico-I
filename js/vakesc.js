// ========================================
// Configuración y Constantes
// ========================================

const VAK_KEYWORDS = {
    visual: [
        'ver', 'mirar', 'observar', 'imagen', 'color', 'brillo', 'visualizar',
        'diagrama', 'gráfico', 'ilustración', 'video', 'ver', 'claridad',
        'perspectiva', 'enfoque', 'apariencia', 'vista', 'mostrar', 'revelar',
        'dibujo', 'esquema', 'mapa', 'fotografía', 'visual', 'claro', 'oscuro'
    ],
    auditivo: [
        'escuchar', 'oír', 'sonido', 'ruido', 'música', 'hablar', 'decir',
        'discutir', 'explicar', 'conversar', 'preguntar', 'responder', 'voz',
        'tono', 'ritmo', 'melodía', 'alto', 'bajo', 'silencio', 'resonar',
        'murmurar', 'gritar', 'susurrar', 'audio', 'pronunciar', 'expresar'
    ],
    kinestesico: [
        'hacer', 'tocar', 'sentir', 'mover', 'practicar', 'experimentar',
        'manipular', 'construir', 'probar', 'intentar', 'actuar', 'ejercicio',
        'movimiento', 'acción', 'físico', 'táctil', 'manos', 'cuerpo',
        'sensación', 'temperatura', 'textura', 'presión', 'bailar', 'caminar',
        'correr', 'ejecutar', 'realizar'
    ]
};

const DESCRIPTIONS = {
    visual: 'Tienes un estilo de aprendizaje predominantemente VISUAL. Aprendes mejor cuando la información se presenta de forma gráfica, con imágenes, diagramas, colores y representaciones visuales. Te beneficias de videos, mapas mentales y esquemas.',
    auditivo: 'Tienes un estilo de aprendizaje predominantemente AUDITIVO. Aprendes mejor escuchando, participando en discusiones y explicando conceptos en voz alta. Te benefician las conferencias, podcasts y debates.',
    kinestesico: 'Tienes un estilo de aprendizaje predominantemente KINESTÉSICO. Aprendes mejor haciendo, experimentando y con actividades prácticas. Te benefician los experimentos, las simulaciones y la práctica directa.'
};

// ========================================
// Menú Móvil
// ========================================

class MobileMenu {
    constructor() {
        this.menuToggle = document.querySelector('.menu-toggle');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }
    
    init() {
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => this.toggle());
        }
        
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.close());
        });
    }
    
    toggle() {
        this.navMenu.classList.toggle('active');
    }
    
    close() {
        this.navMenu.classList.remove('active');
    }
}

// ========================================
// Navegación con Scroll
// ========================================

class StickyNavbar {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.15)';
            } else {
                this.navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            }
        });
    }
}

// ========================================
// Analizador de Test VAK
// ========================================

class VAKAnalyzer {
    constructor() {
        this.form = document.getElementById('testForm');
        this.input = document.getElementById('userInput');
        this.resultado = document.getElementById('resultado');
        
        this.init();
    }
    
    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.analyze();
        });
    }
    
    /**
     * Normaliza el texto para facilitar el análisis
     */
    normalizeText(text) {
        return text
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Eliminar acentos
            .replace(/[^\w\s]/g, ' '); // Reemplazar puntuación con espacios
    }
    
    /**
     * Analiza el texto y cuenta las palabras clave de cada categoría
     */
    analyze() {
        const text = this.normalizeText(this.input.value);
        const words = text.split(/\s+/);
        
        const scores = {
            visual: 0,
            auditivo: 0,
            kinestesico: 0
        };
        
        // Contar coincidencias
        words.forEach(word => {
            Object.keys(VAK_KEYWORDS).forEach(category => {
                const normalizedKeywords = VAK_KEYWORDS[category].map(k => 
                    this.normalizeText(k)
                );
                
                if (normalizedKeywords.includes(word)) {
                    scores[category]++;
                }
            });
        });
        
        // Calcular total y porcentajes
        const total = Object.values(scores).reduce((a, b) => a + b, 0);
        
        if (total === 0) {
            this.showError();
            return;
        }
        
        const percentages = {
            visual: Math.round((scores.visual / total) * 100),
            auditivo: Math.round((scores.auditivo / total) * 100),
            kinestesico: Math.round((scores.kinestesico / total) * 100)
        };
        
        // Determinar el tipo dominante
        const dominant = Object.keys(scores).reduce((a, b) => 
            scores[a] > scores[b] ? a : b
        );
        
        this.displayResult(dominant, percentages);
    }
    
    /**
     * Muestra un mensaje de error si no se detectan palabras clave
     */
    showError() {
        alert('No se pudieron detectar suficientes palabras clave. Por favor, describe con más detalle cómo prefieres aprender.');
    }
    
    /**
     * Muestra los resultados del análisis
     */
    displayResult(type, percentages) {
        // Actualizar tipo dominante
        const typeColors = {
            visual: '#3b82f6',
            auditivo: '#10b981',
            kinestesico: '#f59e0b'
        };
        
        document.getElementById('tipoNombre').textContent = type.toUpperCase();
        document.getElementById('tipoNombre').style.color = typeColors[type];
        document.getElementById('tipoPorcentaje').textContent = percentages[type] + '%';
        document.getElementById('tipoDescripcion').textContent = DESCRIPTIONS[type];
        
        // Actualizar barras
        this.updateBar('visual', percentages.visual);
        this.updateBar('auditivo', percentages.auditivo);
        this.updateBar('kinestesico', percentages.kinestesico);
        
        // Mostrar resultado con animación
        this.resultado.classList.remove('hidden');
        this.resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    /**
     * Actualiza una barra de progreso con animación
     */
    updateBar(type, percentage) {
        const bar = document.getElementById(`${type}Bar`);
        const percentText = document.getElementById(`${type}Percent`);
        
        // Resetear
        bar.style.width = '0%';
        
        // Animar
        setTimeout(() => {
            bar.style.width = percentage + '%';
            percentText.textContent = percentage + '%';
        }, 100);
    }
}

// ========================================
// Galería con Modal (Opcional - Mejora)
// ========================================

class Gallery {
    constructor() {
        this.items = document.querySelectorAll('.galeria-item');
        this.init();
    }
    
    init() {
        this.items.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                this.openModal(img.src, img.alt);
            });
        });
    }
    
    openModal(src, alt) {
        // Crear modal dinámicamente
        const modal = document.createElement('div');
        modal.className = 'modal-gallery';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <img src="${src}" alt="${alt}">
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Cerrar modal
        const closeBtn = modal.querySelector('.modal-close');
        const closeModal = () => {
            modal.remove();
            document.body.style.overflow = '';
        };
        
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Añadir estilos del modal si no existen
        if (!document.getElementById('modal-styles')) {
            const styles = document.createElement('style');
            styles.id = 'modal-styles';
            styles.textContent = `
                .modal-gallery {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2000;
                    animation: fadeIn 0.3s ease;
                }
                .modal-content {
                    position: relative;
                    max-width: 90%;
                    max-height: 90%;
                }
                .modal-content img {
                    max-width: 100%;
                    max-height: 90vh;
                    border-radius: 10px;
                }
                .modal-close {
                    position: absolute;
                    top: -40px;
                    right: 0;
                    color: white;
                    font-size: 40px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .modal-close:hover {
                    transform: scale(1.2);
                }
            `;
            document.head.appendChild(styles);
        }
    }
}

// ========================================
// Smooth Scroll para navegación
// ========================================

class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.init();
    }
    
    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    const offset = 80; // Altura del navbar
                    const targetPosition = target.offsetTop - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ========================================
// Inicialización
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar componentes
    new MobileMenu();
    new StickyNavbar();
    new VAKAnalyzer();
    new Gallery();
    new SmoothScroll();
    
    console.log('✅ Aplicación VAK inicializada correctamente');
});

// ========================================
// Utilidades adicionales
// ========================================

// Lazy loading para imágenes (mejora de rendimiento)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}