import Image from 'next/image'
import { ExcuseGenerator } from '@/components/excuse-generator'

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center pt-12 gap-4">
      <h1 className="text-2xl">418 - What to Fake</h1>
      <div className="flex flex-col items-center">
        <p>Excuse generated successfully</p>
        <p>Credibility not guaranteed.</p>
      </div>
      <ExcuseGenerator />
    </div>
  )
}
