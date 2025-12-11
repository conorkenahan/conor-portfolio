import { type SchemaTypeDefinition } from 'sanity'
import music from './schemaTypes/music'
import project from './schemaTypes/project'
import photo from './schemaTypes/photo'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [music, project, photo],
}