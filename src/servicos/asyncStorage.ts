// Wrapper simples para AsyncStorage (web) usando localStorage de forma assíncrona
// Isso permite usar uma API async semelhante ao AsyncStorage do React Native.
export const AsyncStorage = {
  async getItem(chave: string): Promise<string | null> {
    return Promise.resolve(localStorage.getItem(chave))
  },
  async setItem(chave: string, valor: string): Promise<void> {
    localStorage.setItem(chave, valor)
    return Promise.resolve()
  },
  async removeItem(chave: string): Promise<void> {
    localStorage.removeItem(chave)
    return Promise.resolve()
  }
}
