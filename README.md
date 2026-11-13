# Malla TEC Mejorada — no oficial

Primera versión independiente de curriculummaps. No modifica la página web existente ni utiliza su catálogo de carreras.

## Navegadores compatibles

La versión 0.6.0 usa un único código base para Chrome, Edge y Firefox. Safari permanece pendiente de construcción y prueba en una Mac.

- Chrome y Edge: consulta la instalación descomprimida que aparece abajo.
- Firefox: sigue [FIREFOX.md](FIREFOX.md).
- Safari: la preparación futura está descrita en [SAFARI.md](SAFARI.md), pero todavía no se declara como navegador probado.

## Instalar en Chrome o Edge

1. Si descargaste el ZIP, extráelo en una carpeta permanente.
2. Abre chrome://extensions (Chrome) o edge://extensions (Edge).
3. Activa **Modo de desarrollador**.
4. Pulsa **Cargar descomprimida** y elige la carpeta que contiene manifest.json.
5. Abre o recarga TEC Digital y entra a **Expediente Estudiantil → Plan de Estudios**.
6. Cuando aparezca la malla, pulsa **Vista mejorada**. Para regresar usa **Volver a la vista original**.

La instalación en Chrome, Edge y Firefox no requiere npm ni compilar. Los archivos ejecutados son manifest.json, extractor.js y content.js. Safari sí requiere que una persona con Mac convierta el paquete mediante Xcode antes de instalarlo.

Al pulsar el icono de la Extensión se muestran instrucciones y una demostración ficticia. Esta demostración permite revisar el funcionamiento sin una cuenta del TEC y sin utilizar datos personales.

## Qué hace

- Espera #Contenedor_padre y tarjetas .window_pg con códigos como IC5701.
- Lee requisitos (_req), correquisitos (_coreq), dependencias (_req_by) y equivalencias (_equiv), sin abrir ventanas de materias.
- Agrupa los cursos por semestre cuando puede identificarlo, incluido semestre 0.
- Conserva el estado oficial y añade una indicación calculada aparte.
- Busca el estado tanto en la tarjeta exterior como en sus elementos internos, y colorea toda la materia: verde si está aprobada y azul si está en curso.
- Obtiene el nombre desde texto, campos de AngularJS y atributos accesibles de la tarjeta; si el TEC cambia su HTML muestra **Nombre no identificado** en vez de inventarlo.
- En pantallas pequeñas reduce las columnas y tarjetas para mostrar cerca de dos semestres en vertical y cuatro en horizontal; las conexiones SVG se calculan después del cambio de tamaño.
- Las materias realmente bloqueadas se muestran un poco oscuras. Si todos sus requisitos faltantes están actualmente en curso, conservan el estado oficial **pendiente**, se mantienen claras y muestran **Posible si apruebas las actuales**.
- La posición horizontal y vertical se conserva al seleccionar una materia, por lo que no regresa al semestre 0. La selección se quita tocando nuevamente la materia o cualquier espacio blanco de la malla.
- Al seleccionar una materia dibuja sus conexiones y resalta requisitos en naranja, correquisitos en morado y dependencias en celeste. El panel lateral permite recorrer relaciones, incluso si una materia está fuera de la malla visible.
- Observa cambios de AngularJS, actualiza la vista al cambiar el plan o los estados y retira la interfaz si desaparece u oculta la sección.
- La vista original conserva sus nodos y manejadores AngularJS; solo se oculta temporalmente el contenedor. No se abre automáticamente la vista mejorada.

## Alcance y datos todavía por validar

**La sesión real del TEC Digital no se ha probado desde este entorno.** Las pruebas utilizan HTML ficticio con los selectores proporcionados. No se garantiza aún compatibilidad con todas las variantes del HTML institucional.

El manifest limita la inyección al host HTTPS tecdigital.tec.ac.cr. Como no se proporcionó la URL exacta del módulo, el script observa ese host y solo crea la interfaz cuando encuentra el contenedor confirmado y cursos válidos. No altera otras secciones. all_frames permite detectar el plan si está en un iframe del mismo host. Si la institución utiliza otro host hay que validarlo y ajustar matches; no se incluyen comodines para todos los sitios.

Firefox requiere un identificador propio para firmar el complemento y, para publicaciones nuevas, una declaración de recolección de datos. El manifiesto incluye ambos: declara `none`, de acuerdo con el funcionamiento local de la extensión. Safari usa el mismo manifiesto y exige versión 15.4 o posterior para Manifest V3.

Carrera y plan se obtienen de selectores identificados por su etiqueta, id, name o aria-label, o de campos identificados como nombreCarrera/nombre_carrera y nombrePlan/nombre_plan. Semestre se detecta mediante data-semestre/data-semester, ids con semestre/nivel y encabezados de sección. Si no existe información reconocible se muestra **Semestre sin identificar**, sin inventar el semestre. El título usa Plan de Estudios si no reconoce los metadatos.

El nombre prioriza campos semánticos y encabezados; créditos y horas requieren etiquetas reconocibles. Los datos no identificados no se inventan. El texto de la tarjeta y las clases oficiales se conservan en el modelo en memoria para facilitar futuras adaptaciones del extractor; no se imprimen en consola.

Estados confirmados en el HTML aportado:

| Clase | Estado |
| --- | --- |
| materiaGanada | aprobada |
| materiaCurso | en curso |
| materiaPendiente | pendiente |

Se admite además materiaReprobada, materiaIncompleta y materiaRetirada, así como un estado explícito en data-status o en un campo .estado. **Los nombres de esas tres clases adicionales son convenciones pendientes de confirmar con HTML real.** Una clase distinta se conserva en officialClasses y se muestra como **sin identificar**; nunca se transforma en pendiente ni se deduce por el color. Si el TEC usa otros nombres, se amplía el mapa statuses de extractor.js, sin registrar carreras manualmente.

## Disponibilidad orientativa

- Una materia en curso no cuenta como aprobada.
- Se requieren todos los prerrequisitos listados como códigos simples.
- Se reconoce una equivalencia aprobada si el curso prerrequisito declara esa equivalencia y ambos están presentes en la malla extraída.
- **Requiere matrícula conjunta** significa que hay correquisitos sin aprobar; no garantiza que estos cumplan sus propios requisitos.
- Reglas en texto, alternativas, créditos mínimos o contenedores faltantes producen **Revisar condiciones**. No se interpreta una expresión institucional desconocida como si fuera un requisito vacío.
- Un código prerrequisito fuera de la malla se conserva y no se da por aprobado.
- **Requisitos satisfechos** no garantiza cupo, oferta ni autorización de matrícula.

## Privacidad

Sin servidor, telemetría, fuentes externas, peticiones de red, almacenamiento persistente ni lectura de credenciales. Los cursos se procesan en la memoria del content script y se descartan al abandonar/cerrar la página. No se extrae el nombre del estudiante, carné ni historial completo. La extensión no solicita permisos de cookies, historial, pestañas o almacenamiento.

El dominio del TEC aparece en los permisos del navegador porque es donde se ejecuta el content script. La política de la extensión restringe recursos externos; la garantía principal de ausencia de envíos es que el código no contiene mecanismos de red. El TEC Digital original mantiene su propio funcionamiento.

## Demostración y pruebas

Abre tests/demo.html en tu navegador para probar las dos vistas y las conexiones con cuatro cursos ficticios, sin iniciar sesión. Este archivo carga los mismos scripts de la extensión mediante rutas locales.

Para ejecutar las pruebas automatizadas (Node.js 20 o superior):

    npm ci --ignore-scripts
    npm test

jsdom se utiliza únicamente en desarrollo y no forma parte del código que se inyecta en el TEC Digital.

Las siete pruebas cubren extracción, semestre 0, estados, disponibilidad, condiciones desconocidas, alternancia sin reemplazar el DOM oficial, conexiones SVG, carga tardía, cambios de plan/estado, navegación, texto sin inyección de HTML y alcance del manifest.

Comprobación pendiente con sesión real: carrera/plan, encabezados de todos los semestres, campos de créditos/horas, clases de reprobada/incompleta/retirada, scroll y distribución visual. No compartas el HTML completo de tu expediente si contiene datos personales; basta una estructura de ejemplo anonimizada para ajustar los selectores.

## Archivos

- manifest.json: Manifest V3, host y scripts, sin service worker.
- extractor.js: adaptación de DOM institucional a datos y disponibilidad.
- content.js: observación, Shadow DOM aislado, alternancia y conexiones SVG.
- tests/: demostración y pruebas con datos ficticios.
- docs/: sitio público de privacidad, términos y soporte para las tiendas.
- PUBLISHING.md: proceso completo de publicación.
- STORE_LISTING.md: textos y declaraciones para los formularios de las tiendas.
- TESTING.md: prueba manual obligatoria por navegador.

Documentación técnica: https://developer.chrome.com/docs/extensions/reference/manifest/content-scripts
