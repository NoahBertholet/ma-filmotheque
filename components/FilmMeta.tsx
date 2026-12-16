type FilmMetaProps = {
  director: string
  year: number
  createdAt: Date
}

export default function FilmMeta({ director, year, createdAt }: FilmMetaProps) {
  return (
    <p className="text-sm text-slate-500">
      {director} · {year} · ajouté le{' '}
      <time dateTime={createdAt.toISOString()}>
        {createdAt.toLocaleDateString('fr-BE')}
      </time>
    </p>
  )
}
