# Site de casamento — Andryelly & Marcelo

Landing page estática e responsiva, desenvolvida em HTML, CSS e JavaScript puro. Feito para o casal em especifico em forma de contar a historia dos dois, um convite virtual, lista de presentes e lembrança desse grande dia.

## Estrutura
- `index.html`: conteúdo e seções do site.
- `style.css`: identidade visual, layout, responsividade e animações.
- `script.js`: menu mobile, animações e links personalizados de WhatsApp.
- `assets/`: fotos, logotipo, QrcodeS e pasta da lista de presentes.
- `lista_presentes/`: imagens da lista de presentes.

## Como visualizar
Utilizar o github pages.


## Lista de presentes da lua de mel
A seção contém 15 experiências/contribuições para a viagem a Cancún. Cada cartão apresenta foto, título, descrição, valor sugerido e botão que abre uma conversa no WhatsApp com a experiência selecionada. Não há processamento de pagamento nem registro automático de confirmações.

### Imagens
As imagens da lista usam proporção vertical 3:4, adequada aos arquivos de 600 × 800 px. Os cartões mantêm a foto ao lado do conteúdo em computadores e celulares. Para substituir uma foto, coloque o novo arquivo em `assets/` e atualize o caminho `src` do cartão correspondente em `index.html`.

- `assets/lista_presentes/01_foto_vertical.jpg`: brinde ao casal.
- `assets/lista_presentes/05_foto_vertical.jpg`: jantar romântico à beira-mar.
- `assets/lista_presentes/06_foto_vertical.jpg`: spa para o casal.

## Observações
- O favicon utiliza `assets/logo-verde.jpeg`.
- O botão de WhatsApp só gera links funcionais.
- Os valores são contribuições sugeridas; não representam reservas confirmadas nem serviços garantidos.
- O endereço da fazenda e o dress code foram adicionados, area para o look e como chegar.
