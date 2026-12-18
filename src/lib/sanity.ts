import {createClient} from 'next-sanity'
import {apiVersion, dataset, projectId} from '@/sanity/env'

/** Read-only client. The dataset is public: no token here. */
export const client = createClient({projectId, dataset, apiVersion, useCdn: true, perspective: 'published'})

/** How often (seconds) the site re-reads content from Sanity. */
export const REVALIDATE_SECONDS = 300

/**
 * Reads from Sanity. If Sanity does not answer it returns `fallback`,
 * so the page still renders and refreshes on the next round.
 */
export async function fetchSanity<T>(query: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  try {
    const data = await client.fetch<T>(query, params, {next: {revalidate: REVALIDATE_SECONDS}})
    return data ?? fallback
  } catch (error) {
    console.error('Sanity is not responding:', error instanceof Error ? error.message : error)
    return fallback
  }
}
