// Script para el Test VAK

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('vakForm');
    
    // Manejar el envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calcularResultados();
    });
});

function calcularResultados() {
    // Contar respuestas V, A, K
    let visual = 0;
    let auditivo = 0;
    let kinestesico = 0;
    
    // Revisar todas las preguntas (q1 a q10)
    for (let i = 1; i <= 10; i++) {
        const respuesta = document.querySelector(`input[name="q${i}"]:checked`);
        
        if (!respuesta) {
            alert(`Por favor responde la pregunta ${i}`);
            return;
        }
        
        // Contar según el tipo de respuesta
        switch(respuesta.value) {
            case 'V':
                visual++;
                break;
            case 'A':
                auditivo++;
                break;
            case 'K':
                kinestesico++;
                break;
        }
    }
    
    // Calcular porcentajes
    const total = 10;
    const porcentajeVisual = (visual / total) * 100;
    const porcentajeAuditivo = (auditivo / total) * 100;
    const porcentajeKinestesico = (kinestesico / total) * 100;
    
    // Determinar el estilo predominante
    let estiloPredominate = '';
    let descripcionEstilo = '';
    let consejos = '';
    
    if (visual >= auditivo && visual >= kinestesico) {
        estiloPredominate = 'Visual';
        descripcionEstilo = 'Aprendes mejor viendo y observando. Las imágenes, diagramas y demostraciones visuales son tus mejores aliados.';
        consejos = 'Usa mapas mentales, diagramas, videos educativos y organizadores gráficos. Toma apuntes con colores y esquemas.';
    } else if (auditivo >= visual && auditivo >= kinestesico) {
        estiloPredominate = 'Auditivo';
        descripcionEstilo = 'Aprendes mejor escuchando. Las explicaciones verbales, discusiones y material sonoro te ayudan a comprender mejor.';
        consejos = 'Graba las clases, estudia en voz alta, participa en discusiones grupales y usa podcasts o audiolibros.';
    } else {
        estiloPredominate = 'Kinestésico';
        descripcionEstilo = 'Aprendes mejor haciendo y experimentando. La práctica y el movimiento son esenciales para tu aprendizaje.';
        consejos = 'Realiza experimentos, usa objetos manipulables, toma descansos activos y aprende mediante la práctica directa.';
    }
    
    // Mostrar resultados
    mostrarResultados(visual, auditivo, kinestesico, porcentajeVisual, porcentajeAuditivo, porcentajeKinestesico, estiloPredominate, descripcionEstilo, consejos);
}

function mostrarResultados(v, a, k, pV, pA, pK, estilo, descripcion, consejos) {
    // Ocultar formulario
    document.getElementById('vakForm').style.display = 'none';
    
    // Mostrar sección de resultados
    const resultadosDiv = document.getElementById('resultados');
    resultadosDiv.style.display = 'block';
    
    // Crear contenido de resultados
    const contenido = `
        <div class="resultado-principal">
            <h3>🎯 Tu estilo de aprendizaje predominante es: <strong>${estilo}</strong></h3>
            <p>${descripcion}</p>
        </div>
        
        <div class="resultado-item">
            <h4>👁️ Visual: ${v}/10 (${pV}%)</h4>
            <div class="resultado-bar" style="width: ${pV}%"></div>
        </div>
        
        <div class="resultado-item">
            <h4>👂 Auditivo: ${a}/10 (${pA}%)</h4>
            <div class="resultado-bar" style="width: ${pA}%"></div>
        </div>
        
        <div class="resultado-item">
            <h4>✋ Kinestésico: ${k}/10 (${pK}%)</h4>
            <div class="resultado-bar" style="width: ${pK}%"></div>
        </div>
        
        <div class="resultado-principal" style="margin-top: 2rem; font-size: 1rem;">
            <h4>💡 Consejos para optimizar tu aprendizaje:</h4>
            <p style="margin-top: 1rem;">${consejos}</p>
        </div>
    `;
    
    document.getElementById('resultado-contenido').innerHTML = contenido;
    
    // Scroll suave a resultados
    resultadosDiv.scrollIntoView({ behavior: 'smooth' });
}

function reiniciarTest() {
    // Limpiar todas las respuestas
    const form = document.getElementById('vakForm');
    form.reset();
    
    // Mostrar formulario
    form.style.display = 'block';
    
    // Ocultar resultados
    document.getElementById('resultados').style.display = 'none';
    
    // Scroll al inicio del test
    document.getElementById('test').scrollIntoView({ behavior: 'smooth' });
}

// Navegación suave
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