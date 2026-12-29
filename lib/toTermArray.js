import isList from './isList.js'
import toTerm from './toTerm.js'

function toTermArray (values, { factory }) {
  values = isList(values) ? [...values] : [values]

  return values.map(value => toTerm(value, { factory }))
}

export default toTermArray
