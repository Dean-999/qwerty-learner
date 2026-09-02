import type { Word } from '@/typings'

export async function wordListFetcher(url: string): Promise<Word[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}${url.replace(/^\.?\//, '')}`)
  const words: Word[] = await response.json()
  return words
}
