# 🛒 Atividade 4 – Arquitetura de Rotas e Segurança com Vue Router + PrimeVue

Projeto desenvolvido para a **Atividade 4 da disciplina**, com foco na criação de uma **Single Page Application (SPA)** utilizando **Vue Router** e componentes da biblioteca **PrimeVue**.

A aplicação simula um **mini e-commerce**, contendo duas áreas principais:

* Área do **Consumidor**
* Área **Administrativa (Admin Dashboard)**

---

# 🚀 Tecnologias Utilizadas

* Vue 3
* Vue Router
* PrimeVue
* PrimeIcons
* TailwindCSS
* Vite

---

# 📂 Estrutura do Projeto

```
src
│
├── components
│   └── AppMenubar.vue
│
├── layouts
│   ├── ConsumerLayout.vue
│   └── AdminLayout.vue
│
├── router
│   └── index.ts
│
├── store
│   └── auth.ts
│
├── views
│   ├── Home.vue
│   ├── ProductDetails.vue
│   ├── Checkout.vue
│   ├── AdminProducts.vue
│   └── AdminReports.vue
│
└── App.vue
```

---

# 🧭 Sistema de Rotas

A aplicação utiliza **Vue Router** para navegação SPA.

## Rotas do Consumidor

```
/ → Home (Vitrine)
/product/:id → Detalhes do Produto
/checkout → Finalização da Compra
```

A rota **/product/:id** utiliza **parâmetro dinâmico** para identificar o produto.

---

## Rotas Administrativas

```
/admin/products → Gestão de Produtos
/admin/reports → Relatórios de Vendas
```

Essas rotas utilizam **Nested Routes** dentro do layout administrativo.

---

# 🧩 Layouts Diferenciados

## ConsumerLayout

Layout utilizado pelos clientes da loja.

Características:

* Menu de navegação
* Breadcrumb de navegação
* Área principal com `<router-view>`
* Navegação com `<router-link>`

---

## AdminLayout

Layout destinado ao painel administrativo.

Características:

* Menu lateral
* Estrutura de dashboard
* Rotas filhas (Nested Routes)

---

# 🔐 Guards de Segurança

Foram implementados **Navigation Guards** utilizando `beforeEach` do Vue Router.

## Guard de Autenticação

A rota **/checkout** exige autenticação.

Se o usuário não estiver autenticado, o acesso é bloqueado e o usuário é redirecionado para a página inicial.

---

## Guard de Autorização (Role)

A rota **/admin** exige que o usuário possua a role:

```
ADMIN
```

Caso contrário, o acesso é negado.

---

# 📊 Área Administrativa

O painel administrativo utiliza o componente **DataTable do PrimeVue** para gerenciamento de produtos.

Funcionalidades:

* Listagem de produtos
* Estrutura preparada para gerenciamento
* Separação entre produtos e relatórios

---

# 🧠 Recursos Implementados

✔ Navegação SPA com Vue Router
✔ Rotas dinâmicas (`/product/:id`)
✔ Layout separado para consumidor e administrador
✔ Navigation Guards
✔ Controle de acesso por role (ADMIN)
✔ DataTable para gestão de produtos
✔ Breadcrumb de navegação
✔ Nested Routes no painel administrativo

---

# 🖥️ Execução do Projeto

Instalar dependências:

```
npm install
```

Executar aplicação:

```
npm run dev
```

A aplicação será iniciada em:

```
http://localhost:5173
```

---

# 📷 Demonstração

## Página Inicial (Vitrine de Produtos)

![Home](docs/home.png)

---

## Detalhes do Produto

![Detalhes](docs/produto.png)

---

## Dashboard Administrativo

![Admin](docs/admin.png)
---

# 👨‍💻 Autor

**Ednardo Pinheiro Peixoto**
