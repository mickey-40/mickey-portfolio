# Mickey Portfolio (React + Vite + Tailwind)

Edit `src/data/projects.json` and deploy.

## Quickstart
```bash
npm install
npm run dev   # http://localhost:5173
npm run build # outputs dist/
```
## Deploy
- Vercel: framework=Vite, build=`npm run build`, output=`dist`.
- Netlify: build=`npm run build`, publish=`dist`.
- GitHub Pages: build then deploy `dist`.

## Customize
- Update name/email/links in `src/App.jsx` (`CONFIG`).
- Place your resume PDF in `/public` and set the path in `CONFIG.links.resume`.
- Change screenshots by editing `src/data/projects.json` or using images in `src/assets/`.
