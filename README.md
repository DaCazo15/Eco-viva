# Eco-viva: Portal Ciudadano de Fact-checking y Verificación

¡Bienvenido a **Eco-viva**! Este es un portal web estático e interactivo desarrollado por estudiantes del **Colegio Agua Viva** (Estado Nueva Esparta, Venezuela). El portal tiene como propósito ser una herramienta útil y accesible para combatir la **infodemia** (la propagación masiva de desinformación y noticias falsas en medios digitales) mediante la recolección, categorización y análisis de rumores locales y nacionales.

El proyecto está postulado como **prototipo piloto de investigación escolar** para el programa de innovación científica **Boots Lab**, organizado por **Impacta Lab**.

---

## 🌟 Características Principales

- **Base de Datos de Desinformación (Fact-checking)**: Más de 30 casos reales de rumores documentados y categorizados meticulosamente.
- **Buscador Funcional**: Sistema de búsqueda instantánea que permite filtrar los casos por palabras clave, fechas, temas o el veredicto emitido.
- **Filtros por Veredicto**: Botones rápidos que filtran dinámicamente las noticias en:
  - 🟢 **Verdadero**: Información plenamente confirmada con fuentes autorizadas.
  - 🔴 **Falso**: Bulos o montajes diseñados para desinformar.
  - 🟡 **Impreciso**: Datos fuera de contexto o verdades a medias.
- **Popups de Detalles Interactivos (Modales)**: Al hacer clic en cualquier tarjeta de rumor, se despliega un modal detallado que incluye:
  - Fecha de publicación.
  - Resumen del rumor que circulaba.
  - Análisis metodológico de la verificación realizada por periodistas.
  - Enlaces de las fuentes oficiales consultadas.
- **Estadísticas de Impacto**: Panel interactivo con métricas reales de casos analizados y reportes procesados.
- **Canal de Reportes Ciudadanos**: Interfaz integrada para enviar sospechas y rumores sospechosos, los cuales son canalizados directamente a la verificación profesional.
- **Sección de Reclutamiento y Captación**: Espacio interactivo que incluye información institucional, roles de voluntariado y un reproductor de video nativo para motivar a nuevos miembros de la comunidad a unirse al proyecto.

---

## 🤝 Alianzas y Colaboración

Nuestra plataforma conecta el desarrollo técnico escolar con la rigurosidad del periodismo profesional:

- **[Cazadores de Fake News](https://www.cazadoresdefakenews.info/)**: Canalizamos sospechas ciudadanas al bot de WhatsApp de su **"Central Cazadores"** para nutrir y entrenar su motor de verificación de forma colaborativa.
- **Colegio de Periodistas del Estado Nueva Esparta (CNP N.E.)**: Respaldo y validación del criterio de verificación según los estándares editoriales y éticos de la comunicación.
- **Boots Lab (by Impacta Lab)**: Contexto de competencia y tutoría científica en el que se desarrolla el proyecto.

---

## 🛠️ Tecnologías Utilizadas

El portal está optimizado para una carga sumamente veloz, con un diseño visual premium y sin requerir infraestructura compleja del lado del servidor:

- **HTML5**: Estructura semántica completa para el SEO y la accesibilidad.
- **CSS3 (Custom)**: Diseño moderno implementando un sistema de variables personalizadas (colores institucionales azul rey/oscuro), rejillas responsivas, transiciones suaves y microanimaciones de interacción.
- **Bootstrap 5**: Utilizado para la distribución fluida del Grid System y los componentes interactivos básicos (Modales, Navbar).
- **Vanilla JavaScript (ES6+)**: Control y lógica del portal:
  - Renderizado dinámico de la base de datos de casos.
  - Motor de búsqueda en tiempo real.
  - Sistema de paginación ("Cargar más").
  - Petición y actualización dinámica de los datos del modal.
  - Clasificación por fecha de publicación.

---

## 📂 Estructura del Repositorio

```bash
Eco-viva/
├── index.html                  # Página de Inicio (Buscador, Estadísticas y Casos)
├── README.md                   # Documentación general del proyecto (este archivo)
└── assets/
    ├── icons/                  # Logotipos e iconografía del portal y alianzas
    ├── media/
    │   └── video.mp4           # Video oficial del equipo
    ├── page/
    │   ├── nosotros.html       # Historia del equipo, alianzas y reclutamiento
    │   └── instrucciones.html  # Guía informativa de veracidad y uso
    ├── style/
    │   └── index.css           # Estilos personalizados unificados del portal
    └── js/
        ├── app.js              # Lógica global y comportamiento interactivo básico
        └── noticias.js         # Base de datos JSON de casos y motor de renderizado
```

---

## 🚀 Instrucciones de Ejecución

Dado que se trata de una aplicación web frontend optimizada, **no requiere de servidores locales avanzados (Node.js, Apache, PHP, etc.) ni de base de datos SQL**. 

1. **Descarga o clona** este repositorio en tu ordenador.
2. Haz doble clic sobre el archivo **`index.html`** de la raíz.
3. Se abrirá de forma automática en tu navegador de preferencia. 

*Nota: Para garantizar la persistencia de las animaciones y el correcto funcionamiento local del reproductor de video nativo, te recomendamos utilizar navegadores actualizados como Google Chrome, Mozilla Firefox, Brave o Microsoft Edge.*

---

## 👥 Créditos y Mentoría

- **Desarrolladores**: Estudiantes del Colegio Agua Viva.
- **Tutoría Técnica y Pedagógica**: Departamento de Programación y Robótica del Colegio Agua Viva.
