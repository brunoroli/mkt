# Carrosséis B3G Empreendimentos · novo sistema visual

Versão dos carrosséis no sistema visual do conceito Santorini (LIFE ABOVE).
Textos, números e fontes dos dados são os mesmos dos carrosséis originais
(pasta `b3g-carrosseis/` na branch `claude/b3g-blog-session-hcb26p`). Só a aparência mudou.

## Sistema
- **Cores:** Azul Santorini #1A3A53, Azul Céu #C0CFDF, Azul Oceano #011A2B, Off White #F4F3ED.
  Dourado da marca #C0934B só nos arcos e no logo.
- **Fundos:** foto com degradê Azul Oceano, Azul Santorini (antigo navy), Off White (antigo branco), Azul Céu (antigo dourado).
- **Títulos e números:** Instrument Serif em caixa alta (substituta gratuita da CoFo Cinema1909, que é paga).
- **Textos:** Switzer. Destaques em itálico (cor Azul Céu no fundo escuro; sublinhado fino no claro).
- **Assinatura visual:** arcos geométricos no slide final.
- **Logo:** arquivo oficial do brandbook (B3G Empreendimentos), sem alterações.

## Estrutura
- `_tema/tema.css`: todo o estilo. Mudou aqui, muda em todos os slides.
- `_tema/ajuste.js`: reduz números e títulos grandes para caberem na largura.
- `<carrossel>/slide-XX.html` + `.png`: um arquivo por slide (1080x1350).
- `<carrossel>/carousel-text.md`: textos e legenda.

## Gerar os PNGs de novo
```bash
node b3g-carrosseis/novo-sistema/_tema/renderizar.js b3g-carrosseis/novo-sistema/*/*.html
```
