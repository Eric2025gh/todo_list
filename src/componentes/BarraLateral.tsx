import React from 'react'

type Props = {
  paginaAtual: 'tarefas' | 'configuracoes'
  onSelecionarPagina: (pagina: 'tarefas' | 'configuracoes') => void
}

export default function BarraLateral({ paginaAtual, onSelecionarPagina }: Props) {
  return (
    <aside className="barra">
      <div className="menu-icone" onClick={() => onSelecionarPagina('tarefas')} role="button" tabIndex={0} aria-label="Ir para tarefas">
        ☰
      </div>
      <div className="perfil">
        <div className="avatar">JD</div>
        <div className="info">
          <div className="nome">Joana Silva</div>
          <div className="email">joana@email.com</div>
        </div>
      </div>
      <nav className="nav">
        <button
          className={`nav-item ${paginaAtual === 'tarefas' ? 'ativo' : ''}`}
          type="button"
          onClick={() => onSelecionarPagina('tarefas')}
        >
          Minhas Tarefas
        </button>
        <button
          className={`nav-item ${paginaAtual === 'configuracoes' ? 'ativo' : ''}`}
          type="button"
          onClick={() => onSelecionarPagina('configuracoes')}
        >
          Configurações
        </button>
      </nav>
    </aside>
  )
}
