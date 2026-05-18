# Simple To-Do List (React + TypeScript + AsyncStorage wrapper)

Projeto didático que reproduz uma simples lista de tarefas conforme as telas enviadas.

Principais pontos:
- Linguagem: TypeScript
- Biblioteca: React
- Armazenamento: `AsyncStorage` (wrapper usando `localStorage` no navegador)

Instalação
1. Instale dependências:

```bash
npm install
```

2. Rode em modo desenvolvimento:

```bash
npm run dev
```

Estrutura principal
- `src/componentes/` - componentes reutilizáveis
- `src/paginas/` - páginas (ex.: `Home.tsx`)
- `src/servicos/` - wrapper `AsyncStorage`
- `src/tipos/` - tipos TypeScript
- `src/estilos/` - CSS global
- `App.tsx` - ponto de entrada da aplicação

Observações
- A API `AsyncStorage` usada aqui é apenas um wrapper assíncrono sobre o `localStorage` para facilitar entendimento e compatibilidade com projetos web.
- Todo o código e textos estão em português, com comentários explicativos.
