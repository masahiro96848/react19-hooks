'use server'

import { revalidatePath } from 'next/cache'

export const formAction = async (formData: FormData) => {
  const username = formData.get('username')
  const email = formData.get('email')
  console.log('Server Action')
  console.log(username)
  console.log(email)
  revalidatePath('/')
}
