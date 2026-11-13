# Publicación de Malla TEC Mejorada

Esta guía separa lo que ya está listo de lo que debe comprobarse manualmente antes de enviar la Extensión a cada tienda.

## Estado antes de publicar

| Navegador | Estado | Acción pendiente |
| --- | --- | --- |
| Microsoft Edge | Probado manualmente | Repetir prueba con el paquete final 0.6.0 |
| Google Chrome | No probado | Cargar descomprimida y ejecutar la lista de `TESTING.md` |
| Mozilla Firefox | No probado | Cargar como complemento temporal y ejecutar `TESTING.md` |
| Safari | No probado | Construir y probar en una Mac; no publicar todavía |

No marques un navegador como compatible en la tienda hasta completar su prueba manual.

## 1. Crear el sitio público de privacidad y soporte

Se recomienda crear un repositorio independiente llamado `tec-digital-malla-mejorada` para no mezclar la Extensión con la página de mallas existente.

1. Crea el repositorio público en GitHub.
2. Sube el código fuente y la carpeta `docs`.
3. En **Settings → Pages**, publica desde la rama principal y la carpeta `/docs`.
4. Verifica en una ventana privada que estas direcciones abran sin iniciar sesión:
   - `https://siul3008.github.io/tec-digital-malla-mejorada/privacy.html`
   - `https://siul3008.github.io/tec-digital-malla-mejorada/terms.html`
   - `https://siul3008.github.io/tec-digital-malla-mejorada/support.html`
5. Comprueba que el enlace de GitHub Issues exista. Si el repositorio usa otro nombre, reemplaza todas las URL antes de publicar.

La política debe permanecer pública y actualizada mientras la Extensión esté disponible.

## 2. Preparar las imágenes

- Icono: ya se incluyen PNG de 16, 32, 48, 96, 128, 256 y 512 px.
- Chrome exige al menos una captura de 1280×800 px o 640×400 px y una imagen promocional de 440×280 px.
- Edge recomienda un logotipo cuadrado de 300×300 px, con mínimo de 128×128 px.
- Usa la demostración ficticia para las capturas. No publiques imágenes que muestren nombre, carné, correo, calificaciones o datos reales.

## 3. Chrome Web Store

1. Registra una cuenta en el [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole/). Google cobra una tarifa única de registro cuyo importe se muestra durante el proceso.
2. Verifica la identidad y el correo del editor cuando el panel lo solicite.
3. Crea un elemento nuevo y carga el ZIP para Chromium.
4. Copia los textos de `STORE_LISTING.md`.
5. Selecciona una categoría como **Productividad** o **Educación**.
6. Añade capturas sin datos personales y la imagen promocional.
7. En privacidad declara:
   - propósito único: mejorar visualmente el Plan de Estudios de TEC Digital;
   - permiso del sitio: necesario para leer las materias que ya aparecen en esa página;
   - código remoto: no;
   - recopilación o transmisión de datos: ninguna;
   - venta, publicidad y analítica: ninguna.
8. Introduce la URL pública de `privacy.html`.
9. Guarda primero como borrador, revisa todas las declaraciones y luego envía a revisión.

Documentación oficial: https://developer.chrome.com/docs/webstore/publish

## 4. Microsoft Edge Add-ons

1. Entra a [Microsoft Partner Center](https://partner.microsoft.com/dashboard/microsoftedge/overview) con la cuenta que será propietaria de la Extensión.
2. Crea una extensión nueva y carga el mismo ZIP para Chromium.
3. Completa disponibilidad, propiedades, privacidad y ficha de tienda.
4. Usa los textos de `STORE_LISTING.md` y la URL pública de privacidad.
5. Declara que no usa código remoto ni recopila información.
6. Explica en las notas de certificación que el contenido real requiere una cuenta institucional, pero que el botón de la Extensión abre una demostración ficticia local para revisión.
7. Envía a certificación.

Documentación oficial: https://learn.microsoft.com/microsoft-edge/extensions/publish/publish-extension

## 5. Mozilla Add-ons

1. Prueba primero la Extensión desde `about:debugging#/runtime/this-firefox`.
2. Inicia sesión en [addons.mozilla.org/developers](https://addons.mozilla.org/developers/).
3. Elige **Submit a New Add-on** y distribución pública en AMO.
4. Carga el paquete de Firefox. Mozilla debe firmarlo para que pueda instalarse permanentemente.
5. Completa la ficha, la política de privacidad y las notas para revisión.
6. Indica que no hay código ofuscado, pasos de compilación, dependencias de ejecución ni transmisión de datos.

Documentación oficial: https://extensionworkshop.com/documentation/publish/submitting-an-add-on/

## 6. Safari

No se puede validar Safari desde Windows. Déjalo fuera de la primera publicación.

Cuando tengas acceso a una Mac:

1. Instala Xcode.
2. Convierte la carpeta de la Extensión con `xcrun safari-web-extension-packager`.
3. Prueba Safari para macOS. Para iPhone y iPad puedes usar los simuladores de Xcode; no es obligatorio tener un dispositivo físico.
4. Corrige cualquier incompatibilidad informada por el empaquetador.
5. Para distribución pública, inscríbete en Apple Developer Program, firma el contenedor y envíalo mediante App Store Connect.

Documentación oficial: https://developer.apple.com/documentation/safariservices/distributing-your-safari-web-extension

## 7. Actualizaciones

Para cada actualización:

1. Aumenta `version` en `manifest.json`.
2. Ejecuta las pruebas automatizadas y manuales.
3. Genera paquetes nuevos sin `node_modules`, archivos de prueba ni datos reales.
4. Sube la nueva versión dentro de la ficha existente de cada tienda. No crees otra extensión.
5. Actualiza las notas de versión y las políticas si cambió el tratamiento de información.

## Revisión legal práctica

Los documentos incluidos están redactados para el funcionamiento actual: gratuito, local, sin cuentas, publicidad, analítica ni servidores. Deben revisarse si se añade cualquiera de esas funciones. Una revisión profesional resulta especialmente recomendable antes de monetizar, recopilar información, incorporar pagos o firmar acuerdos institucionales.
