/** A paragraph, or a bulleted list when it is an array. */
export type LegalBlock = string | string[]

export type LegalSection = {
  /** Stable across languages, used as the in-page anchor. */
  id: string
  heading: string
  body: LegalBlock[]
}

export type LegalDocument = {
  title: string
  /** ISO date the text last changed. */
  updated: string
  /** The short first layer: the points most people need. */
  summary: string[]
  sections: LegalSection[]
}

export type LegalDocuments = {
  terms: LegalDocument
  privacy: LegalDocument
}

export type LegalDocumentKind = keyof LegalDocuments
