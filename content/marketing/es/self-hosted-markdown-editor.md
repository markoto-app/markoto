---
title: Editor Markdown colaborativo autoalojado
description: Instala markoto en tu servidor Linux con Docker Compose y un script. Requisitos, inicio de sesión OIDC, tus modelos de IA y copias de seguridad.
keywords:
  - editor markdown autoalojado
  - self-hosted markdown editor
  - markdown colaborativo self hosted
  - alternativa a hackmd autoalojada
  - editor markdown docker
  - soberanía digital
updated: '2026-12-14'
reviewed: true
---

# Un editor Markdown autoalojado

markoto funciona en tu propio servidor Linux con Docker Compose. Una instancia autoalojada ejecuta el mismo código y las mismas imágenes que markoto.app: coedición en directo, vista previa paginada y exportación a PDF, comentarios e historial, espacios de trabajo, base de conocimiento, servidor MCP y asistente de IA con los proveedores que elijas. Se instala con un solo script.

```sh
git clone https://github.com/markoto-app/markoto.git markoto
cd markoto
./install.sh
```

El instalador pide un dominio (HTTPS con Let's Encrypt) o un puerto para HTTP sin cifrar, las direcciones de correo de los administradores de la instancia y, opcionalmente, las claves de inicio de sesión y de IA. Genera todos los secretos, escribe la configuración, arranca los servicios y espera a que la aplicación responda correctamente. Volver a ejecutarlo es seguro: conserva tus secretos.

## Qué necesitas

- Un servidor Linux con Docker Engine y el **plugin Compose 5.0 o posterior**. Las versiones anteriores de Compose rechazan los archivos compose.
- **Unos 6 GB de RAM** para una instancia pequeña, y 15 GB de disco para las imágenes más tus datos.
- Para HTTPS: un dominio que apunte al servidor y los puertos 80 y 443 abiertos. Sin dominio, markoto funciona por HTTP sin cifrar en el puerto que elijas, para una red local o detrás de tu propio proxy inverso.

## Qué se ejecuta

markoto pesa más que un editor de un solo contenedor. El conjunto tiene un contenedor por tarea:

- **app**: la aplicación web y la API
- **sync**: la colaboración en tiempo real por WebSocket
- **renderer**: un Chromium sin interfaz que genera los PDF
- **markitdown**: convierte los archivos Word, PDF, PowerPoint, Excel, HTML y EPUB importados
- **postgres** y **valkey**: datos, historial de los documentos, límites de peticiones y bloqueos
- **seaweedfs**: almacenamiento compatible con S3 para imágenes y copias de seguridad
- **litellm**: la pasarela hacia tus proveedores de IA
- **traefik**, con un proxy de solo lectura para el socket de Docker: el único puerto publicado
- **backup**: un volcado diario y cifrado de la base de datos, más dos contenedores de configuración que se ejecutan una sola vez

Todos los contenedores funcionan sin capacidades de Linux, la mayoría como usuarios sin privilegios de root y con un sistema de archivos de solo lectura. La vista previa y la exportación a PDF no necesitan acceso a internet: los scripts, los estilos y las fuentes los sirve la propia instancia, así que funciona en una red aislada.

## Inicio de sesión

Los usuarios inician sesión a través de **tu propio proveedor OpenID Connect**, como Authentik, Keycloak, Authelia, Pocket ID, Zitadel o Dex, a través de GitHub y Google, o de ambas formas a la vez. Sin ninguno de ellos, la instancia funciona solo en modo anónimo: la gente puede crear, compartir y exportar documentos, pero nadie es propietario de documentos ni usa espacios de trabajo o IA.

## La IA, a tu manera

Toda la IA es opcional. Cada usuario puede conectar su propio proveedor compatible con OpenAI para el chat, las imágenes y la entrada de voz. Como operador puedes fijar valores predeterminados para la instancia, incluido un modelo local mediante Ollama. No se envía nada a un proveedor de IA si nadie usa una función de IA. La base de conocimiento necesita un proveedor de embeddings (Mistral de forma predeterminada, o cualquier otro, también uno local).

::tour-clip{scene="yours"}
::

## Copias de seguridad y actualizaciones

El contenedor de copias vuelca la base de datos una vez al día, la cifra y conserva las 14 copias más recientes. Por defecto se quedan en el almacenamiento de la propia instancia, en el mismo disco que los datos, así que cópialas a otro sitio o dirígelas a otro bucket S3. `./install.sh upgrade` descarga la nueva versión y reinicia los servicios; las migraciones de la base de datos se ejecutan al arrancar y solo van hacia delante, así que haz antes una copia de seguridad.

## La licencia

markoto tiene el **código fuente disponible** (*source-available*) bajo la Functional Source License (FSL-1.1-ALv2). Puedes usarlo, modificarlo y redistribuirlo con cualquier fin salvo un producto o servicio comercial competidor. La licencia menciona como usos permitidos el uso interno en tu organización, la enseñanza no comercial y la investigación no comercial. Cada versión pasa a tener licencia Apache-2.0 dos años después de su publicación. La FSL no es una licencia de código abierto aprobada por la OSI.

## Lo que no te ofrece

- **No es una instalación ligera.** Si quieres un pequeño servidor de notas en una máquina modesta, quizá te encaje mejor un editor más ligero como HedgeDoc. Mira [markoto frente a HedgeDoc](/es/compare/hedgedoc).
- **Una sola máquina.** La única configuración admitida es Docker Compose en un único host. No hay chart de Kubernetes.
- **El operador eres tú.** Las copias de seguridad, las actualizaciones y las páginas legales de tu instancia son cosa tuya.

## Preguntas

::faq{json-ld}
---
items:
  - q: ¿Autoalojarlo es gratis?
    a: Sí, para cualquier uso que no sea un servicio comercial competidor. En una instancia autoalojada no hay planes ni pagos; los límites los pones tú.
  - q: ¿Es markoto de código abierto?
    a: "No. Tiene el código fuente disponible (source-available) bajo la Functional Source License: recibes el código fuente y cada versión pasa a ser Apache-2.0 al cabo de dos años, pero la FSL no es una licencia de código abierto aprobada por la OSI."
  - q: ¿Cuánta RAM necesita?
    a: Unos 6 GB para una instancia pequeña, más 15 GB de disco para las imágenes y tus datos.
  - q: ¿Qué versión de Docker Compose hace falta?
    a: El plugin Compose 5.0 o posterior. Las versiones anteriores rechazan los archivos compose.
  - q: ¿Puedo usar el inicio de sesión único de mi empresa?
    a: Sí, mediante OpenID Connect, por ejemplo con Keycloak, Authentik, Authelia o Zitadel. También se admite el inicio de sesión con GitHub y Google.
  - q: ¿Puede funcionar sin acceso a internet?
    a: La escritura, la colaboración, la vista previa y la exportación a PDF funcionan en una red aislada. Solo el inicio de sesión con GitHub o Google, los proveedores de IA externos y el correo necesitan acceso al exterior.
---
::

::cta{title="Instala markoto en tu servidor." label="Leer la guía de instalación" to="/docs/self-hosting" secondary-label="Ver precios" secondary-to="/es/pricing"}
La guía cubre los requisitos, la configuración, las copias de seguridad, las actualizaciones y la resolución de problemas.
::
