import { eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { updateFilm } from '@/app/actions'
import FilmForm from '@/components/FilmForm'
import { db } from '@/db'
import { films } from '@/db/schema'

type EditFilmPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditFilmPage({ params }: EditFilmPageProps) {
  await connection()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const [film] = await db.select().from(films).where(eq(films.id, id))
  if (!film) notFound()

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Modifier le film</h1>
      <FilmForm
        action={updateFilm.bind(null, film.id)}
        submitLabel="Enregistrer"
        film={film}
      />
    </>
  )
}
