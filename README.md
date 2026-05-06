# 🎸 VÓRTEX — Plataforma Virtual de Banda

Proyecto de práctica: sitio web para una banda de rock ficticia. Ideal para aprender HTML, CSS y JavaScript vanilla, y para subir a GitHub Pages.

## 🗂️ Estructura del proyecto

```
banda-website/
├── index.html          # Página principal
├── css/
│   └── style.css       # Todos los estilos
├── js/
│   └── main.js         # Lógica e interactividad
└── README.md           # Este archivo
```

## 🌟 Secciones incluidas

- **Hero** — presentación de la banda con botones de acción
- **Música** — discografía con mini reproductor simulado
- **Shows** — próximas fechas de conciertos
- **La Banda** — tarjetas de cada integrante
- **Contacto** — formulario de contacto funcional

## 🚀 Cómo correrlo localmente

### Opción 1: Abrir directo
Doble clic en `index.html` (funciona sin servidor).

### Opción 2: Live Server en VS Code (recomendado)
1. Instala la extensión **Live Server** de Ritwick Dey
2. Clic derecho en `index.html` → **Open with Live Server**

## 📤 Subir a GitHub

```bash
# 1. Inicializar repositorio
git init

# 2. Agregar archivos
git add .

# 3. Primer commit
git commit -m "🎸 Primer commit - Sitio web de la banda Vórtex"

# 4. Conectar con GitHub (reemplaza con tu repo)
git remote add origin https://github.com/TU_USUARIO/banda-website.git

# 5. Subir
git push -u origin main
```

## 🌐 Publicar con GitHub Pages

1. Ir al repositorio en GitHub
2. **Settings** → **Pages**
3. En "Source" elegir la rama `main` y carpeta `/ (root)`
4. ¡Listo! Tu sitio estará en `https://TU_USUARIO.github.io/banda-website`

## 🛠️ Tecnologías usadas

- HTML5 semántico
- CSS3 (variables, grid, flexbox, animaciones)
- JavaScript vanilla (DOM, IntersectionObserver, eventos)
- Google Fonts

## 📝 Cosas para practicar / extender

- [ ] Añadir una página de galería de fotos (`pages/galeria.html`)
- [ ] Conectar el formulario a un servicio real (Formspree, EmailJS)
- [ ] Agregar modo claro / oscuro
- [ ] Integrar Spotify embed real
- [ ] Hacer las animaciones de entrada con CSS puro

---

Hecho con 🎸 para practicar desarrollo web.
