import { type SchemaTypeDefinition } from 'sanity'
import settings from './settings'
import hero from './hero'
import gallery from './gallery'
import about from './about'
import page from './page'
import visionMission from './visionMission'
import catalog from './catalog'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [settings, hero, gallery, about, page, visionMission, catalog],
}
