# Guia del Proyecto

## Instalación de Tailwindcss y Vite

Debemos ir a la pagina de instalación de Vite y Tailwindcss y seguir el paso a paso de la documentación de cada uno.
[Documentación de Vite](https://vitejs.dev/guide/)

## Agregar React Router Dom

Instalamos el modulo de react router dom con el comando "npm install react-router-dom"

Este vinculo unas nuevas API's o conocidas como data API's.

- Desde la version 6.4 de React Router agregaron un nuevo router que te permite utilizar lo que
  se conoce como data API's.
- Estas API's te permiten obtener datos de una API de forma muy eficiente.
- También permite manejar entrada de datos desde un formulario.

> implantamos outlet para reutilizar el layout de la aplicación

## Creación de Formularios en React

Usaremos Action en React Router para crear formularios.

- Se usan para procesar la entrada de datos en un formulario y enviarlos a una API.
- Para ello deberás importar un componente llamado `<Form>` de react-router-dom>, crear una función y en tu router decirle que
  función debe ejecutarse en el action de tu ruta.

```tsx
action={async ({ request }) => {
          return {};
        }}
<Form className="mt-10"
        method="post"
        >
</Form>
```

### Obtener los datos del formulario

Antes los obteníamos del useState, pero react router dom nos permite obtener los datos del formulario en el action.

```tsx
const data = await request.formData();
```

> para obtener los datos de un formData [...formData]
> otra opción es Object.fromEntries(formData)

En el momento que tenga un return en mis action están disponible en mis componentes por medio de un hook llamado useActionData().
Creamos un componente para mostrar el error

## Comunicarme con la REST API y crea un producto

Creamos el directorio services para crear la comunicación con la API.

no usaremos ZOD para validar los datos si no valibot, una librería para validación de datos.

> npm i valibot

## Uso de Valibot

Cunado es un proyecto grande lo recomendado es tener un directorio para types y los schemas de valibot, pero
como este proyecto es peque;o solo vamos a tener la de types.

- Creamos el Draft de Valibot y lo importamos en el services.
- También importamos safeParse para validar los datos.
- para debugger valibot usamos console.log , en issue buscamos path e input.
- Una vez pasamos la validación mandamos los datos por medio de axios a la API.
  - instalamos axios con "npm i axios" y lo importamos.
  - Recomendación crear una variable de entrono local con la url de la API.