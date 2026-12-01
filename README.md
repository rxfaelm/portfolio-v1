# Portfólio de desenvolvimento web

React + TypeScript + Vite + Tailwind CSS + Motion + React Bits (Aurora, SpotlightCard, CountUp, ShinyText, Magnet, ClickSpark).

## 1. Configure seus dados
Edite `src/config/site.ts`:
- `name`: RAFAEL MELO.
- `whatsapp`: número no formato internacional, sem espaços ou símbolos (ex.: `5563999999999`). Enquanto estiver como `SEU_NUMERO_AQUI`, os botões de WhatsApp não funcionam.
- `social`: links de Instagram, LinkedIn e GitHub (os vazios não aparecem).

Os projetos ficam em `src/data/projects.ts`.

## 2. Executar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção
npm run preview  # testar o build
```

## 3. Publicar na Vercel
1. Envie a pasta para um repositório no GitHub.
2. Na Vercel: **Add New → Project** e importe o repositório.
3. Framework: **Vite** (detectado automaticamente). Build: `npm run build`. Saída: `dist`.
4. Clique em **Deploy**.

## Sobre as prévias
As prévias são os próprios sites embutidos via iframe, sem imagens simuladas. Se algum site bloquear incorporação, use o botão "Abrir site original" no modal.
