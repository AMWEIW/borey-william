# borey-william

Borey Williams Phnom Penh — React + TypeScript + Vite web application.

## Setup

```bash
npm install
```

Copy `.env.example` to `.env.local` and set your Web3Forms access key:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
```

## Development

```bash
npm run dev
npm run build
npm run lint
```

## Deployment (Cloudflare Pages)

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable:** `VITE_WEB3FORMS_ACCESS_KEY`
