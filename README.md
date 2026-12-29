# Portfólio de Arthur de Morais

Site pessoal em formato de blog antigo, que desce por Caraguatatuba: serra, mata, praia, mar e fundo do mar. HTML, CSS e JavaScript puros, sem etapa de build.

Disponível em português e inglês. Para abrir direto em inglês, acrescente `?lang=en` ao endereço.

## Como rodar

Baixe o repositório e abra `index.html` no navegador. Se preferir um servidor local:

```bash
python -m http.server 8000
```

Depois acesse <http://localhost:8000>.

## Estrutura

- `index.html`: todo o conteúdo
- `style.css`: visual e os temas Noite (padrão) e Dia, cada um com os seus animais
- `en.js`: tradução para o inglês, texto por texto
- `script.js`: idioma, temas, filtro de projetos, carrossel, trilha e relógio
- `img/`: paisagem, bichos e avatar em pixel art, e telas dos projetos
- `fonts/`: Jersey 15 e Atkinson Hyperlegible, com suas licenças
- `curriculo.pdf`: currículo, sem telefone

Para trocar as imagens de um projeto, edite os botões `.foto` dentro do artigo dele em `index.html`. A legenda fica em `data-leg`.

Ao mudar um texto em `index.html`, atualize também a chave dele em `en.js`. Sem isso, o trecho aparece em português na versão em inglês.
