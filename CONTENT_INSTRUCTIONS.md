# 📝 Instrucciones para Agregar Contenido - KAWSAYU

## 🖼️ Cómo Agregar tu Logo

### 1. Preparar el Logo
- Formato recomendado: **SVG** (escalable) o **PNG** (alta resolución)
- Tamaño: 40x40px mínimo, preferiblemente vectorial
- Fondo transparente

### 2. Ubicación del Archivo
```bash
# Coloca tu logo en:
kawsayu-landing/public/images/kawsayu-logo.svg
# o
kawsayu-landing/public/images/kawsayu-logo.png
```

### 3. Actualizar el Código
En `src/components/Navigation.jsx`, línea ~45, reemplaza:
```jsx
{/* PLACEHOLDER: Replace with your logo */}
<div className="w-10 h-10 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-lg flex items-center justify-center">
  <span className="text-white font-bold text-lg">K</span>
</div>
```

Por:
```jsx
<img 
  src="/images/kawsayu-logo.svg" 
  alt="KAWSAYU Logo" 
  className="w-10 h-10"
/>
```

## 🏗️ Cómo Agregar la Imagen de Arquitectura

### 1. Preparar la Imagen
- Formato: **JPG** o **PNG**
- Resolución: 1200x1200px mínimo
- Optimizada para web (< 500KB)

### 2. Ubicación del Archivo
```bash
# Coloca tu imagen en:
kawsayu-landing/public/images/kawsayu-architecture.jpg
```

### 3. Actualizar el Código
En `src/components/Solution.jsx`, línea ~85, descomenta y modifica:
```jsx
{/* Uncomment and modify when you add your image */}
<img
  src="/images/kawsayu-architecture.jpg"
  alt="KAWSAYU orbital module architecture diagram"
  className="w-full h-full object-cover"
/>
```

Y elimina el div placeholder que está arriba.

## 📹 Cómo Agregar Videos de YouTube

### 1. Subir Videos a YouTube
- Sube tus simulaciones de Blender a YouTube
- Asegúrate de que sean públicos o no listados

### 2. Obtener IDs de Video
De la URL `https://youtube.com/watch?v=ABC123XYZ`, el ID es `ABC123XYZ`

### 3. Actualizar el Código
En `src/components/Simulations3D.jsx`, línea ~65, reemplaza:
```jsx
const videoIds = {
  main: "YOUR_MAIN_VIDEO_ID", // Reemplaza con tu ID real
  process: "YOUR_PROCESS_VIDEO_ID", // Reemplaza con tu ID real  
  integration: "YOUR_INTEGRATION_VIDEO_ID" // Reemplaza con tu ID real
};
```

### 4. Activar los Embeds
En el mismo archivo, descomenta las líneas ~85-95:
```jsx
<iframe
  src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
  title={title}
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
  className="w-full h-full"
/>
```

Y elimina el div placeholder.

## 🔗 Enlaces y Redes Sociales

### Footer Links
En `src/components/Footer.jsx`, actualiza:

```jsx
// Línea ~10 - GitHub Repository
{ name: "GitHub Repository", href: "https://github.com/tu-usuario/kawsayu", icon: Github }

// Línea ~15 - LinkedIn
{ name: "/company/kawsayu", href: "https://linkedin.com/company/kawsayu", icon: Linkedin },

// Línea ~16 - Twitter
{ name: "@kawsayu_space", href: "https://twitter.com/kawsayu_space", icon: Twitter }
```

### Botones de Descarga
En `src/components/Simulations3D.jsx`, actualiza los botones:

```jsx
// Línea ~180 - Download 3D Models
<motion.button
  onClick={() => window.open('https://tu-enlace-de-descarga.com', '_blank')}
  className="w-full btn-primary flex items-center justify-center gap-3"
>

// Línea ~190 - GitHub Repository  
<motion.button
  onClick={() => window.open('https://github.com/tu-usuario/kawsayu-3d-models', '_blank')}
  className="w-full btn-secondary flex items-center justify-center gap-3"
>
```

## 📧 Información de Contacto

Ya está configurada con:
- **Email**: kevin.pinto.a@uni.pe
- **WhatsApp**: +51 925120944

## 🌐 Configurar Dominio

### 1. Comprar Dominio
- Recomendado: `kawsayu.space` o `kawsayu.com`

### 2. Configurar DNS
```
Type: A     Name: @     Value: 76.76.19.61
Type: CNAME Name: www   Value: cname.vercel-dns.com
```

### 3. Actualizar URLs
En todos los archivos, busca y reemplaza:
- `https://kawsayu.space/` por tu dominio real

## 🔧 Testing Checklist

Después de agregar contenido:

- [ ] ✅ Logo se ve correctamente en navegación
- [ ] ✅ Imagen de arquitectura carga en sección Solution
- [ ] ✅ Videos de YouTube se reproducen correctamente
- [ ] ✅ Enlaces de redes sociales funcionan
- [ ] ✅ Botones de descarga redirigen correctamente
- [ ] ✅ Formulario de contacto envía emails
- [ ] ✅ Navegación por secciones funciona
- [ ] ✅ Cambio de idioma funciona en todas las secciones

## 🚀 Compilar y Desplegar

```bash
# 1. Verificar que compila
npm run build

# 2. Probar localmente
npm run preview

# 3. Desplegar
vercel --prod
```

## 📞 Soporte

Si tienes problemas:
- **Email**: kevin.pinto.a@uni.pe
- **WhatsApp**: +51 925120944

---

**¡Tu contenido está listo para brillar en el espacio! 🌟**