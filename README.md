# Descripción del Proyecto

Este proyecto consiste en un frontend desarrollado con **React**, **Vite** y **TailwindCSS**, enfocado en consumir una **REST API** creada en el backend. La aplicación maneja rutas con **React Router DOM** y permite la creación y gestión de formularios de manera eficiente utilizando las **Data API** de React Router.

## Tecnologías Implementadas

- **React 18** con Vite como bundler.
- **TailwindCSS** para estilos responsivos y eficientes.
- **React Router DOM** (v6.4+) para manejo de rutas, formularios y data API.
- **Valibot** para validación de datos de formularios.
- **Axios** para comunicación con la REST API.
- **useLoaderData y useActionData** para manejo de datos de loaders y acciones.
- **useNavigate y useFetcher** para navegación programática y manejo de estados de carga en formularios.
- **Netlify / Vercel** como plataformas de deployment del frontend.

### Funcionalidades Principales

- Creación y validación de formularios usando `Form` y `Action` de React Router.
- Obtención de datos mediante `useLoaderData` y manejo de respuestas de acciones con `useActionData`.
- Validación de datos de formularios con **Valibot**, incluyendo transformación de tipos (`pipe`, `string`, `number`, `transform`).
- Comunicación con la REST API usando Axios.
- Implementación del patrón **ROA** (REST-Oriented Architecture) para separar presentación y datos.
- Gestión de rutas y layouts reutilizables mediante `Outlet`.
- Manejo de errores HTTP comunes, como **405 Method Not Allowed**.
- Redireccionamiento y paso de datos entre componentes con `useNavigate` y `useLocation`.

### Estructura del Proyecto

- `/src` → Código fuente de la aplicación.
  - `/components` → Componentes reutilizables.
  - `/pages` → Páginas principales.
  - `/services` → Comunicación con API y validaciones.
  - `/types` → Tipos TypeScript y esquemas de Valibot.
  - `/router.tsx` → Configuración de rutas y actions.
- `/public` → Recursos públicos, imágenes y assets.

### Consideraciones

- Proyecto optimizado para **SPA**.
- Validación de formularios centralizada y robusta.
- Preparado para **deployment** en hosting especializado de frontend.

---

### Problemas Presentados y Soluciones - Frontend

### 1. Error con el método `coerce` de Valibot

**Problema:**
El proyecto originalmente usaba el método `coerce` para convertir tipos de datos (por ejemplo, string a number) en los schemas de validación. Al actualizar Valibot, este método ya no existía, generando errores en la compilación y en la validación de formularios.

**Solución:**
Se reemplazó el uso de `coerce` utilizando `pipe`, `string`, `transform` y `number` según la nueva documentación de Valibot. Esto permite transformar correctamente los datos de entrada:

```ts
import { pipe, string, transform, number } from "valibot";
// Ejemplo de schema para convertir string a number
const schema = pipe(
 string(),
 transform((val) => Number(val)),
 number()
);
```

### 2. Error 405 – Método no permitido en formularios

**Problema:**
Al enviar datos desde un `<Form>` de React Router, se recibía un error 405 indicando que el método HTTP no estaba permitido.

**Solución:**
Se verificó que el atributo `action` del `<Form>` apuntara correctamente a la ruta que procesaba los datos, asegurando que se utilizara el método HTTP correcto (`POST` o `PUT` según corresponda).

### 3. Problemas con los datos del formulario

**Problema:**
Se estaba obteniendo los datos del formulario usando `useState`, lo que dificultaba la integración con React Router Data API (`action`).

**Solución:**
Se adoptó el patrón recomendado de React Router: usar el `action` de la ruta para procesar los datos del formulario y luego obtenerlos en el componente con `useActionData()`. Esto simplificó la gestión de datos y la validación con Valibot.

```tsx
// Obtener datos en action
const data = await request.formData();

// Convertir a objeto
const formDataObject = Object.fromEntries(data);
```
