// datos basicos
const infoDueno = {
    nombre: 'Jose Fernando Ramos Chilito',
    bio: 'Estudiante de Ingeniería Electronica. Apasionado por el diseño y la experimentacion de componentes electronicos.',
    email: 'u20231212085@usco.edu.co',
    github: 'https://github.com/Covenix',
    foto: 'XXXXX'
}

// Proyectos
const proyectos = [
        {
        id: 2,
        titulo: 'Medidor de Humedad — Cacao y Café',
        categoria: 'electronica',
        descripcion: 'Sensor capacitivo con oscilador de Wien (100 kHz) y amplificador de transimpedancia LM317 para medir humedad en granos. Validado en el Laboratorio de Sensorial de la USCO.',
        descripcionLarga: `
            <p>Prototipo electrónico analógico para medir humedad en granos de <strong>cacao y café</strong>, desarrollado como respuesta directa a la necesidad identificada en el Laboratorio de Sensorial durante el Pre-Proyecto. Diseñado bajo la metodología <strong>Lean Startup (MVP iterativo)</strong>.</p>

            <h4>Principio de operación</h4>
            <p>La constante dieléctrica del agua (εr ≈ 80) es mucho mayor que la del grano seco (εr ≈ 2–4). Al colocar el grano entre las placas de un condensador, la capacitancia varía con la humedad. La corriente del sensor (I = ω·Cs·Vin) es convertida a voltaje por el TIA: a mayor humedad → mayor capacitancia → mayor corriente → mayor Vout.</p>

            <h4>Arquitectura del sistema</h4>
            <ul>
                <li><strong>Oscilador de Wien (LM317):</strong> Genera señal sinusoidal a ~100 kHz estable. Condición de Barkhausen: RF = 2·R1, f₀ = 1/(2πRC). Se eligió LM317 sobre LM358 por su IBIAS ≈ 65 pA vs. 250 nA del LM358 — crítico para no contaminar señales capacitivas débiles.</li>
                <li><strong>Amplificador de Transimpedancia (TIA, LM317):</strong> Rf = 1 MΩ, ganancia base = 1 MΩ. Etapa multiplicadora R1=90 kΩ / R2=10 kΩ → ganancia total = 10 MΩ. Capacitor de compensación Cf = 1 nF para estabilidad.</li>
            </ul>

            <h4>Decisión arquitectónica clave</h4>
            <p>Se evaluó inicialmente el uso del <strong>contador CD4017</strong> como sistema de temporización. Fue descartado porque sus salidas tienen la misma duración (acoplada globalmente a la frecuencia del reloj), lo que impide controlar de forma independiente la duración de cada fase. Se optó por <strong>temporizadores NE555 en cascada</strong>, donde cada monoestable tiene su propia red RC y por tanto duración completamente independiente.</p>

            <h4>Iteraciones y errores encontrados</h4>
            <ul>
                <li><strong>Iteración 1 — Sin Cf:</strong> Oscilaciones parásitas por capacitancia del cable del sensor. Solución: Cf = 1 nF en paralelo con Rf.</li>
                <li><strong>Iteración 2 — Wien no arrancaba:</strong> RF/R1 < 2 por tolerancia del resistor (19 kΩ real vs. 20 kΩ nominal). Solución: subir RF a 22 kΩ.</li>
                <li><strong>Iteración 3 — Nivel DC en salida:</strong> Offset de entrada del LM317 amplificado. Solución: ajuste del potenciómetro de ganancia.</li>
            </ul>

            <h4>Resultados experimentales</h4>
            <ul>
                <li>Cs = 10 µF (alta humedad): Vout = 656 mV, f = 100 kHz, sin DC</li>
                <li>Cs = 10 pF (baja humedad): Vout = 389 mV, f = 99 kHz, DC = 158 mV</li>
                <li>Error teórico vs. medido: &lt; 0.5% en todos los parámetros</li>
            </ul>

            <h4>Herramientas utilizadas</h4>
            <ul>
                <li>Simulación: <strong>Multisim</strong> y <strong>LTspice</strong></li>
                <li>Op-amp: LM317 (entrada JFET)</li>
                <li>Alimentación: ±9 V</li>
                <li>Medición: Osciloscopio RIGOL MSO1104Z, generador de funciones</li>
            </ul>
        `,
        fecha: 'Semanas 9–12, Semestre 2025-I',
        tecnologias: ['LM317', 'NE555', 'Multisim', 'LTspice', 'Oscilador Wien', 'TIA'],
        enlace: '',
        etiqueta: 'Proyecto 2 — Medidor de Humedad',
        imagen: 'https://picsum.photos/seed/humedad/400/200'
    },
    {
        id: 3,
        titulo: 'Diseño de PCB — EasyEDA & JLCPCB',
        categoria: 'electronica',
        descripcion: 'Flujo completo de diseño y fabricación de PCB: esquemático en EasyEDA, selección de componentes LCSC, ruteo con plano de cobre GND y pedido con ensamblaje automático SMT en JLCPCB.',
        descripcionLarga: `
            <p>Guía técnica completa para trasladar los diseños analógicos del protoboard a una <strong>PCB profesional</strong>, usando EasyEDA como plataforma EDA y JLCPCB como servicio de fabricación y ensamblaje automático.</p>

            <h4>Flujo de trabajo — 8 pasos</h4>
            <ul>
                <li><strong>Paso 1 — Proyecto nuevo:</strong> Crear contenedor en EasyEDA. Editar el Title Block (nombre, autor, revisión) — se transfiere al Gerber y queda impreso en la placa.</li>
                <li><strong>Paso 2 — Esquemático:</strong> Usar Commonly Library para símbolos genéricos. Herramientas Wire (W) y Net Port (N) para conexiones físicas y lógicas. Organizar por etapas con Net Ports de mismo nombre para VCC/GND.</li>
                <li><strong>Paso 3 — Componentes reales:</strong> Sustituir genéricos por partes de LCSC. Buscar en jlcpcb.com/parts. Priorizar <em>Basic Parts</em> (sin costo extra) sobre Extended Parts (+$3 USD/referencia).</li>
                <li><strong>Paso 4 — Verificación de Nets:</strong> Design Manager → Nets. Detectar nodos flotantes antes del layout. Un nodo flotante en el esquemático = circuito abierto o corto en la placa fabricada.</li>
                <li><strong>Paso 5 — Layout físico:</strong> ICs al centro, conectores en bordes (clearance ≥ 0.4 mm). Decoupling caps (100 nF) a menos de 5 mm de los pines de alimentación. Ancho de pista calculado por corriente.</li>
                <li><strong>Paso 6 — Plano de cobre GND:</strong> Copper Pour en capas Top y Bottom. Reduce impedancia de retorno, mejora disipación térmica, blindaje EMI y estabilidad estructural.</li>
                <li><strong>Paso 7 — Vista 3D y DRC:</strong> Verificar sobreposición de componentes y clearances. El DRC detectó 3 violaciones en la pista Rf=1MΩ — corregidas antes de exportar.</li>
                <li><strong>Paso 8 — Fabricación:</strong> Exportar Gerber ZIP + BOM (.csv) + Pick and Place (.csv). Subir a JLCPCB, activar PCB Assembly, confirmar previsualización 3D.</li>
            </ul>

            <h4>Herramientas utilizadas</h4>
            <ul>
                <li><strong>EasyEDA</strong> (versión web y escritorio)</li>
                <li><strong>LCSC</strong> (catálogo de componentes integrado)</li>
                <li><strong>JLCPCB</strong> (fabricación + ensamblaje SMT)</li>
            </ul>

            <h4>Lecciones aprendidas</h4>
            <ul>
                <li>Siempre verificar LCSC Part # antes de confirmar footprint — un error obliga a re-fabricar.</li>
                <li>Ejecutar DRC antes de exportar: detectar violaciones de clearance en el software cuesta segundos; en la placa fabricada, semanas.</li>
                <li>Agregar test pads en nodos críticos para medición con osciloscopio sin soldaduras adicionales.</li>
            </ul>
        `,
        fecha: 'Semanas 13–14, Semestre 2025-I',
        tecnologias: ['EasyEDA', 'JLCPCB', 'LCSC', 'Gerber', 'PCB Design'],
        enlace: '',
        etiqueta: 'Proyecto 3 — Diseño PCB',
        imagen: 'https://picsum.photos/seed/pcbdesign/400/200'
    },
    {
        id: 4,
        titulo: 'Sintetizador Analógico de ECG',
        categoria: 'electronica',
        descripcion: 'Síntesis analógica completa de señal ECG (P-QRS-T) con NE555 y LM358. Simula taquicardia, bradicardia y onda T invertida mediante control paramétrico independiente por módulo.',
        descripcionLarga: `
            <p>Sistema analógico modular para sintetizar una señal de electrocardiograma (ECG) con morfología <strong>P-QRS-T completa</strong>, sin microprocesadores ni conversores D/A. Diseñado sobre el modelo matemático de suma de gaussianas para control paramétrico independiente de cada onda.</p>

            <h4>Anomalías cardíacas simuladas</h4>
            <ul>
                <li><strong>Bradicardia (&lt;60 bpm):</strong> Aumentar R2 del NE555 astable → mayor período → morfología inalterada.</li>
                <li><strong>Taquicardia (&gt;100 bpm):</strong> Reducir R2 del NE555 astable → menor período → morfología inalterada.</li>
                <li><strong>Onda T invertida:</strong> Activar amplificador inversor (jumper) en módulo T → a_T cambia de +0.40 a −0.40 → ritmo inalterado.</li>
            </ul>

            <h4>Arquitectura modular — 7 bloques</h4>
            <ul>
                <li><strong>Módulo 1 — Generador de Ritmo:</strong> NE555 astable. T = 0.693·(R1+2·R2)·C. Potenciómetro R2 = 100 kΩ para ajustar BPM.</li>
                <li><strong>Módulo 2 — Temporización:</strong> NE555 monoestables en cascada (NO se usó CD4017 — ver abajo). Ventanas P→QRS→T con duraciones independientes por RC individual.</li>
                <li><strong>Módulos 3a/3b — Generadores P y T:</strong> NE555 monoestable + Filtro Sallen-Key 2° orden + Amplificador variable.</li>
                <li><strong>Módulo 4 — Generador QRS:</strong> Tres subgeneradores (Q, R, S) con el mismo esquema de 3 etapas. Q y S con amplificador inversor para polaridad negativa.</li>
                <li><strong>Módulo 5 — Sumador QRS:</strong> LM358 sumador. V_QRS = V_Q + V_R + V_S.</li>
                <li><strong>Módulo 6 — Sumador ECG Final:</strong> LM358 sumador. V_ECG = V_P + V_QRS + V_T.</li>
                <li><strong>Módulo 7 — Salida:</strong> Buffer (seguidor de tensión) para conexión directa al osciloscopio.</li>
            </ul>

            <h4>Por qué NE555 en cascada y no CD4017</h4>
            <p>El CD4017 genera salidas de <em>igual duración</em> (acopladas a la frecuencia global del reloj), lo que impide ajustar P, QRS y T de forma independiente. Los <strong>monoestables NE555 en cascada</strong> tienen cada uno su propia red RC (T = 1.1·R·C), permitiendo modificar la duración de cualquier onda sin afectar las demás — requisito fundamental para la síntesis paramétrica.</p>

            <h4>Parámetros de diseño</h4>
            <ul>
                <li>P: 0.2–0.4 V, 80–120 ms, positiva</li>
                <li>Q: −0.5 V, 60 ms, negativa</li>
                <li>R: +2.0 V, 120 ms, positiva</li>
                <li>S: −0.7 V, 90 ms, negativa</li>
                <li>T: 0.3–0.6 V, 120–200 ms, positiva / negativa (jumper)</li>
            </ul>

            <h4>Errores encontrados (requirió múltiples iteraciones)</h4>
            <ul>
                <li>Q, R y S se disparaban simultáneamente — corregido conectando monoestables en cascada con flanco de bajada del anterior.</li>
                <li>Amplitud de R insuficiente (+1.2 V en lugar de +2 V) con ±5 V. Corregido aumentando alimentación a ±9 V.</li>
                <li>Forma de campana irregular — ajuste de C_filtro de 0.1 µF a 0.22 µF para reducir fc del Sallen-Key.</li>
                <li>Onda T no invertía — faltaba resistencia de referencia a tierra en pin no inversor del inversor. Corregido con R = 10 kΩ a GND.</li>
            </ul>

            <h4>Herramientas utilizadas</h4>
            <ul>
                <li>Simulación: <strong>Multisim</strong> y <strong>LTspice</strong></li>
                <li>Componentes: NE555 (×5), LM358, potenciómetros, filtros RC activos</li>
                <li>Medición: Osciloscopio RIGOL MSO1104Z</li>
                <li>Alimentación: ±9 V (módulo QRS), ±5 V (lógica 555)</li>
            </ul>
        `,
        fecha: 'Semanas 15–18, Semestre 2025-I',
        tecnologias: ['NE555', 'LM358', 'Multisim', 'LTspice', 'ECG Synthesis', 'Op-Amp'],
        enlace: '',
        etiqueta: 'Proyecto 4 — Sintetizador ECG',
        imagen: 'https://picsum.photos/seed/ecgsynth/400/200'
    }
];

// app

const app = document.getElementById('app');
let filtroActivo = 'todos';

function renderizarHome() {
    const filtrados = filtroActivo === 'todos'
        ? proyectos
        : proyectos.filter(p => p.categoria === filtroActivo);

    const gridHTML = filtrados.length === 0
        ? `<div class="empty-state"><span>📭</span>No hay proyectos en esta categoría.</div>`
        : filtrados.map(proyecto => {
            const imagenHTML = proyecto.imagen
                ? `<img class="card-image" src="${proyecto.imagen}" alt="${proyecto.titulo}" loading="lazy">`
                : '';
            return `
                <article class="project-card" data-id="${proyecto.id}">
                    ${imagenHTML}
                    <div class="card-content">
                        <span class="card-category">${proyecto.etiqueta}</span>
                        <h3 class="card-title">${proyecto.titulo}</h3>
                        <p class="card-description">${proyecto.descripcion}</p>
                        <div class="card-footer">
                            <span class="card-date">${proyecto.fecha}</span>
                            <span class="card-tech-tag">${proyecto.tecnologias[0]}</span>
                        </div>
                    </div>
                </article>`;
        }).join('');

    const html = `
        <header class="header">
            <div class="header-top">
                <span class="badge">2025-1</span><span class="dot-separator">·</span><span class="badge-uni">UNIVERSIDAD SURCOLOMBIANA</span>
            </div>
            <h1 class="title">Portafolio de Proyectos</h1>
            <p class="subtitle">Compendio de trabajos realizados en Electrónica Analógica 3 durante el semestre académico.</p>
            <div class="header-line"></div>
        </header>
        <nav class="filters">
            <button class="filter-btn ${filtroActivo === 'todos' ? 'active' : ''}" data-filter="todos">Todos</button>
            <button class="filter-btn ${filtroActivo === 'electronica' ? 'active' : ''}" data-filter="electronica">Electrónica</button>
        </nav>
        <section class="projects-grid">${gridHTML}</section>
        ${renderizarOwner()}
        <footer class="footer"><div class="header-line"></div><p>© 2025 · Electrónica Analógica 3 · Universidad Surcolombiana</p></footer>
    `;

    app.innerHTML = html;

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id, 10);
            navegarAProyecto(id);
        });
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filtroActivo = btn.dataset.filter;
            renderizarHome();
        });
    });
}

function renderizarProyecto(id) {
    const proyecto = proyectos.find(p => p.id === id);
    if (!proyecto) {
        app.innerHTML = `<p>Proyecto no encontrado. <a href="/">Volver al inicio</a></p>`;
        return;
    }

    const imagenHTML = proyecto.imagen
        ? `<img class="detail-image" src="${proyecto.imagen}" alt="${proyecto.titulo}">`
        : '';

    const linkHTML = proyecto.enlace
        ? `<a href="${proyecto.enlace}" target="_blank" rel="noopener">Ver en GitHub →</a>`
        : '';

    const html = `
        <header class="header">
            <a href="/" class="back-link" data-navigo>← Volver al portafolio</a>
            <div class="header-line"></div>
        </header>
        <article class="project-detail">
            ${imagenHTML}
            <span class="detail-badge">${proyecto.etiqueta}</span>
            <h1 class="detail-title">${proyecto.titulo}</h1>
            <p class="detail-date">${proyecto.fecha}</p>
            <div class="detail-description">${proyecto.descripcionLarga}</div>
            <div class="detail-tech">${proyecto.tecnologias.map(t => `<span>${t}</span>`).join('')}</div>
            ${linkHTML ? `<div class="detail-links">${linkHTML}</div>` : ''}
        </article>
        ${renderizarOwner()}
        <footer class="footer"><div class="header-line"></div><p>© 2025 · Electrónica Analógica 3</p></footer>
    `;

    app.innerHTML = html;

    const backLink = document.querySelector('.back-link');
    if (backLink) {
        backLink.addEventListener('click', (e) => {
            e.preventDefault();
            history.pushState(null, null, '/');
            renderizarHome();
        });
    }
}

function renderizarOwner() {
    const fotoHTML = infoDueno.foto && infoDueno.foto !== 'XXXXX'
        ? `<img class="owner-avatar" src="${infoDueno.foto}" alt="Foto de ${infoDueno.nombre}" loading="lazy">`
        : '';
    return `
        <section class="owner-section">
            <div class="owner-card">
                ${fotoHTML}
                <div class="owner-info">
                    <h2 class="owner-name">${infoDueno.nombre}</h2>
                    <p class="owner-bio">${infoDueno.bio}</p>
                    <div class="owner-contact">
                        <a href="mailto:${infoDueno.email}">✉ ${infoDueno.email}</a>
                        <a href="${infoDueno.github}" target="_blank" rel="noopener">⌨ GitHub</a>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function navegarAProyecto(id) {
    const url = `/proyecto/${id}`;
    history.pushState({ proyectoId: id }, '', url);
    renderizarProyecto(id);
}

window.addEventListener('popstate', (event) => {
    if (event.state && event.state.proyectoId) {
        renderizarProyecto(event.state.proyectoId);
    } else {
        renderizarHome();
    }
});

(function iniciar() {
    const path = window.location.pathname;
    const match = path.match(/^\/proyecto\/(\d+)$/);
    if (match) {
        const id = parseInt(match[1], 10);
        history.replaceState({ proyectoId: id }, '', path);
        renderizarProyecto(id);
    } else {
        history.replaceState(null, null, '/');
        renderizarHome();
    }
})();