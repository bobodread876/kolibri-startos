import { sdk } from './sdk'
import { i18n } from './i18n'
import { home, resourceUrl, uiPort, resourcePort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  const url = await resourceUrl.bestUsable(effects).const()
  if (!url)
    throw new Error(
      i18n('Choose an address learners can reach for interactive resources.'),
    )
  const app = sdk.SubContainer.of(
    effects,
    { imageId: 'kolibri' },
    home,
    'kolibri',
  )
  return sdk.Daemons.of(effects)
    .addOneshot('permissions', {
      subcontainer: app,
      exec: { command: ['chown', '1000:1000', '/kolibri'], user: 'root' },
      requires: [],
    })
    .addDaemon('kolibri', {
      subcontainer: app,
      exec: {
        command: [
          'kolibri',
          'start',
          '--foreground',
          '--port',
          String(uiPort),
          '--zip-port',
          String(resourcePort),
        ],
        env: { KOLIBRI_ZIP_CONTENT_ORIGIN: new URL(url).origin },
      },
      ready: {
        display: 'Kolibri',
        gracePeriod: 240000,
        fn: () =>
          sdk.healthCheck.runHealthScript(
            [
              'python',
              '-c',
              "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/api/public/info/', timeout=5).read()",
            ],
            app,
            {
              message: () => i18n('The classroom is ready.'),
              errorMessage: i18n('Waiting for the classroom.'),
            },
          ),
      },
      requires: ['permissions'],
    })
})
