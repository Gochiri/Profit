# Proyecto: Profit Landing

Este documento (`gemini.md`) sirve como el **Mapa de Infraestructura y Herramientas** oficial del proyecto, destinado a ser el punto de referencia y contexto central para todas las interacciones de desarrollo y asistencia técnica futuras.

---

## 🏗️ 1. Mapa de Infraestructura

El proyecto es una **Landing Page de Alto Rendimiento** construida como una Single Page Application (SPA).

### Tecnologías Core (Stack)
* **Librería UI:** React 19 (`react`, `react-dom`)
* **Bundler & Dev Server:** Vite 5
* **Estilos:** Tailwind CSS v3.4 (con PostCSS y Autoprefixer)
* **Animaciones:** GSAP (GreenSock Animation Platform) para interacciones dinámicas.
* **Iconografía:** `lucide-react` para iconos minimalistas y escalables.

### Estructura de Archivos
```plaintext
Profit/
├── src/
│   ├── main.jsx          # Punto de entrada de la aplicación y montaje de React.
│   ├── App.jsx           # Componente principal que contiene toda la lógica y vista de la landing.
│   └── index.css         # Importaciones de directivas Tailwind y estilos de base personalizados.
├── assets/
│   ├── pallette.md       # Guía de colores y sistema de diseño base.
│   └── copy.md           # Textos y 'copywriting' definido para la landing.
├── public/               # (Si aplica) Recursos estáticos servidos directamente (favicon, etc).
├── package.json          # Listado de dependencias, metadatos y scripts.
├── vite.config.js        # Configuración del servidor de desarrollo Vite y plugins (React).
├── tailwind.config.js    # Configuración de los temas, utilidades y rutas de purga para Tailwind CSS.
└── postcss.config.js     # Configuración para procesadores de herramientas CSS.
```

## 🛠️ 2. Guía de Herramientas y Scripts

### Comandos Principales
Para operar en el proyecto utilizamos `npm`:

* **Iniciar Servidor de Desarrollo:** 
  ```bash
  npm run dev
  ```
  *(Nota histórica: La instalación inicial de dependencias requirió `npm install --legacy-peer-deps` debido a un conflicto temporal de versiones entre React 19 y lucide-react).*
* **Construir el proyecto para Producción:**
  ```bash
  npm run build
  ```
  *(Genera los archivos optimizados listos para su despliegue dentro del directorio `dist/`)*.
* **Previsualizar la build localmente:**
  ```bash
  npm run preview
  ```

---

## 🧭 3. Reglas y Convenciones de Trabajo

Para asegurar la escalabilidad constructiva en futuras interacciones:

1. **Gestión Unificada del CSS:** Todo el estilado primario se gestiona a través de las clases de **Tailwind CSS**. Los estilos personalizados o animaciones que Tailwind no maneje o dificulten el código deben situarse ordenadamente en `src/index.css`.
2. **Animaciones Fluidas con GSAP:** En este proyecto empleamos GSAP. Cuando agreguemos nuevas interacciones (scroll, reveals, hover avanzado), lo haremos usando los Hooks correspondientes de React vinculados a GSAP (`useGSAP` o referencias con `useEffect` + `useRef`).
3. **Escalabilidad y Refactorización (Importante):** Actualmente gran parte de la aplicación reside en un único componente `App.jsx`. A medida que el proyecto crezca, **la principal prioridad arquitectónica será modularizar** fragmentando `App.jsx` en subcomponentes más pequeños (ej: `Hero`, `Features`, `Footer`, `ContactForm`) dentro de una carpeta `/src/components`.
4. **Respeto a Recursos Externos:** Usaremos y mantendremos actualizados `assets/copy.md` y `assets/pallette.md` como la *fuente de la verdad* central de diseño y contenido de la web o para nuevas ramas de desarrollo de marca.

## 🤖 4. Guía de Interacción para IA

Cuando leas este archivo para el contexto, ten presente:
* **El Servidor está activo:** Ya dispones de una instancia de Vite corriendo localmente de manera continua (`http://localhost:5173/`). No es necesario reiniciarlo a menos que se hayan instalado nuevos paquetes npm o haya habido modificaciones manuales en los archivos de configuración primarios (`vite.config.js` o `tailwind.config.js`).
* Antes de modificar animaciones, inspecciona cómo GSAP interactúa con el DOM usando las 'Refs' de React.
* Siempre verifica la compatibilidad de los paquetes recién añadidos con la actual versión de React (v19) usando `--legacy-peer-deps` si surge un error de `ERESOLVE`.

¡El proyecto está listo para ser expandido o afinado! 🚀
