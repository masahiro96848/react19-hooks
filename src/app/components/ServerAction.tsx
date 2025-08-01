'use client'
import React, { useRef } from 'react'
import { formAction } from '../actions/action'

const ServerAction = () => {
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <div className="flex flex-col items-center justify-center h-screen w-[30rem]">
      <div className="bg-white  shadow-lg rounded-lg p-8 w-full max-w-md">
        <div className="space-y-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold">アカウントの作成</h2>
          </div>
          <form
            className="space-y-4"
            ref={formRef}
            action={async (formData: FormData) => {
              await formAction(formData)
              formRef.current?.reset()
            }}
          >
            <div>
              <label className="block text-sm font-medium" htmlFor="username">
                Username
              </label>
              <input
                className="border mt-1 p-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                id="username"
                placeholder="Enter your username"
                type="text"
                name="username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium " htmlFor="email">
                Email
              </label>
              <input
                className="border mt-1 block p-2 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                id="email"
                placeholder="Enter your email"
                type="text"
                name="email"
              />
            </div>
            <div>
              <button
                className="w-full rounded-md bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                type="submit"
              >
                Sign Up
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ServerAction
