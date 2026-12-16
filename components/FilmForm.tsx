type FilmFormProps = {
  action: (formData: FormData) => Promise<void>
  submitLabel: string
  film?: { title: string; director: string; year: number; review: string }
}

export default function FilmForm({ action, submitLabel, film }: FilmFormProps) {
  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="title" className="font-medium">
          Titre
        </label>
        <input
          id="title"
          name="title"
          defaultValue={film?.title}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="director" className="font-medium">
          Réalisateur
        </label>
        <input
          id="director"
          name="director"
          defaultValue={film?.director}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="year" className="font-medium">
          Année de sortie
        </label>
        <input
          id="year"
          name="year"
          type="number"
          defaultValue={film?.year}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="review" className="font-medium">
          Avis
        </label>
        <textarea
          id="review"
          name="review"
          rows={5}
          defaultValue={film?.review}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <button
        type="submit"
        className="self-start rounded bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
      >
        {submitLabel}
      </button>
    </form>
  )
}
