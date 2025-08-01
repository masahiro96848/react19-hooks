import Image from 'next/image'
import ServerAction from './components/ServerAction'
import ActionState from './components/ActionState'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      {/* <ServerAction /> */}
      <ActionState />
    </main>
  )
}
