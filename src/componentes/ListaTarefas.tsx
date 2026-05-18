import React from 'react'
import { Tarefa } from '../tipos'
import ItemTarefa from './ItemTarefa'

type Props = {
  tarefas: Tarefa[]
  onToggle: (id: string) => void
  onRemover: (id: string) => void
}

export default function ListaTarefas({ tarefas, onToggle, onRemover }: Props) {
  if (tarefas.length === 0) {
    return (
      <div className="vazio">
        <div className="ilustracao">🎯</div>
        <p className="mensagem">Vazio como minha motivação na segunda-feira 😅. Vamos começar a adicionar tarefas!</p>
      </div>
    )
  }

  return (
    <ul className="lista-tarefas">
      {tarefas.map(t => (
        <ItemTarefa key={t.id} tarefa={t} onToggle={onToggle} onRemover={onRemover} />
      ))}
    </ul>
  )
}
