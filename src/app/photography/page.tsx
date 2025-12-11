import { client } from '@/lib/sanity'
import PhotoGallery from '@/components/PhotoGallery'

async function getPhotos() {
  return client.fetch(`*[_type == "photo"] | order(date desc)`)
}

export default async function Photography() {
  const photos = await getPhotos()

  return (
    <div className="min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h1 className="text-5xl font-light mb-24">Photography</h1>
        <PhotoGallery photos={photos} />
      </section>
    </div>
  )
}