import { strictEqual } from 'assert'
import { describe, it } from 'mocha'
import Grapoi from '../Grapoi.js'
import isList from '../lib/isList.js'
import factory from './support/factory.js'
import * as ns from './support/namespaces.js'

describe('isList', () => {
  it('should be a function', () => {
    strictEqual(typeof isList, 'function')
  })

  it('should return true if an array is given', () => {
    strictEqual(isList([]), true)
    strictEqual(isList([ns.ex.start]), true)
  })

  it('should return true if a Set is given', () => {
    strictEqual(isList(new Set([ns.ex.start])), true)
  })

  it('should return true if a ptr with different terms is given', () => {
    const dataset = factory.dataset()
    const ptr = new Grapoi({ dataset, factory, terms: [ns.ex.start1, ns.ex.start2] })

    strictEqual(isList(ptr), true)
  })

  it('should return false if a ptr with a unique term is given', () => {
    const dataset = factory.dataset()
    const ptr = new Grapoi({ dataset, factory, terms: [ns.ex.start, ns.ex.start] })

    strictEqual(isList(ptr), false)
  })

  it('should return false if a string is given', () => {
    strictEqual(isList(''), false)
    strictEqual(isList('test'), false)
  })

  it('should return false if a Term is given', () => {
    strictEqual(isList(ns.ex.start), false)
  })

  it('should return false if null or undefined is given', () => {
    strictEqual(isList(null), false)
    strictEqual(isList(undefined), false)
  })

  it('should return false if a value that is not iterable is given', () => {
    strictEqual(isList(0), false)
    strictEqual(isList(false), false)
    strictEqual(isList({}), false)
  })
})
