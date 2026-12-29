import { strictEqual, throws } from 'assert'
import { describe, it } from 'mocha'
import toTerm from '../lib/toTerm.js'
import factory from './support/factory.js'
import literalsFactory from './support/literalsFactory.js'
import * as ns from './support/namespaces.js'

describe('toTerm', () => {
  it('should be a function', () => {
    strictEqual(typeof toTerm, 'function')
  })

  it('should return null if null is given', () => {
    strictEqual(toTerm(null, { factory }), null)
  })

  it('should return undefined if undefined is given', () => {
    strictEqual(toTerm(undefined, { factory }), undefined)
  })

  it('should create a Literal if a string is given', () => {
    strictEqual(factory.literal('test').equals(toTerm('test', { factory })), true)
  })

  it('should create a NamedNode if a URL is given', () => {
    strictEqual(ns.ex.start.equals(toTerm(new URL(ns.ex.start.value), { factory })), true)
  })

  it('should return the given term', () => {
    const term = ns.ex.start

    strictEqual(toTerm(term, { factory }), term)
  })

  it('should return term of a ptr object', () => {
    const ptr = { term: ns.ex.start }

    strictEqual(toTerm(ptr, { factory }), ptr.term)
  })

  it('should return null if the term of a ptr object is null', () => {
    strictEqual(toTerm({ term: null }, { factory }), null)
  })

  it('should create a Literal if a JavaScript value is given and the factory supports literals', () => {
    const values = [
      [0, factory.literal('0', ns.xsd.integer)],
      [1, factory.literal('1', ns.xsd.integer)],
      [1.5, factory.literal('1.5E0', ns.xsd.double)],
      [2n, factory.literal('2', ns.xsd.integer)],
      [false, factory.literal('false', ns.xsd.boolean)],
      [new Date(0), factory.literal('1970-01-01T00:00:00Z', ns.xsd.dateTime)]
    ]

    for (const [value, expected] of values) {
      strictEqual(expected.equals(toTerm(value, { factory: literalsFactory })), true)
    }
  })

  it('should not validate strings if the factory supports literals', () => {
    const term = factory.literal('a\u0000')

    strictEqual(term.equals(toTerm(term.value, { factory: literalsFactory })), true)
  })

  it('should throw an error if the object can\'t be converted to a term', () => {
    throws(() => {
      toTerm(/.*/, { factory })
    }, /can't convert/)
  })

  it('should throw an error if a JavaScript value is given and the factory doesn\'t support literals', () => {
    throws(() => {
      toTerm(1, { factory })
    }, /can't convert/)
  })

  it('should throw an error if a JavaScript value is given without a factory', () => {
    throws(() => {
      toTerm(1, {})
    }, /can't convert/)
  })

  it('should throw an error if the factory supports literals but can\'t convert the value', () => {
    throws(() => {
      toTerm({}, { factory: literalsFactory })
    }, /can't convert/)

    throws(() => {
      toTerm(new Date('invalid'), { factory: literalsFactory })
    }, /can't convert/)
  })

  it('should throw an error if an iterable is given, even if the factory could convert it', () => {
    const factory = { literals: { fromValue: () => ns.ex.end } }

    throws(() => {
      toTerm([], { factory })
    }, /can't convert/)
  })
})
