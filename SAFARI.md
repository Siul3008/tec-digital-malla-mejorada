# Preparar la extensión para Safari

Safari 15.4 o posterior admite Manifest V3, pero Apple requiere empaquetar la extensión como una aplicación mediante Xcode. Este paso debe ejecutarse en una Mac.

## Crear el proyecto de Xcode

1. Copia o descarga la carpeta de la extensión en la Mac.
2. Instala y abre Xcode al menos una vez.
3. En Terminal, entra a la carpeta que contiene la extensión y ejecuta:

       xcrun safari-web-extension-packager ./tec-digital-extension --copy-resources

4. Cuando el conversor lo solicite, selecciona Swift y las plataformas deseadas: macOS y, si interesa, iOS/iPadOS.
5. Abre el proyecto generado en Xcode, selecciona tu equipo de firma y ejecuta la aplicación.
6. En Safari abre **Configuración → Extensiones**, activa **TEC Digital · Malla mejorada** y permite acceso a `tecdigital.tec.ac.cr`.
7. Abre o recarga **Expediente Estudiantil → Plan de Estudios**.

El proyecto de Xcode generado no puede construirse desde Windows. Para distribuirlo públicamente en Safari se necesita una cuenta de Apple Developer y revisión de App Store. Para pruebas personales en una Mac, Xcode crea el contenedor de aplicación que Safari necesita.

La extensión no usa código nativo, servidor, almacenamiento ni APIs exclusivas de Chrome. El proyecto de Xcode solo actúa como contenedor para los mismos archivos `manifest.json`, `extractor.js` y `content.js`.
