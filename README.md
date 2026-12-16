# 🎓 Avaliação (Reposição): Programação Web — 2026.2

**Professor(a):** Thiago Soares Marques | **Universidade Estadual da Paraíba (UEPB)** |
**Duração:** 2 horas | **Valor:** 8,0 pontos (os outros 2,0 vêm da lista de exercícios)

---

## ⚠️ Instruções Iniciais (Leia com Atenção)

1.  **Configuração do Repositório:**
    * Acesse o link do template fornecido no quadro.
    * Clique no botão verde **"Use this template"** > **"Create a new repository"**.
    * Nomeie o repositório como: `prova1-reposicao-web-SEUNOMECOMPLETO` (Ex: `prova1-reposicao-web-thiago-marques`).
    * **IMPORTANTE:** Defina a visibilidade como **🔒 PRIVATE** (Privado).
    * Após criar, vá em **Settings > Collaborators > Add people** e adicione o usuário do professor: `thiagomarques-uepb`.

2.  **Ambiente de Desenvolvimento:**
    * No seu novo repositório, clique no botão verde **< > Code**.
    * Vá na aba **Codespaces**.
    * Clique em **Create codespace on main**.
    * **Aguarde!** O terminal abrirá e instalará as dependências automaticamente (`npm install`). Isso leva cerca de 2 minutos.
    * Quando o terminal parar, digite: `npm run dev`.

3.  **Regras:**
    * A prova é **individual**. Você pode executar e testar o código à vontade.
    * **Não** é permitido consultar sites, materiais ou ferramentas de IA (inclusive o Copilot do Codespaces).

4.  **Entrega:**
    * A entrega será validada pelo **último commit** feito antes do horário limite.
    * Não esqueça de fazer o `git add .`, `git commit -m "COMENTARIO"` e `git push` das suas alterações.
    * Copie a URL do seu repositório (Ex: `github.com/joao/prova1-reposicao-web-joao`).
    * Envie este link pela tarefa no **SUAP**.

---

## 📝 Parte 1: Teoria e Conceitos (1,0 Ponto)

*Abra o arquivo `RESPOSTAS.md` na raiz do projeto e responda às questões abaixo:*

**Questão 1 (CSS Flexbox):**
* **Pergunta (0,3 pt):** Em um container com `display: flex`, qual a diferença entre `justify-content` e `align-items`? O que muda no comportamento dessas duas propriedades quando aplicamos `flex-direction: column`?

**Questão 2 (Formulários e Eventos):**
* **Pergunta (0,3 pt):** Ao tratar o envio de um formulário com JavaScript: (a) o que o navegador faz por padrão quando o formulário é enviado, e por que chamamos `e.preventDefault()` no listener de `submit`? (b) Se um campo `<input type="number">` contém `10`, por que a expressão `campo.value + 1` resulta em `"101"` em vez de `11`, e como corrigir?

**Questão 3 (Props e Estado no React):**
* **Pergunta (0,4 pt):** Qual a diferença entre **props** e **estado** em um componente React? Um componente filho pode alterar diretamente uma prop que recebeu? Como o filho avisa o componente pai que o usuário clicou em um botão?

---

## 🛠️ Parte 2: HTML, CSS e JavaScript (3,0 Pontos)

**Instruções:**
Dentro da pasta `public` do projeto já existe a pasta `simulador-parcelamento`. Crie nela os arquivos `index.html`, `style.css` e `script.js`.

**Enunciado da Questão:**
Crie um simulador de parcelamento para uma loja. O usuário informa o valor da compra, o número de parcelas e a taxa de juros, e a página mostra os juros, o total a pagar e o valor de cada parcela.

**Requisitos:**

1.  **HTML (`index.html`) (1,25 pt):**
    * Monte a estrutura semântica: `<header>` com o título `<h1>`, `<main>` com o formulário e `<footer>`. Importe `style.css`, e coloque `script.js` no final do `<body>`.
    * Crie um `<form id="form-parcelamento">` com: um campo numérico `#valor` (aceitando centavos), um campo numérico `#parcelas` e um `<select id="taxa">` com as opções Sem juros (`0`), 2% ao mês (`2`) e 5% ao mês (`5`). Cada campo deve ter seu `<label>`. Inclua um botão de envio, um `<p id="erro">` e um `<p id="resultado">`.
    * **Dica:** para o campo de juros, use o `<select>` abaixo. Cada `<option>` é uma escolha da lista; o `value` é o que o JavaScript lê com `.value`, como em um `<input>`, e o texto entre as tags é o que o usuário vê.

    ```html
    <select id="taxa">
      <option value="0">Sem juros</option>
      <option value="2">2% ao mês</option>
      <option value="5">5% ao mês</option>
    </select>
    ```

2.  **CSS (`style.css`) (0,5 pt):**
    * Centralize o conteúdo com Flexbox, em coluna, com largura máxima de `450px`.
    * O botão de envio muda de cor ao passar o mouse (`:hover`).

3.  **JavaScript (`script.js`) (1,25 pts):**
    * Trate o evento `submit` do formulário sem recarregar a página e leia os três valores convertendo-os para número.
    * **Validação:** se o valor da compra estiver vazio ou for ≤ 0, ou se o número de parcelas não for um inteiro entre 1 e 12, mostre uma mensagem em `#erro` (**sem** `alert`), limpe `#resultado` e não calcule nada.
    * Escreva uma função `calcularParcelamento(valor, parcelas, taxa)` que devolve um objeto `{ juros, total, valorParcela }`, usando juros simples:
        * `juros = valor × (taxa ÷ 100) × parcelas`
        * `total = valor + juros`
        * `valorParcela = total ÷ parcelas`
    * Ao chamar a função, obtenha os três valores por **desestruturação**.
    * Mostre em `#resultado`, com template literal e duas casas decimais, no formato do exemplo (R$ 500,00 em 5 parcelas com 2% ao mês): `Juros: R$ 50,00 - Total: R$ 550,00 - Parcela: R$ 110,00`.

---

## 🚀 Parte 3: React e Next.js (4,0 Pontos)

*Objetivo: Criar a página de inscrições da "Semana de Computação", em que o aluno pode se inscrever em até **2 oficinas**, utilizando componentes, props, CSS Modules e estado.*

**Arquivos de Trabalho:**
* `src/app/page.js` (Lógica principal)
* `src/app/page.module.css` (Estilos da página)
* `src/app/layout.js` (Layout compartilhado)
* `src/app/informacoes/page.js` (Nova página)
* `src/components/Navbar.js` (Novo componente)
* `src/components/CardOficina.js` e `src/components/CardOficina.module.css` (Novo componente)

**Cenário:**
Copie e cole a seguinte lista de dados dentro do seu arquivo `page.js` (antes da função principal):

```javascript
const oficinas = [
  { id: 1, titulo: "Git e GitHub na Prática", instrutor: "Ana Beatriz Souza", horario: "Seg 14h", encerrada: false },
  { id: 2, titulo: "Introdução ao Docker", instrutor: "Carlos Eduardo Lima", horario: "Ter 09h", encerrada: true },
  { id: 3, titulo: "APIs REST com Node.js", instrutor: "Fernanda Alves", horario: "Qua 14h", encerrada: false },
  { id: 4, titulo: "Acessibilidade na Web", instrutor: "Rafael Costa", horario: "Qui 10h", encerrada: false },
  { id: 5, titulo: "Testes com Jest", instrutor: "Juliana Rocha", horario: "Sex 15h", encerrada: false },
];
```

> ⚠️ **Atenção:** o array `oficinas` é **somente leitura**. Em nenhum momento ele deve ser alterado: não adicione, remova ou edite oficinas nele, nem mude o campo `encerrada`. Inscrever e cancelar mexem **apenas** no estado `inscricoes`, adicionando ou removendo oficinas dele. Para saber se o aluno está inscrito em uma oficina, verifique se o `id` dela está em `inscricoes`.

**Requisitos da Implementação:**

1.  **Navegação (0,5 pt):**
    * Crie o componente `<Navbar />` com `<Link>` do Next.js para Início (`/`) e Informações (`/informacoes`).
    * Crie a página `/informacoes` com um parágrafo simples.
    * Coloque a `<Navbar />` no `layout.js`, para que apareça nas duas páginas.

2.  **Componente com Props (0,5 pt):**
    * Crie o componente `<CardOficina />` no arquivo `src/components/CardOficina.js`. Ele recebe estas props:

    | Prop | Tipo | O que é |
    | --- | --- | --- |
    | `oficina` | objeto | Um item do array `oficinas` |
    | `inscrito` | booleano | `true` se o aluno já está inscrito nessa oficina |
    | `limiteAtingido` | booleano | `true` se já existem 2 inscrições |
    | `onInscrever` | função | Chamada com a oficina quando o usuário clica em "Inscrever-se" |

    * Na página, o uso fica assim: `<CardOficina oficina={...} inscrito={...} limiteAtingido={...} onInscrever={...} />`.
    * O card é um `<article>` com, de cima para baixo: o **título** em `<h3>`, o **instrutor** em `<p>`, o **horário** em `<p>` e, por último, a **área de ação** (botão ou texto), descrita no item 5.

    ```
    ┌─────────────────────────────┐
    │ Git e GitHub na Prática     │  ← <h3> título
    │ Ana Beatriz Souza           │  ← <p> instrutor
    │ Seg 14h                     │  ← <p> horário
    │ [ Inscrever-se ]            │  ← área de ação
    └─────────────────────────────┘
    ```

3.  **Renderização de Listas e CSS Modules (1,0 pt):**
    * Renderize os cards com `.map()`, aplicando a propriedade `key`.
    * Com CSS Modules, use `display: flex` e `flex-wrap: wrap` no container e estilize os cards.

4.  **Gerenciamento de Estado (1,0 pt):**
    * Crie com `useState` um array `inscricoes` com as oficinas em que o aluno se inscreveu.
    * Inscrever acrescenta a oficina utilizando o operador spread (`...`); o botão "Cancelar" remove com `filter`.
    * **Não** use `push`, `splice` ou atribuição direta no estado.
    * A página fica nesta ordem, de cima para baixo: o título `<h1>Semana de Computação</h1>`; a área de inscrições, com o contador `Inscrições (N/2)` em `<h2>` e uma `<ul>` em que cada item mostra o título e o horário da oficina (ex.: `Git e GitHub na Prática (Seg 14h)`) e um botão "Cancelar"; e, por último, a grade de cards.

5.  **Renderização Condicional (1,0 pt):**
    * A área de ação do card (última linha) mostra **apenas uma** destas opções, conferidas nesta ordem:

    | Situação da oficina | O que aparece na área de ação |
    | --- | --- |
    | `encerrada` é `true` | O texto `<p>Inscrições encerradas</p>`, sem botão |
    | Aberta e o aluno já está inscrito | O texto `<p>Inscrito</p>`, sem botão |
    | Aberta e o aluno não está inscrito | O botão `<button>Inscrever-se</button>`, que chama `onInscrever(oficina)` ao ser clicado |

    * Quando houver 2 inscrições, os botões "Inscrever-se" ficam **desabilitados** (atributo `disabled`) e a mensagem `<p>Limite de 2 oficinas atingido</p>` aparece na área de inscrições, logo abaixo do contador (não dentro dos cards).
    * **Dica:** use o operador ternário (`condicao ? verdadeiro : falso`) para escolher o que mostrar.

---
**Boa Prova!**
