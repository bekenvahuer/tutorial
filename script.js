// ============================================
// VARIABLES GLOBALES
// ============================================
let currentLesson = 0;
let completedLessons = JSON.parse(localStorage.getItem('completedLessons')) || [];
let editors = {};
let isEditorInitialized = false;

// ============================================
// FUNCIONES DE UTILIDAD REUTILIZABLES
// ============================================

/**
 * Crea el meta de información de una lección
 */
function createLessonMeta(lessonId) {
    const lesson = lessonsData[lessonId];
    return `
        <div class="lesson-meta">
            <span><i class="fas fa-clock"></i> Tiempo estimado: ${lesson.time}</span>
            <span><i class="fas fa-chart-line"></i> Dificultad: 
                <span class="badge badge-difficulty">${lesson.difficulty}</span>
            </span>
            <span><i class="fas fa-check-circle"></i> Completado: 
                <span id="lesson${lessonId}-complete" class="badge badge-time">
                    ${completedLessons.includes(lessonId) ? 'Sí' : 'No'}
                </span>
            </span>
        </div>
    `;
}

/**
 * Crea la sección de explicación de una lección
 */
function createExplanationSection(lessonId) {
    const lesson = lessonsData[lessonId];
    return `
        <div class="content-section">
            <h2 class="section-title"><i class="fas fa-book"></i> Explicación</h2>
            <div class="content-text">
                ${lesson.explanation}
            </div>
        </div>
    `;
}

/**
 * Crea la sección del editor de código
 */
function createCodeEditorSection(lessonId) {
    const lesson = lessonsData[lessonId];
    return `
        <div class="content-section">
            <h2 class="section-title"><i class="fas fa-code"></i> Editor de Código</h2>
            <div class="code-editor-container">
                <div class="editor-header">
                    <div class="editor-title">
                        <i class="fas fa-file-code"></i> ${lesson.filename}
                    </div>
                    <div class="editor-actions">
                        <button class="btn btn-outline" onclick="copyCode(${lessonId})">
                            <i class="fas fa-copy"></i> Copiar
                        </button>
                        <button class="btn btn-success" onclick="markComplete(${lessonId})">
                            <i class="fas fa-check"></i> Marcar como completado
                        </button>
                    </div>
                </div>
                <div id="editor-${lessonId}" style="height: calc(100% - 50px);"></div>
            </div>

            ${createTipsSection(lesson.tips)}
        </div>
    `;
}

/**
 * Crea la sección de consejos
 */
function createTipsSection(tips) {
    if (!tips || tips.length === 0) return '';
    
    let tipsHTML = '<ul style="color: var(--gray); margin-left: 20px;">';
    tips.forEach(tip => {
        tipsHTML += `<li>${tip}</li>`;
    });
    tipsHTML += '</ul>';
    
    return `
        <div style="margin-top: 20px; padding: 15px; background: rgba(255, 255, 255, 0.05); border-radius: 8px;">
            <h3 style="margin-bottom: 10px; color: var(--warning);">
                <i class="fas fa-lightbulb"></i> Consejos:
            </h3>
            ${tipsHTML}
        </div>
    `;
}

/**
 * Crea los botones de navegación
 */
function createNavigationButtons(lessonId) {
    const prevDisabled = lessonId === 0 ? 'nav-btn-disabled' : '';
    const nextDisabled = lessonId === 8 ? 'nav-btn-disabled' : '';
    
    return `
        <div class="lesson-navigation">
            <button class="nav-btn nav-btn-prev ${prevDisabled}" 
                onclick="${lessonId > 0 ? `goToLesson(${lessonId - 1})` : ''}">
                <i class="fas fa-arrow-left"></i> Anterior
            </button>
            <button class="nav-btn nav-btn-next ${nextDisabled}" 
                onclick="${lessonId < 8 ? `goToLesson(${lessonId + 1})` : ''}">
                ${lessonId < 8 ? 'Siguiente' : 'Finalizado'} <i class="fas fa-arrow-right"></i>
            </button>
        </div>
    `;
}

/**
 * Renderiza una lección completa
 */
function renderLesson(lessonId) {
    const lesson = lessonsData[lessonId];
    
    const lessonHTML = `
        <div class="lesson-content fade-in ${lessonId === currentLesson ? 'active' : ''}" id="lesson-${lessonId}">
            <div class="lesson-header">
                <h1 class="lesson-title">${lesson.title}</h1>
                <p class="lesson-subtitle">${lesson.subtitle}</p>
                ${createLessonMeta(lessonId)}
            </div>

            <div class="content-grid">
                ${createExplanationSection(lessonId)}
                ${createCodeEditorSection(lessonId)}
            </div>

            ${createNavigationButtons(lessonId)}
        </div>
    `;
    
    return lessonHTML;
}

/**
 * Crea el menú lateral de lecciones
 */
function renderLessonMenu() {
    let menuHTML = '';
    
    for (let i = 0; i <= 8; i++) {
        const icon = lessonIcons[i];
        const name = lessonNames[i];
        const isCompleted = completedLessons.includes(i);
        const isActive = i === currentLesson;
        const isLocked = i > 0 && !completedLessons.includes(i - 1);
        
        let classes = 'lesson-item';
        if (isActive) classes += ' active';
        if (isCompleted) classes += ' completed';
        if (isLocked) classes += ' locked';
        
        menuHTML += `
            <div class="${classes}" data-lesson="${i}">
                <i class="fas ${icon}"></i>
                <span>Lección ${i}: ${name}</span>
            </div>
        `;
    }
    
    document.getElementById('lessonList').innerHTML = menuHTML;
    
    // Añadir eventos a los items del menú
    document.querySelectorAll('.lesson-item').forEach(item => {
        item.addEventListener('click', function() {
            const lessonNum = parseInt(this.getAttribute('data-lesson'));
            
            if (this.classList.contains('locked')) {
                alert('¡Completa la lección anterior primero!');
                return;
            }
            
            goToLesson(lessonNum);
        });
    });
}

// ============================================
// FUNCIONES PRINCIPALES
// ============================================

/**
 * Inicializa los editores de código
 */
function initEditors() {
    if (isEditorInitialized) return;
    
    require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.43.0/min/vs' }});
    require(['vs/editor/editor.main'], function() {
        for (let i = 0; i <= 8; i++) {
            editors[i] = monaco.editor.create(document.getElementById(`editor-${i}`), {
                value: lessonsData[i].code,
                language: 'python',
                theme: 'vs-dark',
                automaticLayout: true,
                fontSize: 14,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
            });
        }
        isEditorInitialized = true;
    });
}

/**
 * Navega a una lección específica
 */
function goToLesson(lessonNum) {
    // Ocultar todas las lecciones
    document.querySelectorAll('.lesson-content').forEach(el => {
        el.classList.remove('active');
    });
    
    // Mostrar la lección seleccionada
    const lessonElement = document.getElementById(`lesson-${lessonNum}`);
    if (!lessonElement) {
        // Si no existe, renderizarla
        document.getElementById('lessonContent').innerHTML += renderLesson(lessonNum);
    } else {
        lessonElement.classList.add('active');
    }
    
    // Actualizar menú lateral
    currentLesson = lessonNum;
    renderLessonMenu();
    
    // Inicializar editor si es necesario
    if (!isEditorInitialized) {
        setTimeout(initEditors, 100);
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

/**
 * Marca una lección como completada
 */
function markComplete(lessonNum) {
    if (!completedLessons.includes(lessonNum)) {
        completedLessons.push(lessonNum);
        localStorage.setItem('completedLessons', JSON.stringify(completedLessons));
        
        // Actualizar badge
        const badge = document.getElementById(`lesson${lessonNum}-complete`);
        if (badge) {
            badge.textContent = 'Sí';
            badge.style.background = 'rgba(16, 185, 129, 0.2)';
            badge.style.color = 'var(--success)';
        }
        
        // Desbloquear siguiente lección
        if (lessonNum < 8) {
            const nextItem = document.querySelector(`.lesson-item[data-lesson="${lessonNum + 1}"]`);
            if (nextItem) nextItem.classList.remove('locked');
        }
        
        updateProgress();
        alert(`¡Lección ${lessonNum} completada! 🎉`);
    }
}

/**
 * Copia el código al portapapeles
 */
function copyCode(lessonNum) {
    const code = editors[lessonNum].getValue();
    navigator.clipboard.writeText(code).then(() => {
        alert('¡Código copiado al portapapeles! 📋');
    }).catch(err => {
        console.error('Error al copiar:', err);
        alert('Error al copiar el código');
    });
}

/**
 * Actualiza la barra de progreso
 */
function updateProgress() {
    const progress = (completedLessons.length / 9) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.querySelector('.progress-percent').textContent = `${Math.round(progress)}%`;
}

// ============================================
// INICIALIZACIÓN
// ============================================

/**
 * Inicializa la aplicación
 */
function initApp() {
    // Renderizar menú lateral
    renderLessonMenu();
    
    // Renderizar lección actual
    document.getElementById('lessonContent').innerHTML = renderLesson(currentLesson);
    
    // Restaurar progreso
    completedLessons.forEach(lessonNum => {
        const badge = document.getElementById(`lesson${lessonNum}-complete`);
        if (badge) {
            badge.textContent = 'Sí';
            badge.style.background = 'rgba(16, 185, 129, 0.2)';
            badge.style.color = 'var(--success)';
        }
    });
    
    // Desbloquear lecciones consecutivas
    for (let i = 1; i <= 8; i++) {
        if (completedLessons.includes(i - 1)) {
            const item = document.querySelector(`.lesson-item[data-lesson="${i}"]`);
            if (item) item.classList.remove('locked');
        } else {
            break;
        }
    }
    
    // Actualizar progreso
    updateProgress();
    
    // Inicializar editores después de un breve delay
    setTimeout(initEditors, 500);
}

// Iniciar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initApp);