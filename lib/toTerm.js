function toTerm (value, { factory }) {
  if (value === null) {
    return null
  }

  if (value === undefined) {
    return undefined
  }

  if (typeof value === 'string') {
    return factory.literal(value)
  }

  if (value.constructor.name === 'URL') {
    return factory.namedNode(value.toString())
  }

  if (value.termType) {
    return value
  }

  const term = value.term

  if (term !== undefined) {
    return term
  }

  // Optional feature: requires the factory of rdf-datatypes/Factory.js in the environment.
  // Other values, like numbers, booleans and dates, are converted with factory.literals.
  // Iterables are skipped, they are lists of terms.
  if (!value[Symbol.iterator]) {
    const literal = factory?.literals?.fromValue(value)

    if (literal) {
      return literal
    }
  }

  throw new Error(`can't convert ${value.toString()} to a Term object`)
}

export default toTerm
