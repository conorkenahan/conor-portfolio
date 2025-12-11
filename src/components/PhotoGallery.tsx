'use client'

import Image from 'next/image'
import { useState } from 'react'
import { urlForImage } from '@/lib/sanity'

export default function PhotoGallery({ photos }: { photos: any[] }) {
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null)

  return (
    <>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
        {photos.map((photo: any) => (
          <div
            key={photo._id}
            className="mb-6 break-inside-avoid cursor-pointer group"
            onClick={() => setSelectedPhoto(photo)}
          >
            <div className="relative overflow-hidden">
              <Image
                src={urlForImage(photo.image).url()}
                alt={photo.title || ''}
                width={800}
                height={1000}
                className="w-full h-auto transition-transform group-hover:scale-105"
              />
            </div>
            {photo.caption && (
              <p className="text-sm text-gray-600 mt-2">{photo.caption}</p>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-8"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="max-w-5xl max-h-full">
            <Image
              src={urlForImage(selectedPhoto.image).url()}
              alt={selectedPhoto.title || ''}
              width={1600}
              height={1200}
              className="max-w-full max-h-[90vh] object-contain"
            />
            {selectedPhoto.caption && (
              <p className="text-white text-center mt-4">{selectedPhoto.caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  )
}