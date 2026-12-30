# Registro visual — redesenho "quiet editorial"

Capturas feitas com Chromium headless (Puppeteer) a partir do site rodando localmente.

| Arquivo | Momento | Viewport |
| --- | --- | --- |
| `antes-desktop.jpg` | versão em `main` antes do redesenho (página inteira) | 1440px |
| `antes-mobile.jpg` | versão em `main` antes do redesenho (primeira dobra) | 390px |
| `depois-desktop-dobra.jpg` | redesenho, primeira dobra (hero + botão) | 1440×900 |
| `depois-mobile-dobra.jpg` | redesenho, primeira dobra (hero + botão) | 390×844 |
| `depois-desktop.jpg` | redesenho, página inteira | 1440px |
| `depois-mobile.jpg` | redesenho, página inteira | 390px |
| `depois-faq-aberta.jpg` | redesenho, FAQ aberto | 1440×900 |

Observação sobre o "antes": o ambiente de captura não tem acesso ao Google Fonts, então a versão
anterior aparece com as fontes de fallback do sistema. O layout, o espaçamento e a paleta
registrados são os que estavam em `main` no momento do redesenho.

## Ajuste de texto (segunda rodada)

Depois da primeira versão do redesenho o texto foi cortado: a página tinha 397 palavras visíveis e
passou a ter **224** (sem contar respostas do FAQ e rodapé). O hero caiu de 57 para **17** palavras
e o botão de WhatsApp passou a ser um botão preenchido, visível sem rolagem.

| Bloco | Antes | Depois |
| --- | --- | --- |
| página (sem FAQ/rodapé) | 397 | 224 |
| hero | 57 | 17 |
| sobre | 71 | 30 |
| como funciona | 64 | 44 |
| serviços | 93 | 44 |
| dúvidas (perguntas) | 32 | 32 |
| contato | 80 | 41 |

Botão principal do hero (alvo de toque, `48px` mínimo):

| Viewport | topo | base | altura | visível na primeira dobra |
| --- | --- | --- | --- | --- |
| 1440×900 | 804px | 856px | 52px | sim |
| 390×844 | 751px | 803px | 52px | sim |

O mesmo botão aparece em quatro pontos, cada um com sua origem registrada na mensagem do WhatsApp:
cabeçalho (`topo`), hero (`hero`), ponto de decisão depois de Serviços (`decisao`) e fechamento
(`cta-final`).

## Medições (build de produção)

- build: `astro build` + `astro check` sem erros, avisos ou dicas
- HTML da home: ~18 KB · CSS: ~12 KB · JS (motion): ~1 KB
- imagens: 12 arquivos WebP, 859 KB somados em todas as larguras responsivas
  (download da home em desktop a 1440px: 195 KB, três fotos)
- fontes auto-hospedadas: 89 KB (woff2, subconjunto latino)
- textos do hero sobre a foto: contraste mínimo medido 7,2:1 (rótulo), 12,3:1 (título) e 10,6:1 (linha de apoio)
- sem erros de console, sem falhas de requisição, sem overflow horizontal em 320/360/390/768/1024/1280/1440
- botão do hero inteiro dentro da viewport em 320×700, 360×640, 390×667, 390×844, 768×1024, 1024×768, 1280×800, 1440×768 e 1440×900
- `prefers-reduced-motion`: sem elementos ocultos, sem parallax, botão do hero visível de imediato
