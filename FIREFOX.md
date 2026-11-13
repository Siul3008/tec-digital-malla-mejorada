# Instalar en Firefox

La extensión usa el mismo código y manifiesto que Chrome y Edge. Requiere Firefox 115 o posterior.

## Prueba local temporal

1. Extrae el paquete de la extensión.
2. Abre `about:debugging#/runtime/this-firefox`.
3. Pulsa **Cargar complemento temporal**.
4. Selecciona `manifest.json` dentro de la carpeta extraída.
5. Abre o recarga **TEC Digital → Expediente Estudiantil → Plan de Estudios**.

Firefox elimina los complementos temporales al cerrar el navegador. Para una instalación permanente se debe firmar y publicar el paquete en [addons.mozilla.org](https://addons.mozilla.org/developers/). El manifiesto ya incluye un identificador de Gecko y declara que no recopila ni transmite datos.

Al cargar el Plan de Estudios debe aparecer el botón **Vista mejorada**. Si la página ya estaba abierta antes de instalar la extensión, recárgala.
