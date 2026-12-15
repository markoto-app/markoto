---
title: Un editor Markdown alojado en la UE
description: markoto.app guarda los documentos en Francia, usa proveedores de IA con sede en la UE y solo cookies esenciales. Quién lo gestiona y cómo autoalojarlo.
keywords:
  - editor markdown rgpd
  - editor markdown alojado en la ue
  - editor markdown europa
  - alternativas europeas
  - soberanía digital
  - alternativa europea a google docs
  - editor colaborativo rgpd
# Menu label once reviewed (group + order come from the English page).
navLabel: "Alojado en la UE"
updated: '2026-12-15'
reviewed: true
---

# Un editor Markdown alojado en la UE

markoto es un editor Markdown colaborativo gestionado por una empresa suiza. En markoto.app, tus documentos, imágenes y copias de seguridad se guardan en la UE (Francia), y las funciones de IA usan proveedores con sede en la UE. Si buscas alternativas europeas por una cuestión de soberanía digital, esta página explica adónde van los datos y qué no afirmamos, para que puedas contrastarlo con tus propios requisitos. El texto vinculante es la [Política de privacidad](/legal/privacy) (en inglés); si esta página y la política difieren, se aplica la política.

## Quién lo gestiona

markoto.app lo gestiona **LatentSpace Labs GmbH**, con sede en Zúrich (Suiza). La Política de privacidad está redactada tanto para la Ley Federal de Protección de Datos suiza (FADP, por sus siglas en inglés) como para el RGPD de la UE. Suiza y la UE reconocen mutuamente que la otra parte ofrece una protección de datos adecuada, así que los datos pueden circular entre ambas sin garantías adicionales.

## Dónde se guardan tus datos

- **Documentos, comentarios, historial y datos de la cuenta**: PostgreSQL gestionado de OVHcloud, en Francia.
- **Imágenes y copias de seguridad diarias de la base de datos**: OVHcloud Object Storage, en Francia. Las copias están cifradas y se conservan unos 30 días.
- **Archivos de conocimiento** que subes a un espacio de trabajo: se convierten en texto en nuestros propios servidores y después se borra el archivo original. Solo se conservan el texto y su índice de búsqueda.

## Quién más recibe datos

Estos son los proveedores de servicios (subencargados) que markoto.app usa hoy, leídos de la misma lista que la [página de subencargados](/legal/sub-processors):

::sub-processors
::

En resumen: el almacenamiento y todos los proveedores de IA están en la UE. Los proveedores con sede en Estados Unidos se usan para tareas muy concretas:

- **Google y GitHub**, solo si eliges iniciar sesión con ellos. markoto lee tu nombre, tu dirección de correo verificada y el identificador de la cuenta, y nada más de esas cuentas.
- **Resend** entrega los pocos correos que envía markoto (por ejemplo, invitaciones y confirmaciones de eliminación de cuenta).
- **Stripe** se encarga de los planes de pago: guarda los registros de suscripciones y pagos, y en la compra en sí el vendedor es Link (una empresa de Stripe). markoto no ve los datos de tu tarjeta.
- **Google Ads** recibe el identificador de clic del anuncio descrito más abajo, en «Sin cookies de seguimiento», solo si la medición de conversiones publicitarias está activada.
- **Sentry** recibe los informes de errores. Se guardan en la región europea de Sentry (Fráncfort); la empresa estadounidense puede acceder a ellos para soporte y operaciones.

Estas transferencias se apoyan en el Marco de Privacidad de Datos (Data Privacy Framework) UE-EE. UU. y Suiza-EE. UU., con las cláusulas contractuales tipo como alternativa, tal como describe la Política de privacidad.

## Funciones de IA

El asistente de escritura, la entrada de voz, la búsqueda web, la lectura de páginas y la generación de imágenes pasan todas por la pasarela de IA propia de markoto hacia proveedores con sede en la UE: Mistral AI (Francia; centros de datos en países de la UE y la AELC) para texto, voz y búsqueda en la base de conocimiento, Staan (Francia) para la búsqueda web y la lectura de páginas web, y Black Forest Labs para las imágenes (región fijada en la UE).

- **No se envía nada a un proveedor de IA si no usas una función de IA.** La IA requiere una cuenta: los visitantes anónimos no pueden usarla.
- **Sin entrenamiento con tu contenido.** markoto no entrena modelos. Staan declara que no entrena con los datos de las peticiones; con Mistral AI y Black Forest Labs, markoto ha desactivado el entrenamiento.
- **Tu propio proveedor es tu decisión.** Si conectas tu propio proveedor de IA en Ajustes › Proveedor de IA, tus peticiones de IA van a ese proveedor según tu propio acuerdo con él. En ese caso no es subencargado de markoto, y dónde trata los datos depende del proveedor que elijas.
- **Los prompts y las llamadas a herramientas** se conservan 90 días para revisar abusos y después se borran.

::flow-strip{id="use-your-own-ai-provider" frames="06" caption="Ajustes › Proveedor de IA: el asistente de escritura conectado a un proveedor que has elegido tú."}
::

## Sin cookies de seguimiento

markoto.app solo usa el almacenamiento estrictamente necesario para prestar el servicio: la sesión iniciada, tu idioma y unas pocas claves para los documentos anónimos. Las visitas a las páginas públicas, como esta, se cuentan con una herramienta de estadísticas que gestionamos nosotros mismos, sin cookies y sin guardar nada en tu dispositivo; los documentos no se cuentan nunca. No hay grabación de sesiones, ni publicidad dentro del producto, ni seguimiento entre sitios, así que no hay aviso de cookies. Si el operador ha activado la medición de conversiones publicitarias para los anuncios de Google del propio markoto, una visita que llega desde uno de esos anuncios y después se registra o crea un primer documento queda registrada en nuestro servidor con el identificador de clic del anuncio y se transmite a Google Ads (sin nombre, dirección de correo ni dirección IP) durante 90 días como máximo; esto se basa en nuestro interés legítimo y no en el consentimiento, no se carga ningún script ni cookie de Google, no se guarda nada en tu dispositivo, y quedan excluidos los navegadores que envían Global Privacy Control o Do Not Track. Esta medición está desactivada salvo que el operador la active. La Política de privacidad enumera cada cookie y cada clave de almacenamiento y explica las estadísticas y la medición publicitaria.

Los buscadores no indexan los documentos: cada página de documento envía una instrucción `noindex`. Aun así, un enlace se puede reenviar, así que trata un enlace compartido como público.

## Para centros educativos, equipos y empresas

- **Adenda de tratamiento de datos.** Cuando creas un espacio de trabajo, markoto actúa como tu encargado del tratamiento para el contenido que tu equipo pone en él, conforme a la [Adenda de tratamiento de datos](/legal/dpa) (Data Processing Addendum). La aceptas al crear tu primer espacio de trabajo.
- **Exportación.** Cada usuario puede descargar desde su perfil un ZIP con todo lo que markoto guarda sobre él (documentos en Markdown, comentarios, ajustes, registros).
- **Eliminación.** Eliminar una cuenta surte efecto tras un periodo de gracia de 30 días que puedes cancelar. Después se borran los documentos, los espacios de trabajo en los que eres el único miembro y los registros de IA, y tus comentarios en documentos de otras personas se anonimizan.
- **Los nuevos subencargados** se anuncian a los propietarios de espacios de trabajo con al menos 30 días de antelación.

::flow-strip{id="data-export" frames="06" caption="La exportación de datos en la página de perfil: el archivo está listo para descargar."}
::

## Lo que markoto no afirma

- **Ninguna certificación.** No existe un «certificado RGPD» para un producto, y markoto no tiene ninguna certificación de seguridad propia (ni ISO 27001 ni SOC 2). El proveedor de almacenamiento publica sus propias certificaciones.
- **Sin cifrado de extremo a extremo.** Los servidores de markoto pueden leer tus documentos; tienen que hacerlo para maquetar las páginas, generar los PDF y ejecutar la IA. Los datos se cifran en tránsito y en reposo. Si el servidor no debe poder leer tu contenido, usa una herramienta con cifrado de extremo a extremo.
- **No es un dictamen jurídico.** Decidir si markoto cumple las obligaciones de tu organización os corresponde a ti o a tu delegado de protección de datos. La Política de privacidad, la Adenda de tratamiento de datos y la lista de subencargados están ahí para hacer posible esa comprobación.

## Control total: gestiónalo tú

Si tus datos no deben salir de tu propia infraestructura, [autoaloja markoto](/es/self-hosted-markdown-editor). Una instancia autoalojada ejecuta el mismo código que markoto.app con Docker Compose en tu propio servidor, con inicio de sesión a través de tu propio proveedor de identidad (OpenID Connect) e IA solo en los proveedores que configures, incluidos modelos locales. La vista previa y la exportación a PDF no cargan nada de terceros, así que una instancia funciona en una red aislada. En tu propia instancia, el operador y el responsable del tratamiento eres tú; los proveedores de markoto.app no intervienen.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Dónde se guardan mis documentos?
    a: En markoto.app, con OVHcloud en Francia, en una base de datos PostgreSQL gestionada. Las imágenes y las copias de seguridad diarias cifradas están en OVHcloud Object Storage, también en Francia.
  - q: ¿markoto cumple el RGPD?
    a: markoto.app se gestiona para cumplir el RGPD y la ley suiza de protección de datos (FADP), y la Política de privacidad explica cómo. No existe una certificación oficial del RGPD para productos, así que markoto no afirma tenerla. Contrasta la Política de privacidad, la Adenda de tratamiento de datos y la lista de subencargados con tus propios requisitos.
  - q: ¿Reciben mis documentos empresas estadounidenses?
    a: No. Los documentos se guardan en la UE y los proveedores de IA están en la UE. Los proveedores con sede en Estados Unidos se encargan del inicio de sesión con Google o GitHub (si lo eliges), de los pagos y los registros de suscripción de los planes de pago (Stripe, con Link como vendedor), del correo transaccional y de los informes de errores.
  - q: ¿markoto usa mis documentos para entrenar IA?
    a: No. markoto no entrena modelos, y ha desactivado el entrenamiento en los proveedores de IA que ofrecen esa opción.
  - q: ¿Hay una adenda de tratamiento de datos?
    a: Sí, para los propietarios de espacios de trabajo. markoto actúa como encargado del tratamiento del contenido de tu espacio de trabajo conforme a su Adenda de tratamiento de datos, que aceptas al crear un espacio de trabajo.
  - q: ¿markoto tiene cifrado de extremo a extremo?
    a: No. El servidor necesita leer los documentos para maquetar las páginas y generar los PDF. Los datos se cifran en tránsito y en reposo.
  - q: ¿Puedo alojar markoto yo mismo?
    a: Sí. markoto tiene el código fuente disponible (source-available) y se instala en tu propio servidor Linux con Docker Compose. Así ningún dato va a markoto.app.
---
::

::cta{title="Escribe en un editor alojado en la UE." secondary-label="Leer la Política de privacidad" secondary-to="/legal/privacy"}
Gratis en markoto.app, sin registro para empezar un documento.
::
