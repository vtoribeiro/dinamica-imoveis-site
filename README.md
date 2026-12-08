# Dinâmica Imóveis

Protótipo do site da Dinâmica Imóveis para compra e aluguel de imóveis em Duque de Caxias (RJ). O site é em português do Brasil e usa Astro, TypeScript e CSS.

**Estado do projeto.** O catálogo e as fotos são demonstrativos. A publicação para atendimento comercial depende de anúncios aprovados e da configuração do domínio público.

## Como rodar localmente

Com Node.js 24 e npm instalados, clone o repositório e inicie o servidor de desenvolvimento.

```sh
git clone https://github.com/vtoribeiro/dinamica-imoveis-site.git
cd dinamica-imoveis-site
npm ci
npm run dev
```

Abra o endereço exibido no terminal, normalmente `http://localhost:4321`.

## O que você encontra no site

- **Início** — busca rápida, carrossel manual de destaques e atalhos para comprar, alugar ou anunciar.
- **Propriedades** — catálogo com filtros por finalidade, localidade, tipo e faixa de preço. A URL pode ser compartilhada com os filtros aplicados.
- **Ficha do imóvel** — fotos, características e formulário de solicitação de visita.
- **Serviços, Sobre e Contato** — captação de imóveis, apresentação da imobiliária e canais de atendimento.

Na ficha, o visitante pode informar uma preferência de data e horário ou indicar flexibilidade. O WhatsApp abre com uma mensagem preenchida para o visitante enviar. A equipe confirma a disponibilidade pela conversa.

O tema claro é o padrão, e o seletor no cabeçalho memoriza a escolha. O menu e a foto de abertura respeitam a preferência de movimento reduzido do dispositivo.

## Validação e build

```sh
npm run check
npm run build
```

O build gera os arquivos estáticos e formata o HTML em `dist/`. Para abrir essa versão localmente, execute `npm run preview` após o build. Defina `DINAMICA_SITE_URL` com o domínio público durante o build para incluir links das fichas nas mensagens do WhatsApp.

## Estrutura do projeto

| Caminho | Conteúdo |
| --- | --- |
| [src/pages](src/pages) | Páginas e rotas, incluindo as fichas. |
| [src/components](src/components) | Componentes da interface, como filtros, carrossel e formulário de visita. |
| [src/data/listings.ts](src/data/listings.ts) | Dados do catálogo demonstrativo. |
| [src/lib](src/lib) | Regras de busca, contatos e navegação. |
| [public/media](public/media) | Logos e fotos utilizadas pelo site. |

## Documentação de trabalho

| Arquivo | Conteúdo |
| --- | --- |
| `agent.md` | Requisitos, mapa de rotas, dados dos anúncios, busca e fluxo de visita. |
| `design-system.md` | Referência visual, identidade, componentes, fotografia e adaptação a telas. |
| `memory.md` | Informações confirmadas, arquivos de origem, decisões, pendências e ideias para expansão. |
| `skills.md` | Sequência de implementação e critérios de aceite para agentes. |

Esses arquivos são mantidos na pasta de documentação `dinamica-imoveis-agents`.

## Atendimento

- [WhatsApp da Dinâmica Imóveis](https://wa.me/5521966068745)
- [Dinâmica Imóveis no Facebook](https://www.facebook.com/dinamica.duque.de.caxias)
