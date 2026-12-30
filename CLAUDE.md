# Site do Barbosa & Mortari Advogados

Site estático (Vite + React, pré-renderizado) de barbosamortari.com.br. A branch `main` é a que a Coolify publica. Este repositório é público: nada de nome de cliente, número de processo ou dado interno em arquivo ou commit.

- Build: `npm run build` (gera `dist/`, sitemap, `feed.xml` e `llms.txt`).
- Textos: `src/data/` (departamentos, matérias, sócios) e `src/lib/site.ts` (contatos).
- Blog: um arquivo Markdown por publicação em `content/blog/`.

## Publicar no blog

**NUNCA fazer deploy sem aprovação.** Regra do sócio (dezembro de 2026), para artigo e para qualquer alteração: mostrar o resultado pronto, perguntar se aprova e só então enviar para a `main`. Todo push na `main` publica o site, inclusive o que muda só documentação. Até a aprovação, trabalhar em outra branch. A aprovação vale só para o que foi mostrado; se mudar algo depois, perguntar de novo.

Os sócios mandam a notícia, o artigo ou o link. O papel aqui é de editor e revisor.

1. **Revisar o texto.** Corrigir português e clareza sem mudar o que o autor sustenta. Conferir na fonte oficial toda lei, súmula, tema e decisão citada: número, órgão, data e o que foi decidido. O que não puder ser confirmado sai do texto, e o autor é avisado. Se o erro mudar a conclusão do texto, não publicar: perguntar.
2. **Não copiar.** Notícia de outro veículo é reescrita com palavras próprias, com `fonte` e `fonte_url`, dizendo o que muda para o leitor.
3. **Criar** `content/blog/<endereco-curto-sem-acento>.md`:

   ```
   ---
   titulo: Até 70 caracteres, dizendo o assunto
   resumo: Uma ou duas frases, até 160 caracteres
   tipo: noticia
   departamento: publico
   assunto: Direito Previdenciário
   data: 2027-01-05
   autor: Matheus Barbosa
   fonte: STJ
   fonte_url: https://www.stj.jus.br/...
   ---

   Texto em Markdown, com intertítulos em ##.
   ```

   `tipo`: `artigo` ou `noticia`. `departamento`: `publico` ou `privado`. `autor`: `Matheus Barbosa` (público), `Anthony Mortari` (privado) ou `Barbosa & Mortari Advogados`. Opcionais: `atualizado`, `fonte`, `fonte_url`, `imagem` (caminho em `public/`, ex.: `assets/blog/x.webp`) e `imagem_descricao`.
4. **Conferir** com `npm run build`. Cabeçalho errado interrompe o build.
5. **Pedir aprovação**: mostrar o texto completo e a imagem da página, com os pontos que não foi possível conferir, e perguntar se pode publicar.
6. **Publicar, só depois do sim**: commit só da publicação e push na `main`. Depois abrir `https://barbosamortari.com.br/blog/<endereco>` e informar o link. O push na `main` dispara o deploy sozinho (webhook do GitHub para a Coolify, cerca de 1 minuto). Conferir pelo conteúdo novo na página, não pelo `last-modified`, que não muda quando o site gerado sai igual. Se não der para abrir o site, dizer que o envio foi feito e que a página no ar não foi conferida.

Corrigir publicação antiga: editar o arquivo e preencher `atualizado`. Não renomear arquivo publicado, porque o nome é o endereço.

## Texto

- Frases diretas, com o fato primeiro. Sem travessão, sem pergunta retórica, sem trio de adjetivos, sem "não é só X, é Y", sem frase de efeito no fim.
- Evitar: "no cenário atual", "vale ressaltar", "é fundamental", "de forma estratégica", "soluções personalizadas", "segurança e celeridade", "descubra", "entenda tudo sobre".
- Termo técnico é explicado na primeira vez que aparece.
- Provimento 205/2021 da OAB: conteúdo informativo. Sem promessa ou resultado obtido, sem caso ou cliente do escritório, sem preço, "consulta gratuita", comparação com outros escritórios ou chamada para contratar.
- O escritório se apresenta por departamentos (público, com Matheus Barbosa; privado, com Anthony Mortari), não por "áreas de atuação". Os endereços `/areas-de-atuacao/...` continuam para não perder posição no Google.
- **Não redesenhar.** O layout atual foi escolhido pelos sócios, que rejeitaram um redesenho em dezembro de 2026. Mudar só o que for pedido, dentro do visual existente.

## Fotos

Retratos 4:5 em `public/assets/`: `matheus.webp` e `anthony.webp`, cada um com cópia `.jpg` (dados estruturados). Aparecem na página inicial e em Equipe. `equipe.webp` (os dois juntos) aparece em O Escritório. Se a medida mudar, ajustar `width` e `height` nas páginas. Só recorte, luz e cor; não alterar rosto ou corpo.
