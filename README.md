# Site de casamento — Andryelly & Marcelo

Landing page estática e responsiva, desenvolvida em HTML, CSS e JavaScript puro.

## Estrutura
- `index.html`: conteúdo e seções do site.
- `style.css`: identidade visual, layout, responsividade e animações.
- `script.js`: menu mobile, animações e links personalizados de WhatsApp.
- `assets/`: fotos, monograma e pasta da lista de presentes.
- `Fotos_verticais/`: imagens da lista de presentes.

## Como visualizar
Utilizar o github pages.

## Configurações 
1. No `script.js` tem o `WHATSAPP_NOIVOS` contato dos noivos, o mesmo telefone será usado na confirmação de presença e nos 15 presentes.
2. No fim de `index.html`, substitua os links `href="#"` pelos perfis reais do Instagram da Andryelly e do Marcelo.
3. O botão do endereço da Fazenda Boa Vista leva ao Google Maps.
4. Textos pessoais e as informações dos noivos.

## Lista de presentes da lua de mel
A seção contém 15 experiências/contribuições para a viagem a Cancún. Cada cartão apresenta foto, título, descrição, valor sugerido e botão que abre uma conversa no WhatsApp com a experiência selecionada. Não há processamento de pagamento nem registro automático de confirmações.

### Imagens
As imagens da lista usam proporção vertical 3:4, adequada aos arquivos de 600 × 800 px. Os cartões mantêm a foto ao lado do conteúdo em computadores e celulares. Para substituir uma foto, coloque o novo arquivo em `assets/` e atualize o caminho `src` do cartão correspondente em `index.html`.

- `assets/Fotos_verticais/01_foto_vertical.jpg`:
- `assets//Fotos_verticais/02_foto_vertical.jpg`: 
- `assets//Fotos_verticais/03_foto_vertical.jpg`: 

## Observações
- O favicon utiliza `assets/logo-verde.jpeg`.
- O botão de WhatsApp só gera links funcionais.
- Os valores são contribuições sugeridas; não representam reservas confirmadas nem serviços garantidos.
