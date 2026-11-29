import { sdk } from '../sdk'
import { resourceUrl } from '../utils'

export const actions = sdk.Actions.of().addAction(resourceUrl.action)
