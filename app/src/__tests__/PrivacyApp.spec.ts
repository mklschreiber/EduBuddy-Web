/*
 * Testing concept (EDU-45, `PrivacyApp.vue`): page-level component test in jsdom. It proves the
 * wiring of the page: one h1, header/main/footer, the language links pointing at the article
 * anchors with matching hreflang/lang, both articles in order, unique heading ids (anchors work)
 * and alt attributes on images. Layout and responsiveness are manual browser checks.
 *
 * EDU-81 (concept D4/D9): the page uses the shared header in its `page` variant (brand link home
 * and theme switch, no language toggle, because both articles are always shown) and the shared
 * footer, whose labels follow the stored or detected language; both articles stay.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import PrivacyApp from '../PrivacyApp.vue'
import { setLocale } from '../composables/useLocale'
import { siteCopy } from '../data/site'
import { installMemoryStorage } from './storageTestUtils'

beforeEach(() => {
  installMemoryStorage()
  setLocale('en')
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('PrivacyApp', () => {
  it('renders exactly one h1 with the bilingual page title', () => {
    const headings = mount(PrivacyApp).findAll('h1')

    expect(headings).toHaveLength(1)
    expect(headings[0]!.text()).toBe('Privacy notice · Datenschutzhinweis')
  })

  it('renders header, main content and footer', () => {
    const wrapper = mount(PrivacyApp)

    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.find('main').exists()).toBe(true)
    expect(wrapper.find('footer').exists()).toBe(true)
  })

  it('links each language to its article with hreflang and lang', () => {
    const links = mount(PrivacyApp).findAll('nav.privacy__languages a')

    expect(
      links.map((a) => [a.text(), a.attributes('href'), a.attributes('hreflang'), a.attributes('lang')]),
    ).toEqual([
      ['English', '#en', 'en', 'en'],
      ['Deutsch', '#de', 'de', 'de'],
    ])
  })

  it('renders the English article before the German one, each with its lang', () => {
    const articles = mount(PrivacyApp).findAll('article')

    expect(articles.map((a) => [a.attributes('id'), a.attributes('lang')])).toEqual([
      ['en', 'en'],
      ['de', 'de'],
    ])
  })

  it('uses unique element ids on the page', () => {
    const ids = mount(PrivacyApp)
      .findAll('[id]')
      .map((el) => el.attributes('id'))

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('gives every image an alt attribute', () => {
    const images = mount(PrivacyApp).findAll('img')

    expect(images.map((img) => img.attributes('alt'))).not.toContain(undefined)
  })

  it('shows the theme switch and a home link, but no language toggle', () => {
    const header = mount(PrivacyApp).get('header')

    expect(header.find('button[role="switch"]').exists()).toBe(true)
    expect(header.find('a.brand').attributes('href')).toBe('/')
    expect(header.find('button.lang').exists()).toBe(false)
  })

  it.each(['de', 'en'] as const)('labels the footer in %s and keeps both articles', (locale) => {
    setLocale(locale)

    const wrapper = mount(PrivacyApp)

    expect(wrapper.get('footer nav').attributes('aria-label')).toBe(siteCopy[locale].footer.label)
    expect(wrapper.findAll('article')).toHaveLength(2)
  })
})
