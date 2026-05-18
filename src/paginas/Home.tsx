import React, { useEffect, useState } from 'react'
import { Tarefa } from '../tipos'
import { AsyncStorage } from '../servicos/asyncStorage'
import BarraLateral from '../componentes/BarraLateral'
import InputTarefa from '../componentes/InputTarefa'
import ListaTarefas from '../componentes/ListaTarefas'

const CHAVE_TAREFAS = 'tarefas_v1'

export default function Home() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [pagina, setPagina] = useState<'tarefas' | 'configuracoes'>('tarefas')
  const [mostraDica, setMostraDica] = useState(false)

  // Carrega tarefas do AsyncStorage (localStorage wrapper)
  useEffect(() => {
    ;(async () => {
      const raw = await AsyncStorage.getItem(CHAVE_TAREFAS)
      if (raw) {
        try {
          setTarefas(JSON.parse(raw))
        } catch {
          setTarefas([])
        }
      }
    })()
  }, [])

  // Salva tarefas sempre que mudam
  useEffect(() => {
    AsyncStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas))
  }, [tarefas])

  function adicionarTarefa(titulo: string) {
    if (!titulo.trim()) return
    const nova: Tarefa = {
      id: Date.now().toString(),
      titulo: titulo.trim(),
      concluida: false
    }
    setTarefas(prev => [nova, ...prev])
  }

  function alternarConcluida(id: string) {
    setTarefas(prev => prev.map(t => (t.id === id ? { ...t, concluida: !t.concluida } : t)))
  }

  function removerTarefa(id: string) {
    setTarefas(prev => prev.filter(t => t.id !== id))
  }

  function contarConcluidas() {
    return tarefas.filter(t => t.concluida).length
  }

  return (
    <div className="app-root">
      <BarraLateral paginaAtual={pagina} onSelecionarPagina={setPagina} />
      <main className="conteudo">
        <h1 className="titulo">Minhas Tarefas</h1>

        {pagina === 'tarefas' ? (
          <>
            <InputTarefa onAdicionar={adicionarTarefa} />
            <div className="filtros">
              <span>{tarefas.length} tarefa(s)</span>
              <span>{contarConcluidas()} concluída(s)</span>
            </div>
            <ListaTarefas tarefas={tarefas} onToggle={alternarConcluida} onRemover={removerTarefa} />
          </>
        ) : (
          <section className="painel-configuracoes">
            <p className="config-texto">
              Aqui você pode ver informações sobre o funcionamento da lista de tarefas e testar uma ação simples.
            </p>
            <button type="button" className="btn-secundario" onClick={() => setMostraDica(prev => !prev)}>
              {mostraDica ? 'Esconder dica' : 'Mostrar dica'}
            </button>
            {mostraDica && (
              <div className="dica-card">
                <p>As tarefas são guardadas automaticamente no armazenamento local do navegador.</p>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  )
}
