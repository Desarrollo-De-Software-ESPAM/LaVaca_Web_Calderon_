<img src="public/favicon.svg" alt="Logo de LaVaca" width="96">

# LaVaca Web

Frontend de **LaVaca**, una aplicación para juntar dinero entre varias personas: se crea una vaca (colecta), se invita a los amigos, cada quien registra su aporte y quien la creó lo aprueba.

Consume la [API de LaVaca](https://github.com/Arquitectura-de-Software-ESPAM-MFL/Calderon_API_LaVaca_), desarrollada en Arquitectura de Software.

## Integrante

| Nombre | Trabajo realizado |
|---|---|
| Gina Sarahi Calderón Jara | Proyecto individual: sistema de diseño, módulos, integración con la API y documentación |

## Tecnologías

- **Framework:** React 19 con TypeScript
- **Herramienta de desarrollo:** Vite
- **Estilos:** Sass (SCSS), sin librerías de componentes

## Cómo ejecutarlo

El frontend necesita la API encendida en el puerto 4001.

1. En la carpeta del backend:

   ```bash
   npm install
   npm run start:dev
   ```

2. En la carpeta de este proyecto, en otra terminal:

   ```bash
   npm install
   npm run dev
   ```

3. Abrir <http://localhost:5173>.

Vite redirige `/api` a `http://localhost:4001` (ver `vite.config.ts`), por lo que no hace falta configurar CORS.

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Ejecuta la aplicación en desarrollo |
| `npm run build` | Revisa los tipos y genera la versión final en `dist/` |
| `npm run lint` | Revisa el código con Oxlint |

## Estructura

```text
docs/                     pruebas y evidencias
src/
├── core/                 rutas, sesión y conexión a la API
├── styles/               tokens, reset y utilidades
├── design-system/
│   ├── atoms/            Button, Input, Select, Textarea, Badge, Logo
│   ├── molecules/        FormField, ImagePicker, ProgressBar, SearchBar, StatusBadge
│   ├── organisms/        Navigation, Header, VacaCard, AporteCard
│   ├── templates/        AuthLayout, DashboardLayout, PageTemplate
│   └── pages/            catálogo de componentes (solo en desarrollo)
├── modules/              un módulo por tema de LaVaca
├── App.tsx
└── main.tsx
```

- **Atomic Design:** cada nivel usa solo piezas de los niveles inferiores, y los colores se leen de `styles/tokens.scss`.
- **Screaming Architecture:** cada módulo tiene sus pantallas (`pages`), su servicio (`services`) y, si los necesita, sus tipos (`types`) y componentes propios (`components`).

## Módulos y pantallas

| Módulo | Pantallas | Qué permite |
|---|---|---|
| `auth` | Inicio de sesión, registro, recuperar contraseña | Entrar, crear una cuenta y pedir una contraseña temporal |
| `vacas` | Mis vacas, detalle de la vaca | Crear vacas con foto, editarlas, compartirlas y cerrarlas; invitar participantes; ver el progreso y los aportes |
| `aportes` | Aportaciones | Registrar aportes, y aprobarlos o rechazarlos si la vaca es propia |
| `friends` | Mis amigos | Enviar solicitudes por correo o ID, aceptarlas y rechazarlas |
| `notifications` | Notificaciones | Ver los avisos y marcarlos como leídos |
| `reports` | Reportes | Ver las metas por mes y el mayor aportante |
| `perfil` | Mi perfil | Editar los datos personales y subir una foto |
| `administration` | Administración | Ver métricas y bloquear o desbloquear usuarios (solo administradores) |

## Pruebas

La aplicación se probó contra la API en tamaños de celular, tablet y computadora. Los casos, los resultados, lo pendiente y las capturas están en [docs/pruebas.md](docs/pruebas.md).

## Limitaciones conocidas

Dependen de la API actual:

- Los datos se guardan en memoria: al reiniciar el backend se borran y hay que registrarse otra vez.
- El inicio de sesión no entrega un token, así que la API no comprueba la identidad de quien hace cada petición.
- Todos los registros se crean con el rol `usuario`; todavía no hay una forma de crear un administrador.
- La contraseña temporal no llega por correo: aparece en la consola del backend.
