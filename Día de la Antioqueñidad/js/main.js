// JavaScript principal para el micrositio de Guatapé - FIESTA DE LA ANTIOQUEÑIDAD INEM 2025

// Configuración global
const CONFIG = {
    animationDuration: 800,
    scrollOffset: 80,
    parallaxSpeed: 0.5
};

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Función principal de inicialización
function initializeApp() {
    console.log('🎉 Iniciando Micrositio de Guatapé - FIESTA DE LA ANTIOQUEÑIDAD INEM 2025');
    
    // Inicializar componentes
    initializeNavigation();
    initializeAnimations();
    initializeCharts();
    initializeScrollEffects();
    initializeCounters();
    initializeGallery();
    initializeFloatingButton();
    
    // Mostrar mensaje de bienvenida
    showWelcomeMessage();
}

// === NAVEGACIÓN ===
function initializeNavigation() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    // Toggle del menú móvil
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }
    
    // Navegación suave y cierre de menú móvil
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Cerrar menú móvil si está abierto
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-times');
                }
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('header');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        }
    });
}

// Función para scroll suave a sección
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - CONFIG.scrollOffset;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// === ANIMACIONES ===
function initializeAnimations() {
    // Intersection Observer para animaciones de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar secciones para animaciones
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Animaciones de hover para tarjetas
    const cards = document.querySelectorAll('.transform');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
        });
    });
}

// === GRÁFICOS ===
function initializeCharts() {
    // Gráfico de distribución económica
    const ctx = document.getElementById('economyChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: [
                    'Turismo',
                    'Agricultura',
                    'Comercio',
                    'Servicios',
                    'Artesanías'
                ],
                datasets: [{
                    data: [45, 20, 15, 12, 8],
                    backgroundColor: [
                        '#FFD700', // Dorado
                        '#FF6B6B', // Rojo coral
                        '#4ECDC4', // Turquesa
                        '#45B7D1', // Azul claro
                        '#96CEB4'  // Verde menta
                    ],
                    borderWidth: 3,
                    borderColor: '#ffffff',
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: {
                                size: 14,
                                weight: 'bold'
                            },
                            color: '#333',
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#FFD700',
                        bodyColor: '#ffffff',
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                },
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 2000
                }
            }
        });
    }
}

// === EFECTOS DE SCROLL ===
function initializeScrollEffects() {
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    });
    
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-slow');
        
        parallaxElements.forEach(element => {
            const speed = CONFIG.parallaxSpeed;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    // Botón scroll to top
    const scrollTopBtn = document.createElement('div');
    scrollTopBtn.className = 'floating-icon';
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.style.display = 'none';
    document.body.appendChild(scrollTopBtn);
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });
}

// === CONTADORES ANIMADOS ===
function initializeCounters() {
    const counters = document.querySelectorAll('.text-3xl');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        // Solo contar elementos que contienen números
        if (/\d/.test(counter.textContent)) {
            counterObserver.observe(counter);
        }
    });
}

function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Mantener formato original (agregar sufijos como °C, m, etc.)
        const originalText = element.textContent;
        const suffix = originalText.replace(/[\d,]/g, '');
        element.textContent = Math.floor(current).toLocaleString() + suffix;
    }, 16);
}

// === GALERÍA ===
function initializeGallery() {
    const galleryItems = document.querySelectorAll('.relative.overflow-hidden');
    
    galleryItems.forEach(item => {
        const img = item.querySelector('img');
        if (img) {
            // Lazy loading mejorado
            img.loading = 'lazy';
            
            // Efecto hover mejorado
            item.addEventListener('mouseenter', function() {
                const overlay = this.querySelector('.absolute');
                if (overlay) {
                    overlay.style.opacity = '1';
                }
            });
            
            item.addEventListener('mouseleave', function() {
                const overlay = this.querySelector('.absolute');
                if (overlay) {
                    overlay.style.opacity = '0';
                }
            });
        }
    });
}

// === BOTÓN FLOTANTE ===
function initializeFloatingButton() {
    // Crear botón de información flotante
    const infoBtn = document.createElement('div');
    infoBtn.className = 'floating-icon';
    infoBtn.style.bottom = '90px';
    infoBtn.innerHTML = '<i class="fas fa-info"></i>';
    infoBtn.title = 'Información sobre Guatapé';
    document.body.appendChild(infoBtn);
    
    infoBtn.addEventListener('click', function() {
        showInfoModal();
    });
}

// === MODAL DE INFORMACIÓN ===
function showInfoModal() {
    // Crear modal dinámicamente
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-lg max-w-2xl w-full max-h-90vh overflow-y-auto">
            <div class="p-6">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-2xl font-bold text-blue-800">
                        <i class="fas fa-info-circle text-yellow-500 mr-2"></i>
                        Información Adicional
                    </h3>
                    <button class="text-gray-500 hover:text-gray-700 text-2xl" onclick="closeModal(this)">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="space-y-4">
                    <div class="bg-yellow-50 p-4 rounded-lg">
                        <h4 class="font-bold text-yellow-800 mb-2">
                            <i class="fas fa-calendar mr-2"></i>
                            Fecha de Celebración
                        </h4>
                        <p class="text-gray-700">El Día de la Antioqueñidad se celebra cada año el 11 de agosto, conmemorando la identidad y cultura paisa.</p>
                    </div>
                    <div class="bg-blue-50 p-4 rounded-lg">
                        <h4 class="font-bold text-blue-800 mb-2">
                            <i class="fas fa-route mr-2"></i>
                            Cómo Llegar
                        </h4>
                        <p class="text-gray-700">Desde Medellín: Tomar la Autopista hacia el Oriente por 79 km. Aproximadamente 2 horas de viaje.</p>
                    </div>
                    <div class="bg-green-50 p-4 rounded-lg">
                        <h4 class="font-bold text-green-800 mb-2">
                            <i class="fas fa-phone mr-2"></i>
                            Contacto Turístico
                        </h4>
                        <p class="text-gray-700">Oficina de Turismo: +57 (4) 861-1063<br>Email: turismo@guatape.gov.co</p>
                    </div>
                    <div class="bg-red-50 p-4 rounded-lg">
                        <h4 class="font-bold text-red-800 mb-2">
                            <i class="fas fa-heart mr-2"></i>
                            FIESTA DE LA ANTIOQUEÑIDAD INEM 2025
                        </h4>
                        <p class="text-gray-700">Este micrositio fue creado con orgullo paisa para celebrar nuestra hermosa cultura antioqueña.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal(modal.querySelector('button'));
        }
    });
}

function closeModal(button) {
    const modal = button.closest('.fixed');
    if (modal) {
        modal.remove();
    }
}

// === MENSAJE DE BIENVENIDA ===
function showWelcomeMessage() {
    // Crear notificación de bienvenida
    const welcome = document.createElement('div');
    welcome.className = 'fixed top-20 right-4 bg-gradient-to-r from-yellow-400 to-red-500 text-white p-4 rounded-lg shadow-lg z-40 max-w-sm';
    welcome.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-mountain text-2xl mr-3"></i>
            <div>
                <h4 class="font-bold">¡Bienvenido a Guatapé!</h4>
                <p class="text-sm">FIESTA DE LA ANTIOQUEÑIDAD INEM 2025</p>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white hover:text-gray-200">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(welcome);
    
    // Auto-remove después de 5 segundos
    setTimeout(() => {
        if (welcome.parentElement) {
            welcome.remove();
        }
    }, 5000);
}

// === UTILIDADES ===

// Función para detectar dispositivo móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Función para optimizar imágenes en dispositivos móviles
function optimizeImages() {
    if (isMobile()) {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            // Lazy loading nativo
            img.loading = 'lazy';
            
            // Reducir calidad en móviles (si la URL lo permite)
            if (img.src.includes('w_') || img.src.includes('quality_')) {
                img.src = img.src.replace(/w_\d+/, 'w_600').replace(/quality_\d+/, 'quality_70');
            }
        });
    }
}

// Función para manejar errores de carga de imágenes
function handleImageErrors() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.warn('Error cargando imagen:', this.src);
            // Usar imagen placeholder
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbiBubyBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==';
            this.alt = 'Imagen no disponible';
        });
    });
}

// Función para mejorar la accesibilidad
function improveAccessibility() {
    // Agregar skip links
    const skipLink = document.createElement('a');
    skipLink.href = '#inicio';
    skipLink.textContent = 'Saltar al contenido principal';
    skipLink.className = 'sr-only';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Mejorar focus management
    const focusableElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #FFD700';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
}

// === EVENTOS DE RESIZE ===
window.addEventListener('resize', function() {
    // Reinicializar componentes que dependen del tamaño de pantalla
    optimizeImages();
});

// === INICIALIZACIÓN FINAL ===
window.addEventListener('load', function() {
    // Ejecutar funciones que requieren que todo esté cargado
    optimizeImages();
    handleImageErrors();
    improveAccessibility();
    
    console.log('✅ Micrositio de Guatapé completamente cargado - FIESTA DE LA ANTIOQUEÑIDAD INEM 2025');
});

// === EXPORTS GLOBALES ===
// Hacer funciones disponibles globalmente para HTML
window.scrollToSection = scrollToSection;
window.closeModal = closeModal;
window.showInfoModal = showInfoModal;