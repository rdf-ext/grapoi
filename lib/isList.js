/**
 * Checks if the value is a list of values.
 * Strings and pointers with a unique term are iterable, but they are single values.
 */
function isList (value) {
  return typeof value !== 'string' && value?.[Symbol.iterator] !== undefined && value.term === undefined
}

export default isList
