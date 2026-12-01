import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'

import { type Language, toLanguage } from '@/i18n/languages'

import { en } from './content/en'
import { ja } from './content/ja'
import { vi } from './content/vi'
import type { LegalBlock, LegalDocumentKind, LegalDocuments } from './types'

const DOCUMENTS: Record<Language, LegalDocuments> = { en, ja, vi }

/** A legal page (terms or privacy) in the reader's language. */
export function LegalDocumentView({ kind }: { kind: LegalDocumentKind }) {
  const { t, i18n } = useTranslation()
  const { hash } = useLocation()
  const language = toLanguage(i18n.resolvedLanguage)
  const document = DOCUMENTS[language][kind]
  const updated = new Intl.DateTimeFormat(language, {
    dateStyle: 'long',
  }).format(new Date(`${document.updated}T00:00:00`))

  // A link from another page, such as /privacy#storage, opens at its section.
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    if (id) window.document.getElementById(id)?.scrollIntoView()
  }, [hash])

  return (
    <main>
      <article>
        <header>
          <h1>{document.title}</h1>
          <p>
            {t('legal.updated')}{' '}
            <time dateTime={document.updated}>{updated}</time>
          </p>
        </header>
        <section aria-labelledby="legal-summary">
          <h2 id="legal-summary">{t('legal.summary')}</h2>
          <ul>
            {document.summary.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
        <nav aria-labelledby="legal-contents">
          <h2 id="legal-contents">{t('legal.contents')}</h2>
          <ol>
            {document.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.heading}</a>
              </li>
            ))}
          </ol>
        </nav>
        {document.sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id}>{section.heading}</h2>
            {section.body.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </section>
        ))}
      </article>
    </main>
  )
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') {
    return <p>{block}</p>
  }

  return (
    <ul>
      {block.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
