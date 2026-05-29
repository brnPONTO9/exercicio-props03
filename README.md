# Lista 03 de Exercícios de ReactJS - Components, Props e Componentes Reutilizáveis

## Objetivo

Praticar conceitos avançados de componentização, reutilização de código, renderização dinâmica e composição de interfaces utilizando ReactJS.

---

## Exercício 21 - Componente com Children

Crie um componente chamado **Card** que utilize `props.children` para renderizar qualquer conteúdo passado entre suas tags.

### Exemplo

```jsx
<Card>
  <h2>Título do Card</h2>
  <p>Conteúdo do card.</p>
</Card>
```

### Estrutura Esperada

```html
<div class="card">
  <h2>Título do Card</h2>
  <p>Conteúdo do card.</p>
</div>
```

---

## Exercício 22 - Componente ListaProdutos

Crie um componente chamado **ListaProdutos** que receba uma lista de produtos via props e renderize vários componentes **CardProduto**.

### Exemplo

```jsx
<ListaProdutos
  produtos={[
    {
      nome: "Notebook",
      preco: 3500,
      descricao: "Notebook para desenvolvimento"
    },
    {
      nome: "Mouse",
      preco: 120,
      descricao: "Mouse sem fio"
    }
  ]}
/>
```

### Conceito Trabalhado

* Renderização de listas utilizando `map()`
* Reutilização de componentes

---

## Exercício 23 - Componente BotaoCustomizado

Crie um componente chamado **BotaoCustomizado** que receba as props:

* `texto`
* `cor`
* `tamanho`

O botão deve aplicar estilos dinamicamente conforme os valores recebidos.

### Exemplo

```jsx
<BotaoCustomizado
  texto="Salvar"
  cor="green"
  tamanho="18px"
/>
```

### Resultado Esperado

Um botão com:

* Texto "Salvar"
* Cor verde
* Fonte com tamanho 18px

---

## Exercício 24 - Componente Alerta

Crie um componente chamado **Alerta** que receba uma prop chamada `tipo`.

Tipos possíveis:

* sucesso
* erro
* aviso

Cada tipo deve exibir estilos diferentes.

### Exemplo

```jsx
<Alerta
  tipo="sucesso"
  mensagem="Operação realizada com sucesso!"
/>
```

### Sugestão

| Tipo    | Cor      |
| ------- | -------- |
| sucesso | Verde    |
| erro    | Vermelho |
| aviso   | Amarelo  |

---

## Exercício 25 - Componente TabelaGenerica

Crie um componente chamado **TabelaGenerica** que receba:

* `colunas`
* `dados`

e renderize qualquer tabela dinamicamente.

### Exemplo

```jsx
<TabelaGenerica
  colunas={["Nome", "Idade"]}
  dados={[
    {
      Nome: "João",
      Idade: 20
    },
    {
      Nome: "Maria",
      Idade: 25
    }
  ]}
/>
```

### Estrutura Esperada

```html
<table>
  <thead>
    ...
  </thead>

  <tbody>
    ...
  </tbody>
</table>
```

### Conceitos Trabalhados

* Componentes genéricos
* Renderização dinâmica
* Arrays e objetos

---

## Exercício 26 - Componente Modal

Crie um componente reutilizável chamado **Modal** que receba:

* `titulo`
* `conteudo`
* `rodape`

### Exemplo

```jsx
<Modal
  titulo="Confirmação"
  conteudo="Deseja realmente excluir este item?"
  rodape="Cancelar | Confirmar"
/>
```

### Estrutura Esperada

```html
<div class="modal">
  <header>
    Confirmação
  </header>

  <main>
    Deseja realmente excluir este item?
  </main>

  <footer>
    Cancelar | Confirmar
  </footer>
</div>
```

---

## Exercício 27 - Componente Dashboard

Crie um componente chamado **Dashboard** utilizando vários componentes menores.

### Sugestão

Utilize:

* Header
* Card
* Estatistica
* ListaUsuarios
* Rodape

### Objetivo

Treinar a comunicação e organização entre componentes.

### Exemplo

```jsx
<Dashboard />
```

---

## Exercício 28 - Componente Formulario

Crie um componente chamado **Formulario** que receba:

* `titulo`
* `campos` (array)

e renderize os inputs dinamicamente.

### Exemplo

```jsx
<Formulario
  titulo="Cadastro"
  campos={[
    "Nome",
    "Email",
    "Senha"
  ]}
/>
```

### Estrutura Esperada

```html
<form>
  <input placeholder="Nome" />
  <input placeholder="Email" />
  <input placeholder="Senha" />
</form>
```

---

## Exercício 29 - Componente ListaFiltrada

Crie um componente chamado **ListaFiltrada** que receba:

* uma lista de dados
* um critério de filtragem

e exiba apenas os elementos que atendam ao critério informado.

### Exemplo

```jsx
<ListaFiltrada
  lista={[1, 2, 3, 4, 5, 6]}
  criterio={(item) => item > 3}
/>
```

### Resultado Esperado

```text
4
5
6
```

### Conceitos Trabalhados

* Funções como props
* Método `filter()`
* Renderização dinâmica

---

## Exercício 30 - Componente PaginaDinamica

Crie um componente chamado **PaginaDinamica** que monte uma página completa apenas com informações recebidas via props.

### Exemplo

```jsx
<PaginaDinamica
  titulo="Minha Página"
  subtitulo="Bem-vindo ao sistema"
  conteudo="Este conteúdo foi carregado dinamicamente."
  rodape="© 2026"
/>
```

### Estrutura Esperada

```html
<div>
  <header>
    Minha Página
  </header>

  <main>
    <h2>Bem-vindo ao sistema</h2>

    <p>
      Este conteúdo foi carregado dinamicamente.
    </p>
  </main>

  <footer>
    © 2026
  </footer>
</div>
```

---

## Entrega

* Criar todos os componentes em arquivos separados.
* Organizar os componentes dentro da pasta `components`.
* Utilizar Props em todos os componentes.
* Demonstrar o funcionamento de todos os exercícios no `App.jsx`.
* Utilizar renderização dinâmica sempre que possível.

## Conceitos Trabalhados

* Props avançadas
* Props Children
* Componentes reutilizáveis
* Componentes genéricos
* Estilos dinâmicos
* Funções como Props
* Renderização Condicional
* Renderização de Listas
* Composição de Componentes
* Arquitetura de Interfaces React
* Organização de Projetos React
