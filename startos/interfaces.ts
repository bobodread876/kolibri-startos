import { sdk } from './sdk'
import { i18n } from './i18n'
import { uiPort, resourcePort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const web = await sdk.MultiHost.of(effects, 'web').bindPort(uiPort, {
    protocol: 'http',
  })
  const resources = await sdk.MultiHost.of(effects, 'resources').bindPort(
    resourcePort,
    { protocol: 'http' },
  )
  const common = {
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  }
  return [
    await web.export([
      sdk.createInterface(effects, {
        ...common,
        id: 'web',
        name: 'Kolibri',
        description: i18n('Open the classroom.'),
        type: 'ui',
      }),
    ]),
    await resources.export([
      sdk.createInterface(effects, {
        ...common,
        id: 'resources',
        name: i18n('Interactive resources'),
        description: i18n(
          'Serves embedded learning materials on a separate origin.',
        ),
        type: 'api',
      }),
    ]),
  ]
})
