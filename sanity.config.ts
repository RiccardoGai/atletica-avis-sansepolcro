import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './src/sanity/schemaTypes'
import {structure} from './src/sanity/structure'
import {apiVersion, dataset, projectId} from './src/sanity/env'

// Documenti che esistono una sola volta e non si possono creare dal menu "Nuovo".
const singletons = ['impostazioniSito', 'alboDoroGranPrix']

export default defineConfig({
  name: 'default',
  title: 'Atletica Avis Sansepolcro',
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [structureTool({structure}), visionTool({defaultApiVersion: apiVersion})],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter(({schemaType}) => !singletons.includes(schemaType)),
      {
        id: 'granPrixAtleta-stagione',
        title: 'Scheda atleta della stagione',
        schemaType: 'granPrixAtleta',
        parameters: [{name: 'stagioneId', type: 'string'}],
        value: ({stagioneId}: {stagioneId: string}) => ({stagione: {_type: 'reference', _ref: stagioneId}}),
      },
    ],
  },
  document: {
    actions: (input, context) =>
      singletons.includes(context.schemaType)
        ? input.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
