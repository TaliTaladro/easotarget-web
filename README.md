# Easo Target — sitio web estático

Réplica estática (HTML/CSS/JS, sin dependencias de build) del sitio [easotarget.com](https://easotarget.com), migrado desde WordPress.

## Vista previa

Publicado con GitHub Pages (URL temporal de repo, sin dominio propio todavía):

https://talitaladro.github.io/easotarget-web/

## Estructura

```
index.html, empresa.html, productos.html, contacto.html, ...   → páginas en la raíz (una por URL)
assets/img/                                                     → imágenes (originales + medios exportados de WordPress)
css/styles.css                                                  → estilos globales
js/main.js                                                      → interacción del menú
robots.txt, sitemap.xml                                         → SEO técnico
```

No hay build ni dependencias: cada página es HTML plano enlazado a `css/styles.css` y `js/main.js`.

## Desarrollo local

Abrir cualquier `.html` directamente en el navegador, o servir la carpeta con un servidor estático simple, por ejemplo:

```powershell
python -m http.server 8080
```

## Estado del proyecto

- [x] Migración de contenido y estructura de navegación desde WordPress.
- [x] SEO técnico: meta description y `rel="canonical"` en todas las páginas, `robots.txt`, `sitemap.xml`.
- [ ] Open Graph / Twitter Card y datos estructurados (JSON-LD).
- [ ] Redirecciones desde las URLs antiguas de WordPress hacia las nuevas rutas planas.
- [ ] Backend real para el formulario de contacto.
- [ ] Apuntar el dominio `easotarget.com` (DNS) — **pendiente, no realizar sin confirmación explícita**.

Contexto y decisiones detalladas de la migración en [CONTEXT.md](CONTEXT.md).
