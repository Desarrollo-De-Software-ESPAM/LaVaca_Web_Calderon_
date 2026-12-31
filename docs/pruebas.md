# Pruebas del frontend

Realizadas el 29 y 30 de diciembre de 2026 contra la API de LaVaca en ejecución local, con Chrome automatizado y datos de ejemplo.

## Diseño responsive

Se revisaron 12 vistas (inicio de sesión, registro, recuperar contraseña, mis vacas, detalle, aportaciones, amigos, notificaciones, reportes, perfil, administración y catálogo de componentes) y ninguna tuvo desborde horizontal.

| Dispositivo | Tamaños (px) | Resultado |
|---|---|---|
| Celular | 320×640, 375×812, 812×375 (horizontal) | Correcto |
| Tablet | 600×960, 768×1024, 1024×768 (horizontal) | Correcto |
| Computadora | 1280×800, 1920×1080 | Correcto |

## Celular real y otros navegadores

| Equipo | Navegador | Qué se comprobó | Resultado |
|---|---|---|---|
| Tecno Camon 20 | Chrome | Uso manual de la aplicación y subida de fotos | Correcto |
| Computadora | Edge 159 (automatizado, 375×812) | Registro, sesión, perfil, colectas, aportes y apertura de amigos, notificaciones y reportes | Correcto |

## Flujos con la API

| Módulo | Qué se comprobó | Resultado |
|---|---|---|
| `auth` | Registro, inicio y cierre de sesión, contraseña incorrecta, recuperar contraseña, recarga con F5 | Correcto |
| `vacas` | Crear, ver, editar, compartir, invitar y cerrar; subir, conservar y quitar la foto | Correcto |
| `aportes` | Registrar, aprobar y rechazar; un participante no puede aprobar | Correcto |
| `friends` | Buscar por correo, enviar, aceptar y rechazar; solicitud duplicada | Correcto |
| `notifications` | Recibir avisos y marcarlos como leídos | Correcto |
| `reports` | Metas por mes y mayor aportante | Correcto |
| `perfil` | Editar los datos; subir y quitar la foto; correo ya registrado | Correcto |
| `administration` | Métricas, bloquear y desbloquear | Correcto con el rol simulado (la API no crea administradores) |

## Formularios y errores

| Caso | Resultado |
|---|---|
| Contraseñas distintas, contraseña corta o nombre vacío | Muestra el mensaje correspondiente |
| Correo con formato inválido, monto negativo o fecha pasada | El formulario no se envía |
| Archivo que no es una imagen | Avisa que no se pudo leer |
| Backend apagado | Avisa que no hay conexión con la API |
| Backend reiniciado | Regresa al inicio de sesión |
| Vaca inexistente o ruta desconocida | Muestra un aviso o vuelve a «Mis vacas» |

## Pendiente

- Probar la administración con un administrador real.

## Evidencias

| Celular | Tablet | Computadora |
|---|---|---|
| [Inicio de sesión](evidencias/celular-inicio-sesion.png) | [Inicio de sesión](evidencias/tablet-inicio-sesion.png) | [Inicio de sesión](evidencias/computadora-inicio-sesion.png) |
| [Mis vacas](evidencias/celular-vacas.png) | [Mis vacas](evidencias/tablet-vacas.png) | [Mis vacas](evidencias/computadora-vacas.png) |
| [Aportaciones](evidencias/celular-aportes.png) | [Mis amigos](evidencias/tablet-amigos.png) | [Notificaciones](evidencias/computadora-notificaciones.png) |
| [Mi perfil](evidencias/celular-perfil.png) | [Detalle de la vaca](evidencias/tablet-detalle.png) | [Detalle de la vaca](evidencias/computadora-detalle.png) |
| | | [Reportes](evidencias/computadora-reportes.png) |
