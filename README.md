# Facilyti | Wireframes — Propuesta B (E-commerce)

Prototipo interactivo navegable de wireframes para el sitio web de **Facilyti | Servicios TI**, incluyendo las 4 nuevas páginas de tienda/e-commerce.

## Páginas incluidas

| Página | Descripción |
|--------|-------------|
| **Inicio** | Hero, stats, categorías, casos de éxito, partners, CTA |
| **Servicios** | Buscador, acordeones por categoría, cards + modal detalle |
| **Tienda** | Catálogo con filtros, categorías, grid de productos |
| **Producto** | Ficha completa: galería, specs, agregar al carrito |
| **Carrito** | Tabla de productos, resumen, proceder al pago |
| **Checkout** | Flujo 4 pasos: datos → envío → pago → confirmación |
| **Nosotros** | Historia, diferenciadores, misión, valores |
| **Contacto** | Formulario, info, mapa, FAQ |

## Setup local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
# → http://localhost:5173
```

## Deploy a Vercel

### Opción A: Desde GitHub (recomendado)

```bash
# 1. Crear repo en GitHub
gh repo create facilyti-wireframes --public --source=. --push

# O manualmente:
git init
git add .
git commit -m "Wireframes Facilyti — Propuesta B"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/facilyti-wireframes.git
git push -u origin main

# 2. Ir a https://vercel.com/new
# 3. Importar el repo "facilyti-wireframes"
# 4. Framework: Vite → Deploy
# 5. Listo! Vercel te da una URL tipo: facilyti-wireframes.vercel.app
```

### Opción B: Deploy directo con Vercel CLI

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# Seguir las instrucciones, seleccionar:
# - Link to existing project? → No
# - Project name: facilyti-wireframes
# - Framework: Vite
# - Build command: npm run build (default)
# - Output directory: dist (default)
```

## Compartir con Aurora / su jefe

Una vez desplegado, comparte la URL de Vercel. Pueden navegar entre todas las páginas usando:
- La **barra de navegación** superior
- Los **botones rápidos** en la barra gris debajo del navbar
- Los **links dentro de cada página** (CTAs, "Ver detalle", etc.)

## Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Lucide React (iconos)
