import { setupManifest } from '@start9labs/start-sdk'
import { short, long } from './i18n'

export const manifest = setupManifest({
  id: 'kolibri',
  title: 'Kolibri',
  license: 'MIT',
  packageRepo: 'https://github.com/bobodread876/kolibri-startos',
  upstreamRepo: 'https://github.com/learningequality/kolibri',
  marketingUrl: 'https://learningequality.org/kolibri/',
  donationUrl: null,
  description: { short, long },
  volumes: ['main'],
  images: {
    kolibri: { source: { dockerBuild: {} }, arch: ['x86_64', 'aarch64'] },
  },
})
