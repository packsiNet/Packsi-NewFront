import { Link } from 'react-router-dom'
import type { Post } from '@/api/services/posts.service'

export default function HomePage() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Packsi App</h1>
      <p className="text-gray-600 mb-8">Welcome to Packsi — peer-to-peer parcel delivery by travelers.</p>
      <Link
        to="/ui-kit"
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 font-medium"
      >
        View UI Kit →
      </Link>
    </div>
  )
}

export type { Post }
