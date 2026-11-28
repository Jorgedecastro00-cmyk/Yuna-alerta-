# YUNA Alerta 🌊

Sistema web de apoyo a la gestión de emergencias por inundaciones en la cuenca del río Yuna, República Dominicana.

**Proyecto académico — Lenguaje de Programación III (UASD)**  
**Autoría original:** Cristopher Helena

YUNA Alerta centraliza información de incidencias, centros de refugio, reportes oficiales, condiciones meteorológicas y simulacros de alerta.

## Funcionalidades

- **Incidencias:** consulta, creación, edición y eliminación de reportes ciudadanos.
- **Refugios:** consulta, creación, edición y eliminación de centros; filtros por provincia y disponibilidad.
- **Reportes oficiales:** publicación, edición y eliminación de boletines.
- **Clima:** consulta meteorológica por provincia mediante OpenWeatherMap.
- **Simulacro:** simulación de niveles de alerta y recomendaciones.
- **Edición mediante modales:** los registros precargados y los creados desde la interfaz pueden editarse sin recargar la página.

## Tecnologías

- Frontend: React 19 y Vite 8.
- Backend: Node.js y Express 5.
- Comunicación: API REST con JSON.
- Clima: OpenWeatherMap API.

## Requisitos

- Node.js **20.19+** o **22.12+** (recomendado para Vite 8).
- npm.
- Navegador moderno.
- Una API key de OpenWeatherMap para consultar datos meteorológicos reales. Sin ella, el módulo puede mostrar datos de demostración.

Comprueba las versiones:

```bash
node --version
npm --version
```

## Instalación

Clona el repositorio y entra en la carpeta del proyecto:

```bash
git clone <URL-DE-TU-REPOSITORIO>
cd yuna
```

### 1. Configurar variables de entorno del frontend

Copia `.env.example` como `.env` en la raíz del proyecto:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Edita `.env` y coloca tu clave:

```env
VITE_OPENWEATHER_API_KEY=tu_api_key_aqui
VITE_API_URL=http://localhost:3000
```

No subas `.env` a GitHub. El archivo está excluido mediante `.gitignore`.

> Nota de seguridad: las variables `VITE_*` se incorporan al código del navegador. Por tanto, la clave de OpenWeatherMap no es secreta si se usa de esta manera. Para producción conviene mover la consulta meteorológica al backend.

### 2. Instalar dependencias del backend

Abre una terminal en la raíz del proyecto:

```bash
cd Backend
npm install
```

### 3. Instalar dependencias del frontend

Abre otra terminal en la raíz del proyecto:

```bash
npm install
```

## Ejecutar en desarrollo

El frontend y el backend se ejecutan en terminales separadas.

**Terminal 1 — Backend** (desde `yuna/Backend`):

```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`.

**Terminal 2 — Frontend** (desde la raíz `yuna/`):

```bash
npm run dev
```

Abre la URL que indique Vite, normalmente `http://localhost:5173`.

Para detener cualquiera de los servidores, pulsa `Ctrl + C` en su terminal.

## API REST

La API utiliza el prefijo `/api`.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/incidencias` | Listar incidencias |
| POST | `/api/incidencias` | Crear incidencia |
| PATCH | `/api/incidencias/:id` | Actualizar incidencia |
| DELETE | `/api/incidencias/:id` | Eliminar incidencia |
| GET | `/api/refugios` | Listar refugios |
| POST | `/api/refugios` | Crear refugio |
| PATCH | `/api/refugios/:id` | Actualizar refugio |
| DELETE | `/api/refugios/:id` | Eliminar refugio |
| GET | `/api/reportes` | Listar reportes oficiales |
| POST | `/api/reportes` | Crear reporte |
| PATCH | `/api/reportes/:id` | Actualizar reporte |
| DELETE | `/api/reportes/:id` | Eliminar reporte |

Los endpoints PATCH permiten editar registros precargados y nuevos. El backend valida los campos y devuelve errores HTTP apropiados cuando el registro no existe o los datos no son válidos.

## Compilar el frontend

Desde la raíz del proyecto:

```bash
npm run build
```

Los archivos listos para publicar se generan en `dist/`.

Para revisar el código con ESLint:

```bash
npm run lint
```

## Estructura del proyecto

```text
yuna/
├── Backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── public/
├── src/
│   ├── components/
│   │   ├── EditarRegistroModal.jsx
│   │   ├── IncidenciaCard.jsx
│   │   ├── RefugiosSection.jsx
│   │   └── ReportesSection.jsx
│   ├── data/
│   ├── hooks/
│   ├── App.jsx
│   ├── config.js
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Limitaciones conocidas

- **Almacenamiento en memoria:** los datos se mantienen en arreglos JavaScript dentro del backend. Al reiniciar el servidor, las modificaciones y registros nuevos se pierden y se recuperan los datos iniciales. Para persistencia real se debe integrar una base de datos, por ejemplo PostgreSQL o SQLite.
- **Autenticación y autorización:** esta versión no implementa inicio de sesión ni roles. No debe exponerse como servicio de producción sin incorporar controles de acceso y seguridad.
- **Alertas y simulacro:** el simulacro es una funcionalidad de demostración; no equivale a un sistema oficial conectado a sensores hidrológicos.
- **Clima:** requiere una clave válida de OpenWeatherMap para obtener datos reales.

## Contribuciones y mejoras

Antes de proponer cambios, conserva la separación entre frontend y backend y verifica que las operaciones existentes de creación, consulta, edición y eliminación sigan funcionando.

## Licencia

No se ha definido una licencia de distribución para este proyecto. Consulta con la autoría original antes de reutilizarlo, modificarlo o redistribuirlo fuera de los fines autorizados.
