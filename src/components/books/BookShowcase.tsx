import type { ReactNode } from 'react'
import { bookCategories, books, collectionCategories, type BookCollection } from '../../content/books'
import { Section, SectionHeading } from '../ui/Section'
import { BookCard, type BookCardVariant } from './BookCard'

type BookShowcaseProps = {
  id: string
  collection: BookCollection
  eyebrow: string
  title: ReactNode
  intro: string
  /** sun: yellow section, white cards (default). white: white section, yellow cards. */
  variant?: Exclude<BookCardVariant, 'red' | 'black'>
  /** shelves: one headed grid per category (default). grid: every book in one continuous grid, no category headings. */
  layout?: 'shelves' | 'grid'
}

/** Four columns from 1280px; below that, two roomier columns, then one. */
const gridClassName = 'grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-x-12 xl:gap-y-16'

/**
 * A showcase of one book collection, either grouped by category or as one
 * continuous grid in category order. The last row holds whatever books remain.
 */
export function BookShowcase({ id, collection, eyebrow, title, intro, variant = 'sun', layout = 'shelves' }: BookShowcaseProps) {
  const titleId = `${id}-title`
  const shelves = collectionCategories[collection].map((key) => ({
    key,
    shelf: books.filter((book) => book.collection === collection && book.category === key),
  }))

  return (
    <Section id={id} tone={variant} labelledBy={titleId} wide>
      <SectionHeading
        id={titleId}
        eyebrow={eyebrow}
        eyebrowClassName={variant === 'sun' ? 'text-ink' : undefined}
        title={title}
        intro={intro}
      />

      {layout === 'grid' ? (
        <ul className={`mt-16 lg:mt-20 ${gridClassName}`}>
          {shelves.flatMap(({ shelf }) => shelf).map((book) => (
            <BookCard key={book.slug} book={book} variant={variant} headingLevel="h3" />
          ))}
        </ul>
      ) : (
        shelves.map(({ key, shelf }) => {
          const category = bookCategories[key]
          const headingId = `${id}-${key}`

          return (
            <section key={key} aria-labelledby={headingId} className="mt-20 lg:mt-28">
              <div className="max-w-2xl border-t-2 border-ink pt-6">
                <h3 id={headingId} className="text-display text-[clamp(1.75rem,1.4rem+1.2vw,2.4rem)] leading-tight">
                  {category.label}
                </h3>
                <p className="mt-3 text-lg leading-relaxed">{category.intro}</p>
              </div>

              <ul className={`mt-10 ${gridClassName}`}>
                {shelf.map((book) => (
                  <BookCard key={book.slug} book={book} variant={variant} />
                ))}
              </ul>
            </section>
          )
        })
      )}
    </Section>
  )
}
