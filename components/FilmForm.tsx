type FilmFormProps = {
  action: (formData: FormData) => Promise<void>
  submitLabel: string
  film?: { title: string; summary: string }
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
        <label htmlFor="description" className="font-medium">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          defaultValue={film?.summary}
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
