import React from 'react'
import { Tarefa } from '../tipos'

type Props = {
  tarefa: Tarefa
  onToggle: (id: string) => void
  onRemover: (id: string) => void
}

export default function ItemTarefa({ tarefa, onToggle, onRemover }: Props) {
  return (
    <li className={`item-tarefa ${tarefa.concluida ? 'concluida' : ''}`}>
      <label>
        <input type="checkbox" checked={tarefa.concluida} onChange={() => onToggle(tarefa.id)} />
        <span className="titulo">{tarefa.titulo}</span>
      </label>
      <div className="acoes">
        <button className="btn-padrao" onClick={() => onRemover(tarefa.id)} aria-label="Remover">
          🗑️
        </button>
      </div>
    </li>
  )
}
