# LUMI — Aprende, descubre y cuida

App de bolsillo para estudiantes y profesionales de la salud. Funciona **sin internet**, guarda tus datos **solo en tu dispositivo** y **no usa inteligencia artificial**.

Disponible como **APK para Android** y como **PWA instalable**: se abre en el navegador, se agrega a la pantalla de inicio y funciona sin conexión (service worker + caché offline).

## APK para Android

Descarga la última versión desde **[Releases](https://github.com/KevSam19/lumi/releases/latest)** (`LUMI-v1.2.0.apk`, ~480 KB, Android 7.0 o superior).

**Novedades de la v1.2.0:** ilustraciones SVG originales de referencia en medicamentos, procedimientos y material médico; fotos propias también en procedimientos incluidos; 5 calculadoras nuevas (Glasgow, NEWS2, superficie quemada, fecha probable de parto y dosis pediátrica con tope) y herramientas rápidas en Biblioteca; privacidad reforzada (la exportación ya no incluye pacientes, bloqueo automático del PIN y pausa tras 5 intentos fallidos); modo nocturno ámbar para guardias y pulido visual.

1. Descarga el APK en el teléfono.
2. Ábrelo y permite la instalación desde esa app si Android lo pide ("Instalar apps desconocidas").
3. Instala y abre **LUMI**. Funciona sin internet desde el primer arranque.

La APK es un contenedor nativo ligero: un `WebView` que sirve los archivos incluidos en el propio APK desde `127.0.0.1` (necesario para módulos ES, IndexedDB, Web Crypto y cifrado con PIN). Incluye selector de archivos/galería, captura con cámara para fotos de material, guardado de exportaciones en `Descargas/LUMI`, compartir con otras apps y navegación con el botón atrás. No pide permisos de cámara, ubicación ni almacenamiento.

### Compilar la APK (sin Gradle)

Requisitos en Linux/macOS: JDK 17, Android SDK con `platforms;android-34` y `build-tools;34.0.0`, `aapt` (incluido en build-tools; en ARM sirve el paquete `aapt` de Ubuntu) y Python 3 con Pillow.

```bash
export JAVA_HOME=/ruta/al/jdk-17
export ANDROID_HOME=/ruta/al/android-sdk
bash android/build.sh            # genera dist/LUMI-v1.2.0.apk firmado
```

Variables opcionales: `VERSION_NAME`, `VERSION_CODE`, `LUMI_KEYSTORE` (por defecto `~/.lumi-signing/release.keystore`), `LUMI_KS_PASS`, `LUMI_KEY_ALIAS`. Si el keystore no existe, el script lo crea. El certificado de la v1.0.0 tiene huella SHA-256 `4446431f4445c8101d38667c63405ae073e22f45c0ec16f08df6cc2d0eb85bc6`; conserva el keystore para que las actualizaciones se instalen encima sin desinstalar.

Código nativo en `android/`:

```
android/AndroidManifest.xml
android/res/values/          Colores y tema
android/src/com/kevsam19/lumi/MainActivity.java    WebView, selector de archivos, cámara, atrás, estados
android/src/com/kevsam19/lumi/AssetServer.java     Servidor local 127.0.0.1 para assets/www
android/src/com/kevsam19/lumi/NativeBridge.java    Guardar exportaciones y compartir
android/build.sh             Compilación: aapt + javac + d8 + alineado + apksigner
```

## Mascota

Lumi es un ajolote que te acompaña en cada sección: flota, nada, señala, explica, lee, piensa, celebra y se duerme si no la tocas. Tócala para recibir un consejo. Tiene 14 estados de ánimo animados y un tutorial de 12 pasos que se puede **pausar, reiniciar, saltar, continuar y repetir**.

## Módulos

| Módulo | Qué incluye |
| --- | --- |
| Inicio | Saludo por hora y nombre, búsqueda global, accesos rápidos, favoritos, últimas consultas, Lumi en el hero |
| Biblioteca | Todo el contenido organizado + búsqueda con resaltado |
| Medicamentos | 18 fichas: grupo, mecanismo, indicaciones, cuidados, alertas, notas personales, favoritos y compartir |
| Procedimientos | 10 guías paso a paso + editor para crear tus propios procedimientos con fotos |
| Material médico | Galería con fotos locales, editor propio, cámara/galería, compartir |
| Biblioteca NOM | 11 normas resumidas con aviso de vigencia y enlace genérico al DOF |
| Academia | 7 materias, 18 tarjetas de estudio, 3 cuestionarios con explicación, 3 casos clínicos ficticios |
| Calculadoras | 15 calculadoras con fórmula, resultado en vivo y procedimiento paso a paso |
| Referencias | Signos vitales, laboratorio, abreviaturas, terminología, escalas, heridas y guías |
| Pacientes personales | Registro individual (alias, turno, signos vitales, notas) con búsqueda, filtros, CRUD y **cifrado con PIN** |
| Favoritos | Fichas guardadas con estrella, filtrables por tipo |
| Mi espacio | Perfil, tema claro/oscuro/automático, PIN, exportar/importar copia, borrar datos, repetir tutorial |

## Privacidad y seguridad

- Sin cuentas, sin servidores, sin telemetría, sin IA.
- IndexedDB para datos personalizados y `localStorage` para ajustes.
- Los registros de Pacientes personales se cifran con **AES-GCM 256** y clave derivada del PIN con **PBKDF2-SHA256 (150 000 iteraciones)**. Si olvidas el PIN, los registros cifrados no se pueden recuperar.
- LUMI es una herramienta educativa: **no sustituye** el juicio clínico, los protocolos institucionales ni las fuentes oficiales.

## Ejecutar en local

```bash
npm start            # python3 -m http.server 4173
# abre http://localhost:4173
```

Cualquier servidor estático sirve (no hay build ni dependencias).

## Publicar en GitHub Pages

El proyecto usa rutas relativas, así que funciona igual en la raíz de un dominio o en un subdirectorio (`usuario.github.io/repo/`).

```bash
git init && git add -A && git commit -m "LUMI v1.0.0"
gh repo create lumi --public --source=. --push
gh api -X POST repos/:owner/lumi/pages -f "source[branch]=main" -f "source[path]=/"
```

O desde la web: **Settings → Pages → Deploy from a branch → main / (root)**.

## Estructura

```
index.html            Shell de la app
manifest.webmanifest  Manifest PWA
sw.js                 Service worker (caché offline)
css/app.css           Estilos (tema claro/oscuro, animaciones de Lumi)
js/app.js             Router hash, appbar, tabbar, companion, PWA
js/lumi.js            Lumi: SVG, estados, Companion, consejos
js/lumi-bus.js        Puente entre módulos y Lumi
js/tutorial.js        Tutorial interactivo de 12 pasos
js/ui.js · nav.js · store.js · db.js · secure.js · favs.js · search.js · icons.js
js/data/*.js          Contenido clínico y académico
js/modules/*.js       Pantallas de cada módulo
assets/               Iconos e iconos PNG + fuentes Fredoka y Poppins offline
```

## Añadir contenido

- **Medicamento / NOM / referencia**: añade un objeto al arreglo en `js/data/…`; la búsqueda y las páginas se actualizan solas.
- **Calculadora**: añade un objeto a `CALCULADORAS` con `campos`, `formula`, `compute(valores)` y `nota`.
- **Academia**: añade materia, tarjeta, pregunta o caso en `js/data/academia.js`.
- **Tutorial**: edita el arreglo `STEPS` en `js/tutorial.js`.
- Tras añadir o quitar archivos, actualiza la lista `ASSETS` y la versión `CACHE` de `sw.js` para que los usuarios reciban la actualización.

## Aviso

Contenido informativo y educativo. Verifica siempre dosis, indicaciones, contraindicaciones y vigencia de las NOM en las fuentes oficiales. Los casos clínicos y cuestionarios son ficticios. Las taxonomías NANDA-I, NIC y NOC son propiedad de sus respectivos titulares y no se reproducen en la app.

Hecho con cariño para turnos largos.
