// =================================
// FUNCIONALIDAD DE PESTAÑAS Y MODALES
// =================================

document.addEventListener('DOMContentLoaded', function() {
    initializeProductTabs();
    initializeImageModal();
});

// =================================
// SISTEMA DE PESTAÑAS
// =================================

function initializeProductTabs() {
    const productTab = document.getElementById('product-tab');
    const imagesTab = document.getElementById('images-tab');
    const informationSection = document.getElementById('information-section');
    const imagesSection = document.getElementById('images-section');

    if (!productTab || !imagesTab || !informationSection || !imagesSection) {
        return;
    }

    // Función para mostrar la pestaña de producto
    function showProductTab() {
        // Actualizar clases de los botones
        productTab.classList.remove('bg-gray-100', 'text-gray-700');
        productTab.classList.add('bg-blue-600', 'text-white');
        
        imagesTab.classList.remove('bg-blue-600', 'text-white');
        imagesTab.classList.add('bg-gray-100', 'text-gray-700');

        // Mostrar/ocultar secciones
        informationSection.classList.remove('hidden');
        imagesSection.classList.add('hidden');
    }

    // Función para mostrar la pestaña de imágenes
    function showImagesTab() {
        // Actualizar clases de los botones
        imagesTab.classList.remove('bg-gray-100', 'text-gray-700');
        imagesTab.classList.add('bg-blue-600', 'text-white');
        
        productTab.classList.remove('bg-blue-600', 'text-white');
        productTab.classList.add('bg-gray-100', 'text-gray-700');

        // Mostrar/ocultar secciones
        informationSection.classList.add('hidden');
        imagesSection.classList.remove('hidden');
    }

    // Event listeners
    productTab.addEventListener('click', showProductTab);
    imagesTab.addEventListener('click', showImagesTab);

    // Asegurar estado inicial
    showProductTab();
}

// =================================
// SISTEMA DE MODAL DE IMÁGENES
// =================================

function initializeImageModal() {
    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');

    if (!modal || !modalImage) {
        return;
    }

    // Cerrar modal al hacer clic en el overlay
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Cerrar modal con la tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

// =================================
// FUNCIONES GLOBALES
// =================================

// Función para mostrar imagen en modal
function viewImage(src) {
    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    
    if (modal && modalImage) {
        modalImage.src = src;
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Añadir animación
        modal.style.opacity = '0';
        modal.offsetHeight; // Forzar reflow
        modal.style.transition = 'opacity 0.3s ease';
        modal.style.opacity = '1';
    }
}

// Función para cerrar modal
function closeModal() {
    const modal = document.getElementById('image-modal');
    
    if (modal) {
        modal.style.transition = 'opacity 0.3s ease';
        modal.style.opacity = '0';
        
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
            modal.style.opacity = '';
            modal.style.transition = '';
        }, 300);
    }
}

// Función para cambiar imagen principal
function toExchangeImage(thumbnailImg) {
    const mainImg = document.getElementById('img_main');
    
    if (mainImg && thumbnailImg) {
        // Añadir efecto de transición
        mainImg.style.transition = 'opacity 0.2s ease';
        mainImg.style.opacity = '0.5';
        
        setTimeout(() => {
            mainImg.src = thumbnailImg.src;
            mainImg.style.opacity = '1';
        }, 200);

        // Actualizar bordes de las miniaturas
        const thumbnails = document.querySelectorAll('.w-14.h-14, .w-16.h-16, .w-20.h-20');
        thumbnails.forEach(thumb => {
            thumb.classList.remove('border-blue-400', 'border-2');
            thumb.classList.add('border-gray-300');
        });
        
        // Resaltar la miniatura seleccionada
        const parentDiv = thumbnailImg.closest('.w-14.h-14, .w-16.h-16, .w-20.h-20');
        if (parentDiv) {
            parentDiv.classList.remove('border-gray-300');
            parentDiv.classList.add('border-blue-400', 'border-2');
        }
    }
}

// =================================
// MEJORAS ADICIONALES DE UX
// =================================

// Lazy loading para imágenes
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Smooth scroll para navegación
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Inicializar mejoras adicionales cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initializeLazyLoading();
    initializeSmoothScroll();
});

// =================================
// FUNCIONES DE UTILIDAD
// =================================

// Función para manejar errores de carga de imágenes
function handleImageError(img) {
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjOTk5Ii8+Cjwvc3ZnPgo=';
    img.alt = 'Imagen no disponible';
}

// Función para mostrar notificaciones toast
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full`;
    
    switch(type) {
        case 'success':
            toast.classList.add('bg-green-500', 'text-white');
            break;
        case 'error':
            toast.classList.add('bg-red-500', 'text-white');
            break;
        case 'warning':
            toast.classList.add('bg-yellow-500', 'text-black');
            break;
        default:
            toast.classList.add('bg-blue-500', 'text-white');
    }
    
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Mostrar toast
    setTimeout(() => {
        toast.classList.remove('translate-x-full');
    }, 100);
    
    // Ocultar toast después de 3 segundos
    setTimeout(() => {
        toast.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}