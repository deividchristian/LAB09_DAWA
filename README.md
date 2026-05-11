# Laboratorio 09: Introducción a Next.js 🚀

[cite_start]Este proyecto ha sido desarrollado como parte del curso **Desarrollo de Aplicaciones Web Avanzado**[cite: 4], centrándose en la implementación y comparación de las estrategias de renderizado **Server-Side Rendering (SSR)** y **Client-Side Rendering (CSR)** utilizando el framework Next.js.

## 👤 Información del Estudiante
* [cite_start]**Nombre:** Ricardo Coello Palomino [cite: 3]
* [cite_start]**Institución:** Tecsup [cite: 1]
* [cite_start]**Curso:** Desarrollo de Aplicaciones Web Avanzado [cite: 4]
* [cite_start]**Sección:** C24 - Sección C-D [cite: 5]

## 🛠️ Tecnologías Utilizadas
* [cite_start]**Framework:** Next.js 15+ (App Router) [cite: 32, 36]
* [cite_start]**Lenguaje:** TypeScript [cite: 33]
* [cite_start]**Estilos:** Tailwind CSS [cite: 35]
* [cite_start]**Peticiones HTTP:** Axios [cite: 44, 45]
* [cite_start]**Compilador:** Turbopack [cite: 37]

## 📋 Contenido del Proyecto

### 1. PokeApp (Conceptos Fundamentales)
[cite_start]Comparación técnica entre CSR y SSR mediante la visualización de Pokémon obtenidos de PokeAPI[cite: 46, 47].
* [cite_start]`/pokemon-ssr`: Renderizado en el servidor para carga inmediata[cite: 51, 52].
* [cite_start]`/pokemon-csr`: Renderizado en el cliente con estados de carga interactivos[cite: 49, 50].

### 2. Dashboard de Clima (Caso Práctico)
[cite_start]Dashboard meteorológico que utiliza la API de Open-Meteo para mostrar datos climatológicos de departamentos del Perú[cite: 65, 66].
* [cite_start]**Lima (SSR):** Datos críticos servidos directamente para optimización SEO[cite: 70, 71].
* [cite_start]**Regiones (CSR):** Widget interactivo que permite cambiar de ciudad sin recargar la página[cite: 68, 69].

### 3. Galería de Películas (Actividad Integradora)
[cite_start]Aplicación híbrida avanzada conectada a la API de OMDb[cite: 83, 84].
* **Tendencias (SSR):** Lista de películas cargadas desde el servidor para rendimiento inicial.
* **Buscador (CSR):** Sistema de búsqueda en tiempo real con ventana modal de detalles completos.

## 🚀 Instalación y Ejecución

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/deividchristian/LAB09_DAWA.git](https://github.com/deividchristian/LAB09_DAWA.git)

2. Instalar dependencias:
    ```bash
    npm install

3. Configurar variables de entorno:
    Crear un archivo .env.local y añadir tu API Key de OMDb:

4. Fragmento de código
    NEXT_PUBLIC_OMDB_API_KEY=tu_apikey_aqui

    Iniciar el servidor de desarrollo:
    ```bash
    npm run dev