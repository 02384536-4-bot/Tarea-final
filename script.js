document.addEventListener('DOMContentLoaded', () => {
    
    // --- MANIPULACIÓN DEL DOM: Menú Hamburguesa ---
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle para abrir/cerrar menú móvil
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Cerrar el menú automáticamente al hacer clic en un enlace de ancla
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });


    // --- VALIDACIÓN DE FORMULARIO ---
    const form = document.getElementById('gastronomiaForm');
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const interesSelect = document.getElementById('interes');
    const successBox = document.getElementById('form-success');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue automáticamente
        
        let isValid = true;

        // Limpiar errores previos y caja de éxito
        document.querySelectorAll('.error-message').forEach(err => err.style.display = 'none');
        successBox.style.display = 'none';

        // 1. Validar Nombre (No vacío y mínimo 3 caracteres)
        if (nombreInput.value.trim() === '') {
            showError('error-nombre', 'Por favor, ingresa tu nombre completo.');
            isValid = false;
        } else if (nombreInput.value.trim().length < 3) {
            showError('error-nombre', 'El nombre debe tener al menos 3 caracteres.');
            isValid = false;
        }

        // 2. Validar Email con Expresión Regular estándar
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            showError('error-email', 'El correo electrónico es obligatorio.');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            showError('error-email', 'Ingresa un formato de correo válido (ejemplo@dominio.com).');
            isValid = false;
        }

        // 3. Validar Selector de Interés
        if (interesSelect.value === '') {
            showError('error-interes', 'Por favor, selecciona tu plato tradicional favorito.');
            isValid = false;
        }

        // Si pasa todas las validaciones
        if (isValid) {
            // Modificación dinámica del DOM para mostrar feedback positivo
            successBox.textContent = `¡Gracias por unirte, ${nombreInput.value.trim()}! Revisa tu correo muy pronto para tu primera guía gastronómica.`;
            successBox.style.display = 'block';
            
            // Reiniciar el formulario de forma limpia
            form.reset();
        }
    });

    // Función auxiliar para desplegar los errores en pantalla
    function showError(elementId, message) {
        const errorSpan = document.getElementById(elementId);
        errorSpan.textContent = message;
        errorSpan.style.display = 'block';
    }
});