'use server'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { films } from '@/db/schema'

export async function createItem(formData: FormData) {
  const title = String(formData.get('title'))
  const description = String(formData.get('description'))

  await db.insert(films).values({ title, description })

  revalidatePath('/')
  redirect('/')
}

export async function updateItem(id: number, formData: FormData) {
  const title = String(formData.get('title'))
  const description = String(formData.get('description'))

  await db.update(films).set({ title, description }).where(eq(films.id, id))

  revalidatePath('/')
  revalidatePath(`/films/${id}`)
  redirect(`/films/${id}`)
}

export async function deleteItem(id: number) {
  await db.delete(films).where(eq(films.id, id))

  revalidatePath('/')
  redirect('/')
}