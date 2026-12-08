# Dinâmica Imóveis

Protótipo de site imobiliário em português do Brasil, voltado à compra e ao aluguel de imóveis em Duque de Caxias (RJ). O projeto oferece busca por imóveis, fichas de anúncios, solicitação de visitas e atendimento pelo WhatsApp.

## Escopo do protótipo

- **Início** — busca, imóveis em destaque e caminhos para comprar, alugar ou anunciar.
- **Propriedades** — catálogo com filtros por finalidade, localidade, tipo e faixa de preço. Cada anúncio tem uma ficha própria.
- **Serviços** — atendimento imobiliário e seção “Anuncie seu imóvel”.
- **Sobre** — apresentação da empresa e da sua atuação em Duque de Caxias.
- **Contato** — acesso aos canais oficiais.

Na ficha, o visitante pode informar uma preferência de data e horário ou indicar flexibilidade. O WhatsApp abre com uma mensagem preenchida para o visitante enviar. A equipe confirma a disponibilidade pela conversa.

O tema claro é o padrão. O seletor no cabeçalho alterna para o tema escuro e memoriza a escolha no navegador.

O menu mobile abre com uma transição leve. A foto da capa responde ao movimento do mouse em dispositivos compatíveis. As animações respeitam a preferência de movimento reduzido. No celular, a capa usa uma foto própria na proporção de 412 × 251.

Os destaques da página inicial usam um carrossel manual com setas e rolagem horizontal. Os filtros de finalidade, localização e tipo usam o mesmo estilo nos dois temas, com busca por nome na lista de localidades. O logo transparente aparece diretamente sobre o fundo do rodapé.

## Documentação do projeto

| Arquivo | Conteúdo |
| --- | --- |
| `agent.md` | Requisitos, mapa de rotas, dados dos anúncios, busca e fluxo de visita. |
| `design-system.md` | Referência visual, identidade, componentes, fotografia e adaptação a telas. |
| `memory.md` | Informações confirmadas, arquivos de origem, decisões, pendências e ideias para expansão. |
| `skills.md` | Sequência de implementação e critérios de aceite para agentes. |

Esses documentos ficam na pasta de trabalho `dinamica-imoveis-agents`, ao lado da pasta do site.

## Estado atual

As páginas e os fluxos do protótipo estão implementados no diretório `C:/PROJETOS/dinamica-imoveis-site/`. O catálogo e as fotos são demonstrativos. Catálogo aprovado, domínio e hospedagem ficam pendentes para a publicação operacional.

## Desenvolvimento local

Usar Node.js 24 e executar no diretório do site.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

O Astro gera os arquivos estáticos em `dist/` e o Prettier indenta os arquivos HTML ao fim do build. Definir `DINAMICA_SITE_URL` com o domínio público ao gerar o build para incluir o link da ficha nas mensagens do WhatsApp. O catálogo de exemplo está em `src/data/listings.ts`.

## Atendimento

- [WhatsApp da Dinâmica Imóveis](https://wa.me/5521966068745)
- [Dinâmica Imóveis no Facebook](https://www.facebook.com/dinamica.duque.de.caxias)
