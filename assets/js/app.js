(function () {
    'use strict';

    // Variable para rastrear el elemento que abrió el modal
    let lastActiveElement = null;

    // 1. Base de datos simulada de noticias ordenada por fecha descendente
    function parseFechaEspanol(fechaStr) {
        if (!fechaStr) return new Date();
        const limpia = fechaStr.replace(',', '').toLowerCase().trim();
        const partes = limpia.split(/\s+/);
        
        const dia = parseInt(partes[0], 10) || 1;
        const mesTexto = partes[2];
        const anio = parseInt(partes[3], 10) || 2026;
        
        const meses = {
            enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5,
            julio: 6, agosto: 7, septiembre: 8, octubre: 9, noviembre: 10, diciembre: 11
        };
        
        const mes = meses[mesTexto] !== undefined ? meses[mesTexto] : 0;
        return new Date(anio, mes, dia);
    }

    const noticiasData = [...noticiasArrayFull].sort((a, b) => {
        return parseFechaEspanol(b.fecha) - parseFechaEspanol(a.fecha);
    });

    // 2. Estado Global de la Interfaz
    let searchQuery = '';
    let currentFilter = 'todos';
    let visibleCount = 6;
    const itemsPerStep = 6;

    // 3. Elementos del DOM
    const newsContainer = document.getElementById('news-container');
    const resultsCount = document.getElementById('results-count');
    const searchInput = document.getElementById('search-input');
    const fakeNewsInput = document.getElementById('fake-news-input');
    const btnNotify = document.getElementById('btn-notify');
    const btnLoadMore = document.getElementById('btn-load-more');
    const filterButtons = document.querySelectorAll('.btn-filter');

    // 4. Modal Elements
    const modalTitle = document.getElementById('modal-news-title');
    const modalVerdictBadge = document.getElementById('modal-news-verdict');
    const modalDate = document.getElementById('modal-news-date');
    const modalSummary = document.getElementById('modal-news-summary');
    const modalAnalysis = document.getElementById('modal-news-analysis');
    const modalSourcesList = document.getElementById('modal-news-sources');

    // 5. Función para inyectar dinámicamente JSON-LD ClaimReview (SEO de Fact-Checking)
    function updateClaimReviewSchema(visibleNoticias) {
        const schemaElement = document.getElementById('claimreview-schema');
        if (!schemaElement) return;

        const claimsList = visibleNoticias.map(noticia => {
            let reviewRating = "3"; // Impreciso
            let ratingText = "Impreciso";
            if (noticia.veracidad.toLowerCase() === 'falso') {
                reviewRating = "1";
                ratingText = "Falso";
            } else if (noticia.veracidad.toLowerCase() === 'verdadero') {
                reviewRating = "5";
                ratingText = "Verdadero";
            }

            const isoDate = parseFechaEspanol(noticia.fecha).toISOString().split('T')[0];

            return {
                "@context": "https://schema.org",
                "@type": "ClaimReview",
                "datePublished": isoDate,
                "url": window.location.href,
                "claimReviewed": noticia.titulo,
                "author": {
                    "@type": "Organization",
                    "name": "Eco-viva",
                    "url": window.location.origin + window.location.pathname
                },
                "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": reviewRating,
                    "bestRating": "5",
                    "worstRating": "1",
                    "alternateName": ratingText
                },
                "itemReviewed": {
                    "@type": "CreativeWork",
                    "author": {
                        "@type": "Organization",
                        "name": "Redes Sociales / Mensajería"
                    },
                    "datePublished": isoDate
                }
            };
        });

        schemaElement.textContent = JSON.stringify(claimsList, null, 2);
    }

    // 6. Renderizado Dinámico de Noticias con Paginación y Filtros
    function updateNewsList() {
        if (!newsContainer) return;

        // Filtrado conjunto: Búsqueda escrita + Botón de veredicto
        const filtered = noticiasData.filter(noticia => {
            const matchesSearch = noticia.titulo.toLowerCase().includes(searchQuery) ||
                                   noticia.resumen.toLowerCase().includes(searchQuery) ||
                                   noticia.veracidad.toLowerCase().includes(searchQuery);
                                   
            const matchesFilter = currentFilter === 'todos' || 
                                   noticia.veracidad.toLowerCase() === currentFilter;
                                   
            return matchesSearch && matchesFilter;
        });

        // Obtener el lote visible
        const visibleItems = filtered.slice(0, visibleCount);

        // Limpiar contenedor
        newsContainer.innerHTML = '';

        if (visibleItems.length === 0) {
            newsContainer.innerHTML = `
                <div class="col-12 text-center py-5 news-card-animate">
                    <div class="mb-3 text-muted">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
                            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
                        </svg>
                    </div>
                    <p class="text-muted fs-5 fw-medium">No encontramos resultados que coincidan con tus filtros.</p>
                    <p class="text-muted small">Prueba reajustando la búsqueda o seleccionando otro filtro de veracidad.</p>
                </div>`;
            if (resultsCount) resultsCount.textContent = "Mostrando 0 resultados";
            if (btnLoadMore) btnLoadMore.classList.add('d-none');
            updateClaimReviewSchema([]);
            return;
        }

        // Renderizar las tarjetas visibles
        visibleItems.forEach((noticia) => {
            const cardHTML = `
                <div class="col-md-6 col-lg-4 news-card-animate">
                    <div class="card h-100 card-news card-news-clickable" 
                         data-title="${encodeURIComponent(noticia.titulo)}" 
                         tabindex="0" 
                         role="button" 
                         aria-label="Verificación de: ${noticia.titulo}. Veredicto: ${noticia.veracidad}. Clic para ver detalles.">
                        <div class="card-body d-flex flex-column">
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <span class="badge ${noticia.badgeClass} px-3 py-2 rounded-pill fw-bold text-uppercase">${noticia.veracidad}</span>
                                <small class="text-muted">${noticia.fecha}</small>
                            </div>
                            <h5 class="card-title fw-bold mb-3">${noticia.titulo}</h5>
                            <p class="card-text text-muted flex-grow-1">${noticia.resumen.substring(0, 130)}...</p>
                            <div class="text-king-blue fw-semibold small mt-3 d-flex align-items-center gap-1">
                                Ver verificación completa 
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">
                                    <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            newsContainer.innerHTML += cardHTML;
        });

        // Registrar eventos click y teclado (Enter/Espacio) para abrir el Modal
        const cards = newsContainer.querySelectorAll('.card-news-clickable');
        cards.forEach(card => {
            const handleOpen = () => {
                const titleKey = decodeURIComponent(card.getAttribute('data-title'));
                const noticia = noticiasData.find(n => n.titulo === titleKey);
                if (noticia) {
                    openNewsModal(card, noticia);
                }
            };

            card.addEventListener('click', handleOpen);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpen();
                }
            });
        });

        // Actualizar contador
        if (resultsCount) {
            resultsCount.textContent = `Mostrando ${visibleItems.length} de ${filtered.length} caso(s)`;
        }

        // Controlar visibilidad del botón "Cargar más"
        if (btnLoadMore) {
            if (visibleCount >= filtered.length) {
                btnLoadMore.classList.add('d-none');
            } else {
                btnLoadMore.classList.remove('d-none');
            }
        }

        // Actualizar el Schema SEO ClaimReview dinámico
        updateClaimReviewSchema(visibleItems);
    }

    // 7. Función para abrir e inyectar datos en el Modal
    function openNewsModal(triggerElement, noticia) {
        if (!modalTitle || !modalVerdictBadge || !modalDate || !modalSummary || !modalAnalysis || !modalSourcesList) return;

        // Guardar el elemento que disparó el modal para restablecer el foco después
        lastActiveElement = triggerElement;

        modalTitle.textContent = noticia.titulo;
        modalVerdictBadge.textContent = noticia.veracidad;
        modalVerdictBadge.className = `badge ${noticia.badgeClass} px-3 py-2 rounded-pill fw-bold text-uppercase`;
        modalDate.textContent = `Publicado el ${noticia.fecha}`;
        modalSummary.textContent = noticia.resumen;

        // Generar análisis dinámico en base al veredicto
        let analisisHTML = '';
        let fuentesHTML = '';

        if (noticia.veracidad.toLowerCase() === 'falso') {
            analisisHTML = `
                <p>Nuestro equipo de fact-checking del <strong>Colegio Agua Viva</strong>, bajo la dirección del Ing. Daniel Cazorla y en alianza con la <strong>"Central Cazadores" de Cazadores de Fake News</strong> y el <strong>Colegio de Periodistas del Estado Nueva Esparta</strong>, investigó este caso viralizado en redes sociales.</p>
                <p>Tras confrontar los datos con los registros de la base de datos de alertas de Cazadores de Fake News y consultar fuentes oficiales, determinamos que la información <strong>es completamente falsa</strong> y se trata de un bulo diseñado para desinformar.</p>
            `;
            fuentesHTML = `
                <li class="mb-2">Base de datos de desmentidos oficiales de <a href="https://www.cazadoresdefakenews.info/" target="_blank" class="text-king-blue fw-semibold text-decoration-none">Cazadores de Fake News</a>.</li>
                <li class="mb-2">Aclaratoria pública de los organismos oficiales correspondientes.</li>
                <li class="mb-2">Reporte de alertas tempranas emitido por la Central Cazadores.</li>
            `;
        } else if (noticia.veracidad.toLowerCase() === 'verdadero') {
            analisisHTML = `
                <p>La veracidad de este acontecimiento fue confirmada a través de fuentes periodísticas directas en el Estado Nueva Esparta, ratificada por autoridades locales y contrastada con el canal de verificación <strong>Central Cazadores</strong>.</p>
                <p>El reporte es <strong>completamente real</strong>. Corresponde a un anuncio institucional formal y cuenta con la validación de periodistas colegiados y de la red de verificación nacional.</p>
            `;
            fuentesHTML = `
                <li class="mb-2">Boletín Oficial y Gaceta del Estado Nueva Esparta.</li>
                <li class="mb-2">Validación de la red nacional de fact-checking de Cazadores de Fake News.</li>
                <li class="mb-2">Cobertura de prensa y testimonios de periodistas locales.</li>
            `;
        } else { // Impreciso
            analisisHTML = `
                <p>Este caso fue clasificado como <strong>Impreciso</strong> tras ser evaluado en conjunto con la red periodística de <strong>Cazadores de Fake News</strong>, detectando que el rumor mezcla hechos reales con conclusiones engañosas o alarmistas.</p>
                <p>Aunque el suceso original sí ocurrió, la forma en que se propagó en las redes sociales desvirtúa la verdad o añade afirmaciones no comprobadas. Recomendamos leer el reporte completo.</p>
            `;
            fuentesHTML = `
                <li class="mb-2">Análisis de contexto publicado en la web oficial de <a href="https://www.cazadoresdefakenews.info/" target="_blank" class="text-king-blue fw-semibold text-decoration-none">Cazadores de Fake News</a>.</li>
                <li class="mb-2">Entrevistas a especialistas técnicos y comunicados oficiales.</li>
                <li class="mb-2">Aclaración emitida por la junta directiva del Colegio de Periodistas.</li>
            `;
        }

        modalAnalysis.innerHTML = analisisHTML;
        modalSourcesList.innerHTML = fuentesHTML;

        // Mostrar modal usando Bootstrap 5
        const modalEl = document.getElementById('news-detail-modal');
        if (modalEl) {
            const detailModal = new bootstrap.Modal(modalEl);
            detailModal.show();

            // Mover el foco al botón de cerrar dentro del modal para usuarios de lectores de pantalla
            modalEl.addEventListener('shown.bs.modal', function onShown() {
                const closeBtn = modalEl.querySelector('.btn-close');
                if (closeBtn) closeBtn.focus();
                modalEl.removeEventListener('shown.bs.modal', onShown);
            });
        }
    }

    // 8. Evento Buscador
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            visibleCount = itemsPerStep; // Reset paginación
            updateNewsList();
        });
    }

    // 9. Evento Botón Cargar Más
    if (btnLoadMore) {
        btnLoadMore.addEventListener('click', () => {
            visibleCount += itemsPerStep;
            updateNewsList();
        });
    }

    // 10. Eventos Botones de Filtro por Veredicto con soporte ARIA
    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Quitar clase active y estado presionado de todos los botones
                filterButtons.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                
                // Añadir active y presionado al pulsado
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');

                // Actualizar estado y renderizar
                currentFilter = btn.getAttribute('data-filter');
                visibleCount = itemsPerStep; // Reset paginación
                updateNewsList();
            });
        });
    }

    // 11. Validación y Envío de Reporte a WhatsApp
    if (btnNotify && fakeNewsInput) {
        let feedbackElement = document.createElement('div');
        feedbackElement.className = 'invalid-feedback';
        feedbackElement.textContent = 'Por favor, escribe el enlace o texto sospechoso antes de enviar.';
        fakeNewsInput.parentNode.appendChild(feedbackElement);

        fakeNewsInput.addEventListener('input', () => {
            fakeNewsInput.classList.remove('is-invalid');
        });

        btnNotify.addEventListener('click', () => {
            const numeroDestino = "56922579962";
            const reporteUsuario = fakeNewsInput.value.trim();

            if (!reporteUsuario) {
                fakeNewsInput.classList.add('is-invalid');
                fakeNewsInput.focus();
                return;
            }

            fakeNewsInput.classList.remove('is-invalid');
            
            let mensajeWhatsApp = "Hola! Tengo sospechas sobre esta información y me gustaría verificarla:\n\n";
            mensajeWhatsApp += `*Detalles del reporte:*\n"${reporteUsuario}"`;

            const url = `https://wa.me/${numeroDestino}?text=${encodeURIComponent(mensajeWhatsApp)}`;
            window.open(url, '_blank');
        });
    }

    // 12. Retornar el foco al elemento que abrió el modal cuando se cierre
    const modalEl = document.getElementById('news-detail-modal');
    if (modalEl) {
        modalEl.addEventListener('hidden.bs.modal', () => {
            if (lastActiveElement) {
                lastActiveElement.focus();
                lastActiveElement = null;
            }
        });
    }

    // 13. Registro condicional de Service Worker para PWA (seguro ante file://)
    const secureProtocols = ['http:', 'https:'];
    const localHosts = ['localhost', '127.0.0.1'];
    const isSecureContext = secureProtocols.includes(window.location.protocol) || localHosts.includes(window.location.hostname);

    if ('serviceWorker' in navigator && isSecureContext) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./service-worker.js')
                .then((reg) => {
                    console.log('Eco-viva PWA: Service Worker registrado exitosamente en el scope: ', reg.scope);
                })
                .catch((err) => {
                    console.warn('Eco-viva PWA: No se pudo registrar el Service Worker: ', err);
                });
        });
    }

    // Renderizado inicial
    document.addEventListener('DOMContentLoaded', () => {
        updateNewsList();
    });

})();
