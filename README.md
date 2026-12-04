# Neon City: tema para Spicetify

Tema escuro para o [Spicetify](https://spicetify.app) com uma cidade neon roxa e azul no fundo e detalhes nas cores (magenta `#D60270`, roxo `#9B4F96` e azul `#0038A8`).

![Home com a barra lateral e o player embaixo da capa](screenshots/home.jpg)

![Tela de letra em tela cheia com a cidade neon e uma estrela cadente](screenshots/letra.jpg)

## O que o tema faz

- **Imagem de fundo** (`papel1`) na janela inteira, na área central e na tela de letra
- **Imagem própria na barra lateral "Tocando agora"** (`papel2`)
- **Player embaixo da capa**, dentro da barra lateral. Quando a lateral fecha, ele volta para baixo sozinho.
- **Estrelas cadentes** brancas cruzando o topo da janela
- Barra de progresso, volume, botão de play e barra de rolagem com degradê magenta, roxo e azul
- Faixa fina em degradê no topo da janela
- Cards, biblioteca e painéis em vidro escuro translúcido
- Dois esquemas de cor: `Escuro` (padrão) e `Claro`

## Instalação

Precisa do [Spicetify](https://spicetify.app/docs/getting-started) instalado.

### Pelo Marketplace (mais fácil)

Abra o **Marketplace** no Spotify, vá na aba **Temas**, procure por **Neon City** e clique em **Instalar**.

### Manualmente, pelo terminal

**Windows (PowerShell):**

```powershell
git clone https://github.com/aoi1231/spicetify-theme-neoncity "$env:APPDATA\spicetify\Themes\NeonCity"
spicetify config current_theme NeonCity color_scheme Escuro inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

**Linux / macOS:**

```bash
git clone https://github.com/aoi1231/spicetify-theme-neoncity ~/.config/spicetify/Themes/NeonCity
spicetify config current_theme NeonCity color_scheme Escuro inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

Para usar o esquema claro: `spicetify config color_scheme Claro` e depois `spicetify apply`.

## Estrutura

| Arquivo | Para que serve |
|---|---|
| `color.ini` | Paleta de cores (esquemas `Escuro` e `Claro`) |
| `user.base.css` | O visual do tema. **Edite este.** |
| `user.css` | Gerado a partir do `user.base.css`, com as imagens embutidas. Não edite à mão. |
| `theme.js` | Player na lateral e estrelas cadentes |
| `assets/` | As imagens de fundo (`papel1.jpg` e `papel2.jpg`) |
| `gerar.ps1` | Gera o `user.css` |

As imagens ficam embutidas no `user.css` porque o Spicetify não copia a pasta `assets` para dentro do Spotify.

## Trocar as imagens ou editar o visual

1. Substitua `assets/papel1.jpg` (fundo geral) e/ou `assets/papel2.jpg` (barra lateral), ou edite o `user.base.css`
2. Gere o `user.css` e aplique:

```powershell
powershell -ExecutionPolicy Bypass -File gerar.ps1
spicetify apply
```

Dica: a variável `--nc-escurecer` no começo do `user.base.css` controla o quanto as imagens são escurecidas.

## Depois de uma atualização do Spotify

Quando o Spotify se atualiza, o tema some. Normalmente basta rodar:

```
spicetify backup apply
```

Se der erro de versão diferente do backup, reinstale o Spotify e rode o mesmo comando.
