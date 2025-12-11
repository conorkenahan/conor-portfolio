import Image from 'next/image'
import { urlForImage } from '@/lib/sanity'

export default function ProjectCard({ project }: { project: any }) {
  return (
    <div className="group">
      {project.coverImage && (
        <div className="relative aspect-square mb-4 overflow-hidden">
          <Image
            src={urlForImage(project.coverImage).url()}
            alt={project.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </div>
      )}
      <h3 className="text-xl font-light mb-1">{project.title}</h3>
      <p className="text-sm text-gray-600 mb-2">{project.artist}</p>
      {project.description && (
        <p className="text-sm text-gray-500">{project.description}</p>
      )}
    </div>
  )
}