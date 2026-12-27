# Registro visual — redesenho "quiet editorial"

Capturas feitas com Chromium headless (Puppeteer) a partir do site rodando localmente.

| Arquivo | Momento | Viewport |
| --- | --- | --- |
| `antes-desktop.jpg` | versão em `main` antes do redesenho (página inteira) | 1440px |
| `antes-mobile.jpg` | versão em `main` antes do redesenho (primeira dobra) | 390px |
| `depois-desktop.jpg` | versão redesenhada (página inteira) | 1440px |
| `depois-mobile.jpg` | versão redesenhada (página inteira) | 390px |
| `depois-faq-aberta.jpg` | FAQ aberto, mostrando o acordeão | 1440px |

Observação sobre o "antes": o ambiente de captura não tem acesso ao Google Fonts, então a versão
anterior aparece com as fontes de fallback do sistema. O layout, o espaçamento e a paleta
registrados são os que estavam em `main` no momento do redesenho.

Medições do redesenho (build de produção):

- build: `astro build` + `astro check` sem erros nem avisos
- HTML da home: ~16 KB · CSS: ~13 KB · JS (motion): ~1 KB
- imagens: 9 arquivos WebP, 636 KB somados em todas as larguras responsivas
  (download típico da home em desktop: ~260 KB)
- fontes auto-hospedadas: 91 KB (woff2, subconjunto latino)
- sem erros de console, sem falhas de requisição, sem overflow horizontal em 320/390/768/1024/1280/1440
