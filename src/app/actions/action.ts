'use server'

import { revalidatePath } from 'next/cache'

export const formAction = async (formData: FormData) => {
  await new Promise((resolve) => setTimeout(resolve, 1500))

  const username = formData.get('username')
  const email = formData.get('email')
  console.log('Server Action')
  console.log(username)
  console.log(email)
  revalidatePath('/')
}

export const addToCart = async (
  prevState: string | null,
  formData?: FormData
) => {
  await new Promise((resolve) => setTimeout(resolve, 1500))

  const itemID = formData?.get('itemID')
  if (itemID === '1') {
    return 'カートに商品を追加しました'
  }

  revalidatePath('/')
}
