import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schemaTypes'
import { structure } from './src/sanity/structure'
import { apiVersion, dataset, projectId } from './src/sanity/env'

// Documents that exist only once and cannot be created from the "New" menu.
const singletons = ['impostazioniSito', 'alboDoroGranPrix', 'tesseramento', 'settoreGiovanile', 'paginaSponsor']

export default defineConfig({
  name: 'default',
  title: 'Atletica Avis Sansepolcro',
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter(({ schemaType }) => !singletons.includes(schemaType)),
      {
        id: 'granPrixCard-season',
        title: 'Scheda atleta della stagione',
        schemaType: 'granPrixAtleta',
        parameters: [{ name: 'seasonId', type: 'string' }],
        value: ({ seasonId }: { seasonId: string }) => ({ stagione: { _type: 'reference', _ref: seasonId } }),
      },
    ],
  },
  document: {
    actions: (input, context) =>
      singletons.includes(context.schemaType)
        ? input.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
