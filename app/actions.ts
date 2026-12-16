'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { films } from '@/db/schema'

function readFilmForm(formData: FormData) {
  return {
    title: String(formData.get('title')),
    director: String(formData.get('director')),
    year: Number(formData.get('year')),
    review: String(formData.get('review')),
  }
}

export async function createFilm(formData: FormData) {
  await db.insert(films).values(readFilmForm(formData))

  revalidatePath('/')
  redirect('/')
}

export async function updateFilm(id: number, formData: FormData) {
  await db.update(films).set(readFilmForm(formData)).where(eq(films.id, id))

  revalidatePath('/')
  revalidatePath(`/films/${id}`)
  redirect(`/films/${id}`)
}

export async function deleteFilm(id: number) {
  await db.delete(films).where(eq(films.id, id))

  revalidatePath('/')
  redirect('/')
}
