import React, { useState } from 'react'

type Props = {
  onAdicionar: (titulo: string) => void
}

export default function InputTarefa({ onAdicionar }: Props) {
  const [valor, setValor] = useState('')

  function handleAdd() {
    onAdicionar(valor)
    setValor('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="input-tarefa">
      <input
        placeholder="Digite sua tarefa aqui..."
        value={valor}
        onChange={e => setValor(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button type="button" onClick={handleAdd} className="btn-adicionar">
        + Adicionar
      </button>
    </div>
  )
}
