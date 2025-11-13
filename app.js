// Initial slides data
let slides = [
    { number: 1, title: "Conceptos básicos de la luz", content: "Introducción a la óptica física" },
    { number: 2, title: "¿Qué es la luz?", content: "- Radiación electromagnética perceptible entre 400 nm y 700 nm\n- En física: toda la radiación electromagnética\n- Comporta como onda y como partícula" },
    { number: 3, title: "Importancia en ciencias de la salud", content: "- Diagnóstico por imagen\n- Fototerapia y láser\n- Microscopía y visualización\n- Cirugía de mínima invasión" },
    { number: 4, title: "Dualidad onda-partícula", content: "- La luz existe como onda (con interferencia y difracción)\n- La luz existe como partícula (fotón)\n- Experimento clave: doble rendija\n- Implicación: comportamiento versátil según contexto" },
    { number: 5, title: "Concepto de onda armónica", content: "- Una onda armónica es aquella cuya perturbación varía según una función sinusoidal\n- Ejemplo: y(x,t) = A·cos(ωt - kx)\n- Parámetros fundamentales: amplitud, frecuencia, período, longitud de onda" },
    { number: 6, title: "Parámetros de ondas armónicas", content: "- **Amplitud (A)**: máxima desviación (relacionada con energía)\n- **Frecuencia (f)**: ciclos por segundo (Hz)\n- **Período (T)**: tiempo de un ciclo completo\n- **Relación**: T = 1/f" },
    { number: 7, title: "Longitud de onda", content: "- **Longitud de onda (λ)**: distancia entre crestas sucesivas\n- Unidad: nanómetros (nm) en óptica\n- Luz visible: 400-700 nm\n- Rango completo: desde 10⁻¹² m (rayos γ) hasta 10⁴ m (radio)" },
    { number: 8, title: "Relación entre frecuencia y longitud de onda", content: "- **Relación inversa**: f·λ = c\n- c = 299,792,458 m/s (velocidad de la luz)\n- Mayor frecuencia ⟹ menor longitud de onda\n- Ejemplo: UV (alta f, corta λ) vs IR (baja f, larga λ)" },
    { number: 9, title: "Velocidad de la luz en el vacío", content: "- **Constante universal**: c = 299,792,458 m/s ≈ 3×10⁸ m/s\n- Velocidad máxima conocida en el universo\n- No depende del observador ni de la fuente\n- Base de la relatividad especial de Einstein" },
    { number: 10, title: "Importancia física", content: "- Constante fundamental en ecuaciones de Maxwell\n- Base para instrumentación médica óptica\n- Referencia en tecnologías de comunicación\n- Determinante en la interacción luz-materia" },
    { number: 11, title: "¿Qué es el espectro electromagnético?", content: "- Conjunto de todas las radiaciones electromagnéticas ordenadas por frecuencia o longitud de onda\n- Continuo de radiación desde radiofrecuencias hasta rayos gamma\n- La luz visible es una pequeña porción" },
    { number: 12, title: "Posición de la luz visible", content: "- La luz visible: 400-700 nm\n- Ubicada entre ultravioleta (~100-400 nm) e infrarrojo (~700 nm - 1 mm)\n- Percibida por el ojo humano\n- Importancia: interfaz naturales entre interior y exterior" },
    { number: 13, title: "Radiaciones electromagnéticas en salud", content: "- **Rayos X**: diagnóstico radiológico (fracturas, tumores)\n- **Ultravioleta**: fototerapia, esterilización\n- **Luz visible**: microscopía, oftalmología\n- **Infrarrojo**: termografía, fisioterapia" },
    { number: 14, title: "Esquema del espectro electromagnético", content: "Desde baja energía (radio) hasta alta energía (rayos gamma)\nTodos coexisten simultáneamente en la naturaleza\nLa luz visible representa aproximadamente 5% del rango visible al ojo" },
    { number: 15, title: "Propiedades principales de la luz", content: "- **Transmisión de energía**: sin transportar materia\n- **Propagación en línea recta**: en medios homogéneos\n- **Velocidad constante**: en cada medio\n- **Interacción con la materia**: variable según contexto" },
    { number: 16, title: "Cómo la luz transmite energía", content: "- Energía de fotón: E = h·f (h = constante de Planck)\n- Mayor frecuencia ⟹ mayor energía por fotón\n- Rayos X: energía alta (ionizante, peligroso)\n- Infrarrojo: energía baja (no ionizante, seguro)" },
    { number: 17, title: "Interacción de la luz con la materia", content: "Cuando la luz incide sobre un material, puede:\n- **Absorberse**: transferencia de energía a la materia\n- **Reflejarse**: rebote en la superficie\n- **Refractarse**: cambio de dirección\n- **Transmitirse**: pasar a través del material" },
    { number: 18, title: "Absorción: definición", content: "- Proceso por el cual la materia captura fotones\n- La energía del fotón se transfiere a electrones del material\n- Resultado: calor, luminiscencia o reacciones químicas\n- Selectiva según longitud de onda" },
    { number: 19, title: "Absorción: ejemplos clínicos", content: "- **Láser quirúrgico**: precisión en corte de tejidos\n- **Fototerapia neonatal**: ictericia (absorción de bilirrubina)\n- **Dermatología**: eliminación de tatuajes, vasectomía\n- **Tratamiento del cáncer**: fotodinámia" },
    { number: 20, title: "Reflexión: definición", content: "- Rebote de la luz al incidir sobre una superficie\n- Ley de reflexión: ángulo incidente = ángulo reflejado\n- Especular (espejo): rayos paralelos rebotan paralelos\n- Difusa (mate): rayos dispersos en múltiples direcciones" },
    { number: 21, title: "Reflexión: ejemplos clínicos", content: "- **Endoscopios**: visualización interna mediante reflexión\n- **Oftalmología**: pruebas de reflejo ocular\n- **Microscopía de fluorescencia**: reflexión de luz emitida\n- **Espejos en instrumentación quirúrgica**" },
    { number: 22, title: "Refracción: definición", content: "- Cambio de dirección de la luz al pasar entre dos medios\n- Debido a cambio en velocidad de propagación\n- Descrita por la ley de Snell: n₁·sin(θ₁) = n₂·sin(θ₂)\n- Índice de refracción: n = c/v" },
    { number: 23, title: "Ley de Snell", content: "- **Fórmula**: n₁·sin(θ₁) = n₂·sin(θ₂)\n- n₁, n₂: índices de refracción\n- θ₁, θ₂: ángulos respecto a la normal\n- Predice trayectoria de luz en lentes y prismas" },
    { number: 24, title: "Refracción: aplicaciones clínicas", content: "- **Lentes correctivas**: miopía, hipermetropía, astigmatismo\n- **Microscopios ópticos**: aumento mediante lentes\n- **Lentes intraocular**: reemplazo de cristalino\n- **Endoscopios y oftalmoscopios**: visualización sin invasión" },
    { number: 25, title: "Transmisión: definición", content: "- Paso de luz a través de un material transparente\n- Luz sale del otro lado con cambio mínimo en intensidad\n- Materiales: vidrio, agua, aire, algunos tejidos biológicos\n- Importante para instrumentación médica" },
    { number: 26, title: "Transmisión: ejemplos clínicos", content: "- **Fibra óptica**: transmisión en endoscopios\n- **Microscopía**: transmisión de luz a través de preparados\n- **Gafas de protección**: transmisión selectiva\n- **Cirugía oftalmológica**: transmisión a través de córnea y cristalino" },
    { number: 27, title: "Rayos X en diagnóstico", content: "- **Propiedades**: radiación de alta energía, ionizante, penetrante\n- **Aplicaciones**: radiografías, tomografías computarizadas (CT)\n- **Detección**: película fotográfica, detectores digitales\n- **Riesgo**: exposición prolongada causa daño celular" },
    { number: 28, title: "Ultravioleta en medicina", content: "- **Propiedades**: energía media, ionizante, absorbida por moléculas orgánicas\n- **Aplicaciones**: fototerapia dermatológica, esterilización\n- **Beneficio**: destruye microorganismos sin medicamentos\n- **Riesgo**: daño a piel con exposición prolongada" },
    { number: 29, title: "Infrarrojo en medicina", content: "- **Propiedades**: baja energía, no ionizante, genera calor\n- **Aplicaciones**: termografía médica, tratamientos de dolor\n- **Beneficio**: estimula circulación, seguro para tejidos\n- **Uso**: fisioterapia, diagnóstico de inflamaciones" },
    { number: 30, title: "Luz visible en medicina", content: "- **Propiedades**: energía baja, no ionizante, percibida por ojo\n- **Aplicaciones**: microscopía óptica, oftalmología, cirugía\n- **Ventaja**: visualización directa sin radiación\n- **Instrumento**: lentes, microscopios, endoscopios" },
    { number: 31, title: "Láser y fototerapia", content: "- **Láser**: luz coherente, monocromática, directiva\n- **Ventajas**: precisión, energía concentrada, mínima invasividad\n- **Aplicaciones**: cirugía, dermatología, oftalmología\n- **Tipos**: CO₂, Nd:YAG, excímero, diodo" },
    { number: 32, title: "Microscopía óptica", content: "- **Principio**: ampliación mediante lentes\n- **Resolución**: limitada por longitud de onda (~200 nm)\n- **Aplicaciones**: histopatología, diagnóstico de enfermedades\n- **Mejoras**: inmunofluorescencia, contraste de fase" },
    { number: 33, title: "Experimentos sencillos sobre la luz", content: "- **Doble rendija**: observar interferencia y difracción\n- **Prisma**: descomposición de luz blanca\n- **Fibra óptica**: transmisión a través de agua curvada\n- **Espejo y reflejador**: verificar ley de reflexión" },
    { number: 34, title: "Resumen de conceptos clave", content: "- Luz: radiación electromagnética con dualidad onda-partícula\n- Parámetros: amplitud, frecuencia, longitud de onda, velocidad\n- Espectro: luz visible entre UV e IR\n- Interacciones: absorción, reflexión, refracción, transmisión\n- Aplicaciones: diagnóstico, terapia, visualización" },
    { number: 35, title: "Conclusión y perspectivas", content: "- Dominio de conceptos básicos permite aplicaciones clínicas seguras y efectivas\n- La luz es herramienta fundamental en medicina moderna\n- Futuro: fotónica, terapia génica óptica, nuevas imágenes diagnósticas\n- Importancia: continuar investigación en interacción luz-materia" }
];

let currentSlideIndex = 0;
let isEditorVisible = false;

// DOM elements
const currentSlideElement = document.getElementById('currentSlide');
const slideCounter = document.getElementById('slideCounter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const toggleEditorBtn = document.getElementById('toggleEditorBtn');
const editorPanel = document.getElementById('editorPanel');
const titleInput = document.getElementById('titleInput');
const contentInput = document.getElementById('contentInput');
const saveBtn = document.getElementById('saveBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');

// Initialize marked.js options
if (typeof marked !== 'undefined') {
    marked.setOptions({
        breaks: true,
        gfm: true
    });
}

// Render current slide
function renderSlide() {
    const slide = slides[currentSlideIndex];
    const contentHtml = typeof marked !== 'undefined' ? marked.parse(slide.content) : slide.content.replace(/\n/g, '<br>');
    
    currentSlideElement.innerHTML = `
        <h1>${escapeHtml(slide.title)}</h1>
        <div class="slide-content">${contentHtml}</div>
    `;
    
    slideCounter.textContent = `${currentSlideIndex + 1} / ${slides.length}`;
    
    // Update editor if visible
    if (isEditorVisible) {
        titleInput.value = slide.title;
        contentInput.value = slide.content;
    }
    
    // Update button states
    prevBtn.disabled = currentSlideIndex === 0;
    nextBtn.disabled = currentSlideIndex === slides.length - 1;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Navigation functions
function nextSlide() {
    if (currentSlideIndex < slides.length - 1) {
        currentSlideIndex++;
        renderSlide();
    }
}

function prevSlide() {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        renderSlide();
    }
}

// Toggle editor
function toggleEditor() {
    isEditorVisible = !isEditorVisible;
    
    if (isEditorVisible) {
        editorPanel.classList.remove('hidden');
        toggleEditorBtn.textContent = 'Modo Presentación';
        titleInput.value = slides[currentSlideIndex].title;
        contentInput.value = slides[currentSlideIndex].content;
    } else {
        editorPanel.classList.add('hidden');
        toggleEditorBtn.textContent = 'Modo Edición';
    }
}

// Save slide changes
function saveSlide() {
    slides[currentSlideIndex].title = titleInput.value;
    slides[currentSlideIndex].content = contentInput.value;
    renderSlide();
    
    // Show feedback
    const originalText = saveBtn.textContent;
    saveBtn.textContent = '✓ Guardado';
    saveBtn.style.background = '#32CD32';
    
    setTimeout(() => {
        saveBtn.textContent = originalText;
        saveBtn.style.background = '';
    }, 1500);
}

// Fullscreen toggle
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        fullscreenBtn.textContent = 'Salir Pantalla Completa';
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
            fullscreenBtn.textContent = 'Pantalla Completa';
        }
    }
}

// Event listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);
toggleEditorBtn.addEventListener('click', toggleEditor);
saveBtn.addEventListener('click', saveSlide);
fullscreenBtn.addEventListener('click', toggleFullscreen);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
    } else if (e.key === 'Home') {
        e.preventDefault();
        currentSlideIndex = 0;
        renderSlide();
    } else if (e.key === 'End') {
        e.preventDefault();
        currentSlideIndex = slides.length - 1;
        renderSlide();
    } else if (e.key === 'e' && e.ctrlKey) {
        e.preventDefault();
        toggleEditor();
    } else if (e.key === 's' && e.ctrlKey && isEditorVisible) {
        e.preventDefault();
        saveSlide();
    }
});

// Fullscreen change event
document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
        fullscreenBtn.textContent = 'Pantalla Completa';
    }
});

// Auto-save on content change (debounced)
let saveTimeout;
contentInput.addEventListener('input', () => {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
        slides[currentSlideIndex].content = contentInput.value;
        renderSlide();
    }, 1000);
});

titleInput.addEventListener('input', () => {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
        slides[currentSlideIndex].title = titleInput.value;
        renderSlide();
    }, 1000);
});

// Initial render
renderSlide();