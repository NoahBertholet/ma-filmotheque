import FilmForm from '@/components/FilmForm'
import { createFilm } from '@/app/actions'

export default function NewFilmPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Ajouter un film</h1>
      <FilmForm action={createFilm} submitLabel="Ajouter" />
    </>
  )
}
