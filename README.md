# HOOP — Landing Page interativa

Abra `index.html` com Live Server no VS Code (ou abra diretamente no navegador).

## Estrutura

- `index.html`: estrutura e conteúdo da página.
- `styles.css`: estilos, responsividade e animações.
- `script.js`: configurações, vitrine, navegação e formulário.
- `assets/`: imagens e logotipos.

## Incluído

- Identidade HOOP e fotos fornecidas na pasta `assets/` (otimizadas para WebP).
- Storytelling em painéis que se sobrepõem no scroll (`.sticky-story` / `.story-panel`).
- Sobre a HOOP, vitrine imersiva de seis personalizações (scroll, prévia do próximo produto, setas, toque e teclado), métricas e parceiros.
- Formulário com Nome, Telefone, Empresa, Interesse, Detalhes e consentimento.

## O que personalizar

1. **Imagens da vitrine:** edite os atributos `data-image-*` do elemento `#showcaseStage` no `index.html`.
2. **Vitrine:** encontre `const PRODUCTS` no `script.js` para trocar títulos, imagens, descrições e interesses. Algumas categorias usam a mesma foto de coleção como referência até receber fotos específicas.
3. **Métricas:** encontre `const METRICS = {clientes:null,anos:null,projetos:null}` e coloque valores reais e confirmados.
4. **Parcerias:** substitua os blocos `LOGO PARCEIRO` por logos de parceiros autorizados.
5. **Formulário:** em `const CONFIG`, configure `endpoint` (API/webhook para receber leads) e `privacyUrl` (política real). Sem isso, o formulário não envia dados. Nunca inclua tokens secretos no HTML.
6. **Identidade:** altere as variáveis CSS em `:root` no `styles.css`. As imagens fornecidas são apenas imagens de apoio; confirme direitos de uso antes de publicar.

O site é HTML/CSS/JS, sem build e sem dependências de biblioteca para animações. Requer conexão para fontes Google. Respeita a preferência do sistema por movimento reduzido.

## Feedbacks de clientes

A seção `#feedbacks` fica depois das parcerias. Para incluir as fotos:

1. Coloque os arquivos na pasta `assets/` (por exemplo, `assets/feedback-cliente-01.webp`).
2. No `index.html`, preencha o atributo `data-feedback-image=""` de cada cartão com o caminho da foto.
3. Em `data-feedback-alt`, transcreva o comentário para que também seja acessível a leitores de tela.

As imagens aparecem inteiras, sem cortes, e podem ser ampliadas ao clicar. O visitante pode fechar pelo botão, pela tecla Esc ou clicando fora da imagem. Cartões sem foto exibem “Depoimento em breve” e não podem ser abertos. Para adicionar outros, duplique um botão `.feedback-card`.

## Fundo da hero

Coloque a foto em `assets/` e, na regra `.hero` do `styles.css`, altere `--hero-image: none` para `--hero-image: url("assets/fundo-hero.webp")`. A imagem cobre toda a seção com `background-size: cover`; ajuste `background-position` para escolher o enquadramento.
