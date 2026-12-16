import { eq } from 'drizzle-orm'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { deleteFilm } from '@/app/actions'
import FilmMeta from '@/components/FilmMeta'
import { db } from '@/db'
import { films } from '@/db/schema'

type FilmPageProps = {
  params: Promise<{ id: string }>
}

export default async function FilmPage({ params }: FilmPageProps) {
  await connection()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const [film] = await db.select().from(films).where(eq(films.id, id))
  if (!film) notFound()

  return (
    <article>
      <h1 className="text-2xl font-bold">{film.title}</h1>
      <FilmMeta
        director={film.director}
        year={film.year}
        createdAt={film.createdAt}
      />
      <p className="mt-4 whitespace-pre-line">{film.review}</p>
      <div className="mt-6 flex gap-3">
        <Link
          href={`/films/${film.id}/edit`}
          className="rounded border border-slate-300 px-4 py-2 hover:bg-slate-100"
        >
          Modifier
        </Link>
        <form action={deleteFilm.bind(null, film.id)}>
          <button
            type="submit"
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-500"
          >
            Supprimer
          </button>
        </form>
      </div>
    </article>
  )
}
