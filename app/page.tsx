import { desc } from 'drizzle-orm'
import Link from 'next/link'
import { connection } from 'next/server'
import FilmMeta from '@/components/FilmMeta'
import { db } from '@/db'
import { films } from '@/db/schema'

export default async function HomePage() {
  await connection()
  const allFilms = await db.select().from(films).orderBy(desc(films.createdAt))

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Ma Filmothèque</h1>
        <Link
          href="/films/new"
          className="rounded bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
        >
          Ajouter un film
        </Link>
      </div>
      {allFilms.length === 0 ? (
        <p className="text-slate-500">Aucun film pour l’instant.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {allFilms.map((film) => (
            <li key={film.id}>
              <article className="rounded border border-slate-200 bg-white p-4">
                <h2 className="text-lg font-semibold">
                  <Link href={`/films/${film.id}`} className="hover:underline">
                    {film.title}
                  </Link>
                </h2>
                <FilmMeta
                  director={film.director}
                  year={film.year}
                  createdAt={film.createdAt}
                />
                <p className="mt-2 line-clamp-2">{film.review}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
