# Deivid Moura — Portfólio

Portfólio pessoal de **Deivid Moura**, Vibe Coder e desenvolvedor web. A composição editorial usa uma paleta escura com acento verde-água, projetos publicados, cursos e contatos reais.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS
- Framer Motion (`LazyMotion`) para revelações ao rolar, progresso de leitura, faixa tipográfica ligada ao scroll, parallax, links magnéticos sutis e tilt interativo nos projetos; tudo respeita `prefers-reduced-motion`
- IBM Plex Sans auto-hospedada
- `next/image` + Sharp para imagens responsivas

## Rodar localmente

```bash
npm ci
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Verificações

```bash
npm run lint
npm run typecheck
npm run build
```

Os certificados originais ficam em `img/certifications`; versões WebP otimizadas para a galeria estão em `public/certificates`. As imagens do perfil e dos trabalhos anteriores ficam em `public/images`.

Configure `NEXT_PUBLIC_SITE_URL` com o domínio de produção para ativar a URL absoluta do card `public/og-card.svg` nas prévias sociais.
