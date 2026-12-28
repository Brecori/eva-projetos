This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Publicação e busca da EVA

- Para a apresentação ao cliente, deixe `NEXT_PUBLIC_SITE_URL` sem valor. A página usa a URL fornecida pela Vercel para o compartilhamento e envia `noindex`, inclusive no primeiro deploy de produção. O link precisa estar acessível sem login para que mensageiros consigam ler o card. A diretiva `noindex` não restringe acesso.
- Após registrar e conectar o domínio, configure `NEXT_PUBLIC_SITE_URL` no ambiente **Production** da Vercel com a origem HTTPS definitiva (por exemplo, `https://evaprojetos.com.br`) e faça um novo deploy. Configure o redirecionamento dos demais domínios para o principal. Deploys Preview continuam com `noindex`.
- Confira o HTML da página, `/eva-projetos.jpg`, `/robots.txt`, `/sitemap.xml` e `/llms.txt`. O sitemap lista apenas a página inicial após o lançamento. As seções são âncoras da mesma página. No Google Search Console, verifique a propriedade, envie o sitemap e solicite a indexação da página inicial.
- O card de compartilhamento é um JPEG estático de 1200 × 630. Os dados estruturados e o resumo para agentes reutilizam os serviços e contatos da página.
