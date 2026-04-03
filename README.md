# DashForge

DashForge es un constructor de dashboards dinámicos desarrollado con Vue 3. Permite a los usuarios crear, personalizar y organizar widgets en un layout flexible con funcionalidades como drag & drop. Este proyecto demuestra arquitectura frontend avanzada, manejo de estado con Pinia y renderizado dinámico de componentes.

Además, el sistema puede funcionar tanto en modo local (sin autenticación) como con usuarios autenticados para persistir la información en base de datos.

# Características

Creación de dashboards personalizados
Sistema de widgets dinámicos
Drag & Drop para organizar componentes
Layout flexible y responsive
Manejo de estado con Pinia
Renderizado dinámico de componentes
Modo local sin necesidad de iniciar sesión
Persistencia de datos en base de datos con usuario autenticado

# Tecnologías

Vue 3
Pinia
Tailwind CSS
Axios

# Instalación

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1. Clonar el repositorio
   git clone https://github.com/Heectorr90/DashForge.git
   cd dashforge
2. Instalar dependencias
   npm install
3. Ejecutar el servidor de desarrollo
   npm run dev
4. Abrir en el navegador

Por defecto, la aplicación estará disponible en:

http://localhost:5173
Configuración (opcional)

Si tu proyecto consume una API:

Crea un archivo .env

Agrega la URL de tu backend:
VITE_API_URL=http://localhost:8000/api

Build para producción
npm run build

# Notas

Asegúrate de tener instalado Node.js (versión 16 o superior)
Puede integrarse con backend en Laravel para autenticación y persistencia
Soporta arquitectura tipo SaaS (multiusuario)
