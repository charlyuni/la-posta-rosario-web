# La Posta Rosario — Portal

Portal público de noticias de Rosario, Argentina. Lee de la misma base
Supabase que [`la-posta-rosario-cms`](https://github.com/charlyuni/la-posta-rosario-cms)
(clave anónima, solo lectura de contenido `publicado`).

## Estructura

```
app/
  layout.tsx          Inyecta la paleta (site_config) como variables CSS,
                       JSON-LD de la organización, header/footer, skip link
  page.tsx             Home: última nota destacada + grid
  [categoria]/          Listado por sección
  [categoria]/[slug]/    Nota: JSON-LD NewsArticle, OG/Twitter cards, related,
                         atribución de fuente, botones de compartir
  sitemap.ts, robots.ts  SEO técnico
  feed.xml/route.ts      RSS de las últimas notas
components/            Header, Footer, ArticleCard, ShareButtons (WhatsApp
                        primero — es el canal de mayor viralidad en Argentina),
                        NewsletterForm, SkipLink
lib/queries.ts          Toda la lectura de datos (solo notas `publicado`)
```

## Setup

```bash
cp .env.example .env.local   # completar con la URL y la clave anónima de Supabase
npm install
npm run dev   # http://localhost:3000
```

`NEXT_PUBLIC_SITE_URL` debe apuntar al dominio real en producción (se usa para
canonical, sitemap, RSS y JSON-LD).

## Accesibilidad

- Skip link al contenido principal, landmarks semánticos (`header`, `nav`,
  `main`, `article`, `footer`).
- Foco visible en todo elemento interactivo (`.focus-ring`).
- Respeta `prefers-reduced-motion`.
- La paleta viene validada por contraste WCAG AA desde el CMS — este repo solo
  la consume.

## SEO

- SSR/ISR (`revalidate = 60`) en todas las rutas de contenido.
- `NewsArticle` JSON-LD por nota, `NewsMediaOrganization` a nivel sitio.
- Sitemap dinámico, RSS, Open Graph/Twitter Card por nota.
- Títulos pensados para Google Discover (70–95 caracteres, entidad
  reconocible) — se valida en el editor del CMS.

## Meta y WhatsApp

Todo se configura desde el panel (`/admin/meta` en el CMS), sin tocar código:

- **Verificación de dominio de Meta**: el código se inserta como
  `<meta name="facebook-domain-verification">` en todas las páginas.
- **Meta Pixel**: si hay ID cargado, mide PageView en todo el sitio
  (`components/meta-pixel.tsx`).
- **Alta a WhatsApp**: formulario en el pie y al final de cada nota
  (`components/whatsapp-signup.tsx`). Llama a la función `suscribir_whatsapp`
  de la base, que valida el teléfono y guarda el texto y la fecha del
  consentimiento. Se apaga desde el panel.
- **Páginas legales**: `/quienes-somos`, `/privacidad` y `/terminos`. Los datos
  del titular (razón social, CUIT, director) se muestran solo si se cargan en
  Configuración.

Requiere haber corrido la migración `0002_meta_whatsapp_pauta.sql` del CMS.

## Cambiar de proyecto Supabase

Actualizar en Vercel `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (publishable key del proyecto nuevo) y volver a desplegar: las variables `NEXT_PUBLIC_*` se fijan en el build.
