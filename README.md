# Karina França Psicóloga — Site em breve

Página única de “em breve” para a psicóloga Karina França. A página ocupa exatamente a tela do visitante, sem rolagem horizontal ou vertical, e informa que o novo site está sendo preparado.

## Rodando o projeto

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

Para produção:

```bash
npm run build
npm start
```

## Estrutura

| Arquivo | Função |
| --- | --- |
| `app/layout.tsx` | Metadados, fontes locais (Inter e Playfair Display) e `lang="pt-BR"` |
| `app/page.tsx` | Página inicial (`/`), que renderiza o componente `ComingSoon` |
| `components/site/ComingSoon.tsx` | Conteúdo e ilustrações decorativas da página |
| `app/globals.css` | Estilos, animações e ajustes responsivos para manter tudo em uma única tela |
| `public/logo.png` | Logo da Karina França |

## Como personalizar

- **Textos:** edite `components/site/ComingSoon.tsx` (título, parágrafo, credenciais, informativos, chamada de WhatsApp e rodapé).
- **WhatsApp:** o número e a mensagem pré-preenchida ficam na constante `WHATSAPP_URL`, no topo de `components/site/ComingSoon.tsx`.
- **Cores e tipografia:** edite as variáveis no início de `.soon`, em `app/globals.css`.
- **Logo:** substitua `public/logo.png` mantendo o mesmo caminho. O tamanho é ajustado automaticamente pelo CSS.
- **Metadados (título, descrição e compartilhamento):** edite `app/layout.tsx`.

## Observações

- A página não faz requisições externas: fontes e logo são servidos pelo próprio projeto.
- O layout é fixo ao viewport (`position: fixed` + `overflow: hidden`) e possui ajustes para telas baixas (notebooks pequenos e celulares na horizontal), garantindo que o conteúdo caiba sem barras de rolagem.
- As animações são desativadas automaticamente quando o visitante prefere movimento reduzido.
- Pode ser publicada em qualquer plataforma que rode Next.js (Vercel, VPS, Docker etc.).
