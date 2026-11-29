import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from './sdk'
import { i18n } from './i18n'

export const uiPort = 8080
export const resourcePort = 8081
export const home = sdk.Mounts.of().mountVolume({
  volumeId: 'main',
  subpath: null,
  mountpoint: '/kolibri',
  readonly: false,
})
const selected = FileHelper.json(
  { base: sdk.volumes.main, subpath: 'startos-settings.json' },
  z.object({ resourceUrl: z.string().optional() }),
)
export const resourceUrl = sdk.setupPrimaryUrl({
  id: 'set-resource-url',
  hostId: 'resources',
  interfaceId: 'resources',
  metadata: {
    name: i18n('Set resource address'),
    description: i18n(
      'Choose an address learners can reach for interactive resources.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  field: { name: 'URL', description: null },
  get: selected.read((s) => s.resourceUrl),
  set: (effects, url) => selected.merge(effects, { resourceUrl: url }),
})
