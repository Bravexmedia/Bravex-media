# Bravex Media — Landing Page

Landing page profesional de **Bravex Media** (Agencia de Publicidad Premium), construida con **React + TypeScript + Vite + Tailwind CSS v4**, optimizada para desplegarse directamente desde **GitHub** en **Vercel** con dominio personalizado.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
npm run preview
```

## Logos y recursos visuales

- **Logo activo**: `public/images/logo.png` (configurado en `src/config/brand.ts` y como favicon en `index.html`).
- **Versión alternativa guardada**: `public/images/logo-placeholder.jpg`.

Si deseas alternar entre ambos o usar un logo nuevo, solo actualiza `logoSrc` / `heroMascotSrc` en `src/config/brand.ts`.

## Despliegue en GitHub + Vercel + Dominio personalizado

1. Crea un repositorio en GitHub y sube este proyecto:
   ```bash
   git add .
   git commit -m "Initial Bravex Media landing page"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```
2. Entra a [vercel.com](https://vercel.com) → **Add New Project** → importa tu repositorio de GitHub.
3. Vercel detectará automáticamente la configuración de **Vite** (`vercel.json` ya está incluido):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Haz clic en **Deploy**.
5. Para conectar tu dominio propio: en el panel del proyecto en Vercel ve a **Settings → Domains**, agrega tu dominio y configura los registros DNS que te indique Vercel (registro `A` apuntando a `76.76.21.21` y `CNAME` `www` apuntando a `cname.vercel-dns.com`).
