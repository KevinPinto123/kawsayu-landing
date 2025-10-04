# 🚀 Guía de Despliegue - KAWSAYU Landing Page

## ✅ Compilación Local

```bash
# 1. Instalar dependencias
npm install

# 2. Compilar para producción
npm run build

# 3. Previsualizar build local
npm run preview
```

## 🌐 Despliegue en Vercel (Recomendado)

### Opción 1: Desde GitHub
1. Sube el código a GitHub
2. Conecta tu repositorio en [vercel.com](https://vercel.com)
3. Vercel detectará automáticamente Vite y desplegará

### Opción 2: Vercel CLI
```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Para dominio custom
vercel --prod --domain kawsayu.space
```

## 🔧 Configuración de Dominio Custom

1. En Vercel Dashboard → Project Settings → Domains
2. Agregar `kawsayu.space` y `www.kawsayu.space`
3. Configurar DNS:
   ```
   Type: A     Name: @     Value: 76.76.19.61
   Type: CNAME Name: www   Value: cname.vercel-dns.com
   ```

## 📊 Variables de Entorno (Opcional)

Crear archivo `.env.local`:
```env
VITE_FORMSPREE_ID=tu_formspree_id
VITE_GA_TRACKING_ID=tu_google_analytics_id
VITE_HOTJAR_ID=tu_hotjar_id
```

## 🔍 SEO y Analytics

### Google Analytics 4
1. Crear propiedad en [analytics.google.com](https://analytics.google.com)
2. Agregar tracking ID a `.env.local`
3. Verificar en Google Search Console

### Meta Tags Incluidos
- ✅ Open Graph (Facebook/LinkedIn)
- ✅ Twitter Cards
- ✅ Schema.org markup
- ✅ Canonical URLs
- ✅ Sitemap.xml
- ✅ Robots.txt

## 📱 Performance Checklist

- ✅ Lazy loading de imágenes
- ✅ CSS crítico inline
- ✅ JavaScript diferido
- ✅ Compresión Gzip
- ✅ Cache headers optimizados
- ✅ Responsive design
- ✅ Accesibilidad WCAG AA

## 🛡️ Seguridad

Headers de seguridad configurados en `vercel.json`:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block

## 📈 Monitoreo

### Lighthouse Score Target
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 95+

### Herramientas Recomendadas
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

## 🔄 CI/CD Automático

Con Vercel, cada push a `main` despliega automáticamente:
1. Build automático
2. Preview deployments para PRs
3. Rollback instantáneo
4. Edge caching global

## 📞 Soporte

Si tienes problemas:
1. Verifica que `npm run build` funcione localmente
2. Revisa logs en Vercel Dashboard
3. Contacta: info@kawsayu.space

---

**¡Tu landing page está lista para conquistar el espacio! 🚀**