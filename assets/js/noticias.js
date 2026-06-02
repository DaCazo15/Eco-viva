const noticiasArrayFull = [
    {
        titulo: "Cadena afirma que suspenderán el suministro de agua potable mañana",
        resumen: "Se difunde un audio que afirma un corte de 48 horas en todo el país. Las autoridades han desmentido el supuesto mantenimiento general de las plantas.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "01 de Junio, 2026"
    },
    {
        titulo: "Aprueban programa de capacitación tecnológica para adultos mayores",
        resumen: "El gobierno oficializó el plan nacional de alfabetización digital enfocado en la tercera edad, el cual será gratuito y con inicio a finales de mes.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "29 de Mayo, 2026"
    },
    {
        titulo: "Supuesto estudio vincula el uso de pantallas con la pérdida de memoria inmediata",
        resumen: "El artículo compartido cita una fuente universitaria prestigiosa, pero la investigación original aclara que los datos no son concluyentes ni determinan causalidad.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "25 de Mayo, 2026"
    },
    {
        titulo: "Anuncian supuesto bono de alimentación de 100$ a través del Sistema Patria",
        resumen: "Mensajes en redes sociales invitan a registrarse en un enlace externo para recibir un subsidio especial. Autoridades recuerdan que los bonos solo se asignan por la plataforma oficial sin intermediarios.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "01 de Junio, 2026"
    },
    {
        titulo: "Inicia plan especial de asfaltado en las avenidas principales de Porlamar",
        resumen: "La alcaldía del municipio Mariño inició la recuperación vial en las avenidas Santiago Mariño y 4 de Mayo como parte del plan de infraestructura del trimestre.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "01 de Junio, 2026"
    },
    {
        titulo: "Aseguran que el ferry de Margarita suspende todas sus salidas por mal tiempo",
        resumen: "La capitanía de puerto restringió temporalmente la salida de embarcaciones menores y lanchas rápidas debido al fuerte oleaje, pero los ferrys de gran calado continuaron operando con retrasos controlados.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "31 de Mayo, 2026"
    },
    {
        titulo: "Cadena de WhatsApp advierte que el consumo de piña con leche produce intoxicación letal",
        resumen: "Médicos y nutricionistas desmienten el rumor viral. La mezcla puede cortarse por la acidez de la fruta, pero no produce compuestos tóxicos ni letales para el cuerpo humano.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "30 de Mayo, 2026"
    },
    {
        titulo: "Estudiantes de Nueva Esparta clasifican al certamen nacional de robótica en Caracas",
        resumen: "El equipo escolar local logró el primer lugar en la eliminatoria regional tras diseñar un prototipo automatizado para la recolección de desechos sólidos.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "30 de Mayo, 2026"
    },
    {
        titulo: "Afirman que la Inteligencia Artificial reemplazará el 80% de los empleos para fin de año",
        resumen: "El reporte original de una consultora internacional indica que el 80% de los puestos de trabajo tendrán tareas automatizables a mediano plazo, pero no que serán eliminados de inmediato.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "29 de Mayo, 2026"
    },
    {
        titulo: "Alerta por supuesto virus respiratorio transmitido a través de cartas postales",
        resumen: "La Organización Mundial de la Salud aclara que la probabilidad de que un virus respiratorio sobreviva y se transmita a través de correspondencia postal de largo trayecto es prácticamente nula.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "28 de Mayo, 2026"
    },
    {
        titulo: "Restablecen servicio eléctrico en Playa el Agua tras trabajos de mantenimiento",
        resumen: "Cuadrillas técnicas completaron la sustitución de transformadores dañados en la subestación local, normalizando el suministro en todo el sector hotelero y comercial.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "28 de Mayo, 2026"
    },
    {
        titulo: "Un estudio demuestra que el café previene por completo el desarrollo de Alzheimer",
        resumen: "Si bien el consumo moderado de cafeína se asocia con un menor riesgo de deterioro cognitivo y contiene antioxidantes, la ciencia médica descarta que funcione como una cura o prevención absoluta.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "27 de Mayo, 2026"
    },
    {
        titulo: "Sorteo digital de pasajes aéreos a Margarita por aniversario de aerolínea",
        resumen: "Se trata de una campaña de phishing orientada a capturar credenciales bancarias y datos personales mediante una encuesta falsa circulada por grupos de mensajería.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "26 de Mayo, 2026"
    },
    {
        titulo: "Declarada la península de Macanao como zona protegida para la cotorra cabeciamarilla",
        resumen: "El decreto regional busca prohibir la deforestación y la caza furtiva en los hábitats clave de esta especie de ave en peligro de extinción endémica del estado.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "26 de Mayo, 2026"
    },
    {
        titulo: "Aseguran que comer limón en ayunas quema grasa corporal en pocos días",
        resumen: "El limón aporta vitamina C y mejora la hidratación, lo cual beneficia al metabolismo. Sin embargo, no tiene propiedades químicas capaces de 'quemar grasa' sin una dieta balanceada.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "24 de Mayo, 2026"
    },
    {
        titulo: "Mensaje afirma que WhatsApp pasará a ser de pago a partir del próximo lunes",
        resumen: "Es una de las cadenas de bulos más antiguas de internet. Meta ha confirmado que la aplicación de mensajería seguirá siendo gratuita para sus usuarios estándar de por vida.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "24 de Mayo, 2026"
    },
    {
        titulo: "Colegio de Periodistas de Nueva Esparta anuncia talleres gratuitos de periodismo digital",
        resumen: "El programa educativo tiene como finalidad capacitar a estudiantes y profesionales en herramientas digitales de verificación de datos y redacción web.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "23 de Mayo, 2026"
    },
    {
        titulo: "Declaran cuarentena general por brote de gripe aviar en granjas locales",
        resumen: "Las autoridades sanitarias implementaron un cerco epidemiológico estricto y de control en un único asentamiento avícola del estado, descartando una alerta epidemiológica generalizada.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "23 de Mayo, 2026"
    },
    {
        titulo: "Video muestra supuesta caída de un meteorito en la costa de Pampatar",
        resumen: "Las imágenes virales corresponden en realidad al despegue nocturno de un cohete espacial de la misión SpaceX en Florida, filmado desde un ángulo que simula una caída libre.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "22 de Mayo, 2026"
    },
    {
        titulo: "Lanzan campaña de vacunación infantil gratuita en ambulatorios de Nueva Esparta",
        resumen: "El operativo cubrirá el esquema básico de inmunización para niños menores de 5 años en los once municipios de la entidad insular.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "22 de Mayo, 2026"
    },
    {
        titulo: "El chocolate amargo cura la depresión según científicos",
        resumen: "El cacao estimula temporalmente la producción de endorfinas y serotonina, ayudando a mejorar el estado de ánimo, pero no reemplaza el tratamiento clínico de la depresión médica.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "21 de Mayo, 2026"
    },
    {
        titulo: "Notifican supuesto cierre definitivo del puente sobre el Lago de Maracaibo",
        resumen: "El paso vehicular fue interrumpido temporalmente durante pocas horas por labores planificadas de mantenimiento estructural. El puente opera con normalidad.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "20 de Mayo, 2026"
    },
    {
        titulo: "Inauguran nueva planta desalinizadora de agua en Península de Macanao",
        resumen: "La instalación proveerá agua apta para el consumo a más de 5.000 familias de la zona costera, ayudando a mitigar la escasez del recurso en la región.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "20 de Mayo, 2026"
    },
    {
        titulo: "Cierran todos los comercios de Porlamar debido a fiscalizaciones imprevistas",
        resumen: "Un operativo de control de impuestos fiscales paralizó temporalmente las actividades de tres establecimientos específicos por inconsistencias contables, el resto operó con normalidad.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "19 de Mayo, 2026"
    },
    {
        titulo: "Cadena afirma que prender la luz del carro de noche es ilegal y causa multas",
        resumen: "Es una leyenda urbana. Aunque encender la luz del habitáculo de noche puede reducir la visibilidad exterior del conductor, ninguna ley de tránsito sanciona este hecho.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "18 de Mayo, 2026"
    },
    {
        titulo: "Registran avistamiento de un grupo de delfines cerca de la Isla de Coche",
        resumen: "Pescadores locales compartieron registros visuales del paso de más de una docena de delfines costeros, un fenómeno común en esta época del año en el Caribe insular.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "18 de Mayo, 2026"
    },
    {
        titulo: "Afirman que cargar el celular toda la noche daña la batería de inmediato",
        resumen: "Los teléfonos modernos tienen circuitos integrados que detienen la carga al llegar al 100%. A largo plazo causa un desgaste menor por calor, pero no produce un daño inmediato.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "17 de Mayo, 2026"
    },
    {
        titulo: "Banco del Tesoro regala tarjetas de crédito con saldo de 500$ por responder encuesta",
        resumen: "Es una estafa digital del tipo phishing. El banco del estado advirtió que no realiza asignaciones de créditos mediante encuestas en enlaces no oficiales.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "16 de Mayo, 2026"
    },
    {
        titulo: "Gobernación de Nueva Esparta inicia censo para emprendedores locales",
        resumen: "El censo busca registrar e identificar los proyectos productivos de la región con el fin de otorgar facilidades de financiamiento y formalización comercial.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "16 de Mayo, 2026"
    },
    {
        titulo: "Aseguran que beber agua fría después de comer causa congestión digestiva severa",
        resumen: "La digestión puede ralentizarse imperceptiblemente para equilibrar la temperatura del agua en el estómago, pero en personas sanas esto no causa ninguna congestión digestiva grave.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "15 de Mayo, 2026"
    },
    {
        titulo: "Cadena advierte que termómetros infrarrojos matan neuronas al tomar la frente",
        resumen: "Científicos y oftalmólogos certifican que los termómetros digitales de uso civil emiten luz infrarroja pasiva o un láser guía inofensivo que no daña tejidos ni células neuronales.",
        veracidad: "Falso",
        badgeClass: "bg-danger",
        fecha: "14 de Mayo, 2026"
    },
    {
        titulo: "Nueva Esparta es seleccionada como sede del próximo congreso nacional de turismo",
        resumen: "La cámara hotelera y el ministerio de turismo definieron la isla de Margarita como el escenario principal para el encuentro de operadores turísticos nacionales de este año.",
        veracidad: "Verdadero",
        badgeClass: "bg-success",
        fecha: "14 de Mayo, 2026"
    },
    {
        titulo: "Afirman que correr 10 minutos al día es equivalente a hacer una hora de pesas",
        resumen: "Aunque correr 10 minutos diarios activa el sistema cardiovascular y mejora la salud, los dos entrenamientos estimulan cualidades físicas distintas (cardio vs fuerza), por lo que no son equivalentes.",
        veracidad: "Impreciso",
        badgeClass: "bg-warning text-dark",
        fecha: "12 de Mayo, 2026"
    }
];