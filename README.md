# Nutri4Kids — Site (HTML + CSS + JavaScript)

Versão standalone do site da Nutri4Kids, em HTML/CSS/JS puro, sem nenhum
framework ou build. Basta abrir `index.html` no navegador.

## Arquivos
- `index.html` — estrutura da página (header, hero com carrossel, sobre, cardápio, semana, contato, footer)
- `styles.css` — design system completo (cores verde/laranja Nutri4Kids, cards, botões, grid responsivo)
- `script.js` — produtos, carrinho, integração com WhatsApp e carrossel automático
- `images/` — todas as fotos dos produtos e logo

## Como usar
1. Descompacte o ZIP.
2. Dê duplo-clique em `index.html` (ou suba a pasta inteira em qualquer hospedagem estática: Vercel, Netlify, GitHub Pages, hospedagem cPanel etc.)

## Personalização rápida
- **Número do WhatsApp** → topo de `script.js`, constante `WHATSAPP`
- **Produtos / preços** → array `products` em `script.js`
- **Cardápio da semana** → array `weekMenu` em `script.js`
- **Cores da marca** → variáveis `--green` e `--orange` no topo de `styles.css`
