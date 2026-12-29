import isList from './isList.js'
import toPath from './toPath.js'
import toTermArray from './toTermArray.js'

function toPathArray (values, { dataset, factory, graph }) {
  values = isList(values) ? [...values] : [values]

  return values.flatMap(value => {
    return toTermArray(graph, { factory }).flatMap(graph => {
      return toPath(value, { dataset, factory, graph })
    })
  })
}

export default toPathArray
