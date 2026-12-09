# Plataforma de invitaciones digitales

Sitio frontend estático para presentar un catálogo de invitaciones digitales y recibir solicitudes de personalización mediante WhatsApp. El proyecto conserva cuatro diseños independientes y sus recursos visuales originales.

> **Estado:** base comercial inicial / demostraciones. Antes de publicar o entregar invitaciones, completa los valores de configuración y sustituye todos los datos de ejemplo.

## Tecnologías

- HTML5 semántico.
- CSS3 (Grid, Flexbox, variables CSS y media queries).
- JavaScript vanilla (sin frameworks ni dependencias de ejecución).
- Recursos gráficos locales incluidos en el repositorio.

No requiere compilación, instalación de paquetes ni servidor backend.

## Estructura del proyecto

```text
digital-invitations/
├── index.html
├── catalogo.html
├── plan-basico.html
├── plan-intermedio.html
├── plan-premium.html
├── styles.css
├── README.md                  # Presentación del proyecto
├── README_DESARROLLO.md       # Documentación técnica
├── assets/
│   └── js/
│       ├── site-config.js
│       └── site.js
├── plantillas_card/
│   ├── basico/
│   │   └── plantilla_invitacion_navidad.html
│   ├── estandar/
│   │   ├── plantilla_invitacion_boda.html
│   │   └── plantilla_invitacion_xv_interactiva.html
│   └── premium/
│       └── plantilla_xv_edicion_especial.html
└── eventos_creados/
    └── XV-cumple/
        ├── invitacion.html
        └── imgs/
            ├── image.png
            ├── image copy.png
            └── XV_globod.png
```

## Ejecutar localmente

1. Descomprime el proyecto.
2. Abre la carpeta en Visual Studio Code.
3. Utiliza Live Server para recorrer varias páginas y probar el carrito, que se comparte mediante `localStorage` en el mismo origen. También puedes abrir `index.html` directamente para revisar contenido estático.
4. Revisa los planes en `index.html` y `catalogo.html`; abre cada página de plan para consultar sus plantillas.

Al ser un sitio estático, no se necesita `npm install`.

## Catálogo actual

| Plantilla | Tipo | Archivo |
|---|---|---|
| Una noche para recordar | XV años | `plantillas_card/estandar/plantilla_invitacion_xv_interactiva.html` |
| Una nueva aventura | Boda | `plantillas_card/estandar/plantilla_invitacion_boda.html` |
| Navidad en familia | Reunión navideña | `plantillas_card/basico/plantilla_invitacion_navidad.html` |
| Una noche para brillar | XV años especial | `plantillas_card/premium/plantilla_xv_edicion_especial.html` |

Cada invitación conserva su paleta, tipografía, estructura y animaciones propias. La estética oscura con acento celeste se utiliza en la página principal y no se impone sobre las invitaciones individuales.

## Configuración general y WhatsApp

Edita `assets/js/site-config.js`:

```js
window.SITE_CONFIG = {
  brandName: "Nombre comercial",
  whatsappNumber: "593XXXXXXXXX",
  generalMessage: "Hola, quisiera información sobre una invitación digital personalizada."
};
```

- `brandName`: nombre que aparece en el pie de la página principal.
- `whatsappNumber`: número de WhatsApp con código de país, solo dígitos. Para Ecuador comienza por `593`. No escribas `+`, espacios ni guiones.
- `generalMessage`: texto precargado para las solicitudes generales.

El valor que viene en el archivo es ilustrativo: reemplázalo por el número real antes de publicar. Los enlaces de contacto generales utilizan `generalMessage`. La solicitud de una plantilla incluye el nombre, tipo de evento, plan y precio cuando están disponibles.

## Planes, catálogo y páginas de plantillas

La portada (`index.html`) presenta las tres opciones comerciales y una muestra visual de cada una:

| Plan | Precio | Página de plantillas | Carpeta de origen |
|---|---:|---|---|
| Básico | $12 | `plan-basico.html` | `plantillas_card/basico/` |
| Intermedio | $18 | `plan-intermedio.html` | `plantillas_card/estandar/` |
| Premium | $25 | `plan-premium.html` | `plantillas_card/premium/` |

`catalogo.html` ofrece la misma selección con ejemplos pequeños y enlaces a las páginas de cada plan. El nombre comercial **Intermedio** utiliza actualmente la carpeta `estandar/`; la ruta se conserva para no romper los enlaces existentes. Cada página de plan lista todas las plantillas asignadas a ese nivel y enlaza a la demostración correspondiente.

El botón **Elegir este plan** inicia una consulta por WhatsApp sobre el plan. **Ver plantillas** abre la página con sus diseños.

## Selección múltiple y carrito

En las páginas de plan, el enlace **Solicitar** de cada plantilla abre una ventana con dos opciones:

- **Pedir solo esta:** abre WhatsApp con la plantilla, tipo de evento, plan y precio.
- **Elegir varias plantillas:** añade la selección al carrito y activa el modo de selección múltiple.

Una vez activado, las siguientes plantillas se agregan al mismo carrito, incluso al navegar entre páginas de plan en la misma pestaña. El carrito presenta el nombre, plan, tipo de evento y precio, permite quitar plantillas y prepara un mensaje con cada artículo y el total. Los precios se suman una vez por cada selección; si una plantilla no tiene un precio asociado, el total queda pendiente de confirmar.

El carrito se guarda en `localStorage` con la clave `lamina-invitation-cart-v1`; el modo múltiple usa `lamina-invitation-multiple-mode-v1`. **Vaciar selección** elimina los artículos y desactiva ese modo. Tras enviar por WhatsApp, la selección permanece guardada hasta que el cliente la vacíe.

El componente del carrito y la ventana se generan desde `assets/js/site.js`; sus estilos están en `styles.css`. No hace falta añadir marcado del carrito a cada página, pero estas deben cargar ambos recursos.

## Personalización manual antes de cada entrega

Sigue esta lista para preparar una invitación para un cliente:

1. **Duplica la plantilla elegida.** No edites directamente el archivo maestro si deseas conservar una versión limpia. Guarda la copia con un nombre de carpeta/archivo claro para el evento.
2. **Busca los textos de demostración.** Reemplaza nombres, anfitriones, destinatarios, títulos, descripciones, mensajes y cualquier referencia a familias o personas de ejemplo.
3. **Actualiza fecha y hora en todos los lugares.** Revisa portada, sección de detalles, textos de cuenta regresiva, confirmación y cualquier recordatorio. Comprueba también el año y el día de la semana.
4. **Configura la cuenta regresiva.** En las plantillas XV, actualiza el valor ISO dentro de `new Date("AAAA-MM-DDTHH:mm:ss-05:00")`. Ajusta el desplazamiento horario si el evento no utiliza la hora de Ecuador continental. No dejes una fecha vencida.
5. **Actualiza ubicación y mapa.** Cambia la dirección visible y el parámetro `query` del enlace de Google Maps por la dirección real. Comprueba que el enlace abra el lugar correcto.
6. **Configura WhatsApp para confirmaciones.** En el objeto `eventConfig` al final de cada plantilla, escribe `whatsappNumber` en formato internacional sin símbolos y adapta `confirmationMessage`. El número general de pedidos del sitio se configura aparte en `assets/js/site-config.js`.
7. **Reemplaza fotografías.** Copia las imágenes del cliente a la carpeta de recursos de esa invitación. Actualiza los atributos `src` correspondientes y los textos `alt`. Mantén nombres de archivo simples, sin caracteres especiales y con extensión correcta.
8. **Revisa elementos interactivos.** Prueba el botón de abrir invitación, la cuenta regresiva, el desplegable de regalos y los botones de mapa/WhatsApp que utilice esa plantilla.
9. **Comprueba el contenido completo.** Busca expresiones como `ejemplo`, `ficticio`, `Valentina`, `Sofía`, `Mateo`, `Rivera`, `Jardines`, `Ejemplos` y datos de direcciones de muestra. No todos aparecerán en cada plantilla.
10. **Haz una prueba en móvil.** Abre el enlace en un teléfono o emula una pantalla pequeña. Comprueba que textos, imágenes y botones no se corten.
11. **Entrega la copia, no la plantilla base.** Conserva los archivos originales del catálogo para reutilizarlos con el siguiente cliente.

### Configuración de los datos del evento

Los datos visibles de las invitaciones se encuentran en el HTML para mantener cada diseño fácil de leer y editar. Los datos de interacción (WhatsApp y mensajes de confirmación) están agrupados en el objeto `eventConfig` del script al final de cada plantilla. En las plantillas con cuenta regresiva, la fecha se establece en la variable `eventDate`.

No se ha introducido un sistema de edición ni una base de datos: la personalización continúa siendo manual, tal como se solicitó.

## Agregar una nueva plantilla

1. Crea una carpeta dentro de `plantillas_card/` (o una carpeta de categoría si necesita recursos propios).
2. Añade un archivo HTML completo y mantén sus estilos aislados dentro del archivo o en un CSS propio de esa plantilla.
3. Coloca imágenes en una carpeta local junto a la plantilla y utiliza rutas relativas.
4. Añade una tarjeta a la página del plan correspondiente (`plan-basico.html`, `plan-intermedio.html` o `plan-premium.html`) y un ejemplo en `catalogo.html` y `index.html` si aplica.
5. La tarjeta debe incluir:
   - enlace de demostración al HTML;
   - nombre de la plantilla;
   - tipo de celebración;
   - descripción breve;
   - enlace de solicitud con la clase `order-link` y los atributos `data-order-template` y `data-order-type`.
   - para incluir el precio y el nombre del plan en los mensajes y el total, usa el formato `Nombre de plantilla · Plan Intermedio ($18)` en `data-order-template`.
6. Prueba el enlace desde la página principal y abre la plantilla directamente.

Ejemplo del enlace de solicitud:

```html
<a class="text-link order-link"
   data-order-template="Nombre de la plantilla · Plan Intermedio ($18)"
   data-order-type="Cumpleaños"
   href="#contacto">Solicitar ↗</a>
```

`assets/js/site.js` usa esos atributos para la ventana de selección y los mensajes de WhatsApp. Si se omite el plan y el precio, el carrito muestra ese artículo como precio por consultar y no calcula un total final.

## Actualizar imágenes

- Mantén los archivos dentro de la carpeta de recursos de la plantilla.
- Actualiza la ruta relativa en `src`, por ejemplo `imgs/foto-evento.webp`.
- Escribe un `alt` descriptivo para imágenes informativas; usa `alt=""` si son puramente decorativas.
- Optimiza imágenes grandes antes de publicarlas (WebP o AVIF cuando sea compatible con el flujo de trabajo).
- No elimines recursos existentes hasta comprobar que ninguna plantilla los referencia.

## Actualizar el catálogo

La portada (`index.html`) muestra los tres planes con precios y ejemplos. `catalogo.html` repite las opciones con muestras breves. Las plantillas completas están en las páginas de cada plan. Para cambiar una tarjeta, actualiza el nombre, tipo, descripción, archivo de demostración y atributos `data-order-template` / `data-order-type`. Para agregar una tarjeta, duplica la estructura `article.template-card` de la página del plan y reemplaza todos sus datos.

## Comprobaciones antes de publicar

- El número de WhatsApp general está configurado en `assets/js/site-config.js`.
- Cada invitación tiene el número y mensaje de confirmación correctos.
- Fechas y cuentas regresivas coinciden y están en el futuro.
- Mapas, imágenes y enlaces abren los recursos correctos.
- No hay nombres, direcciones, mensajes ni fotos de demostración.
- La página principal y cada plantilla funcionan en escritorio y móvil.
- Los botones de solicitud abren la opción individual o el flujo del carrito según corresponda.
- El mensaje de WhatsApp enumera los artículos seleccionados y refleja sus precios.
- La versión entregada al cliente no muestra el aviso de invitación de demostración.

## Identidad de marca

El sitio utiliza la marca **LÚMINA**. El isotipo de `assets/img/Logos/isotipo_LA.png` aparece en la navegación y como favicon de las páginas comerciales y de las demostraciones. El nombre se define en `assets/js/site-config.js` mediante `brandName`.

Los pies de página comerciales muestran el aviso de derechos reservados de LÚMINA y a **Daniel Valencia Estupiñán · CEO del proyecto**. Si cambia el nombre de la marca o la persona responsable, actualiza `index.html`, `catalogo.html` y las páginas `plan-*.html`.

Queda pendiente configurar el número real de WhatsApp, revisar los textos comerciales para publicación, incorporar enlaces de redes oficiales si se necesitan y ajustar metadatos/enlaces al dominio definitivo. La interfaz utiliza fuentes del sistema para evitar dependencias externas.

## Limitaciones actuales

- No hay panel administrativo ni editor visual.
- No hay pagos en línea, base de datos ni almacenamiento remoto de pedidos. El carrito se guarda únicamente en el navegador hasta vaciarlo.
- Los pedidos se inician por WhatsApp; el seguimiento y la entrega se coordinan manualmente.
- Los datos de cada invitación se modifican directamente en sus archivos.
- Las invitaciones incluidas son demostraciones y requieren personalización completa antes de una entrega real.


## Organización por planes

Las plantillas maestras se almacenan en `plantillas_card/`, separadas en tres carpetas:

- `basico/`: plantillas del plan Básico.
- `estandar/`: plantillas del plan Intermedio.
- `premium/`: plantillas del plan Premium.

La página principal presenta los planes, `catalogo.html` incluye ejemplos y las páginas `plan-*.html` contienen las colecciones. La carpeta `eventos_creados/` conserva invitaciones ya creadas para eventos concretos; no debe confundirse con las plantillas maestras. La plantilla premium enlazada desde el catálogo está en `plantillas_card/premium/`.
