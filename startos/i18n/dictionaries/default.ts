export const DEFAULT_LANG = 'en_US'

const dict = {
  'Set resource address': 0,
  'Choose an address learners can reach for interactive resources.': 1,
  'Open the classroom.': 2,
  'Interactive resources': 3,
  'Serves embedded learning materials on a separate origin.': 4,
  'The classroom is ready.': 5,
  'Waiting for the classroom.': 6,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
