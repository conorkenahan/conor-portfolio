import { client } from '@/lib/sanity'
import MusicPlayer from '@/components/MusicPlayer'
import ProjectCard from '@/components/ProjectCard'

async function getMusicProjects() {
  return client.fetch(`*[_type == "music"] | order(date desc)`)
}

async function getProduction() {
  return client.fetch(`*[_type == "project"] | order(date desc)`)
}

export default async function Home() {
  const myMusic = await getMusicProjects()
  const production = await getProduction()

  return (
    <div className="min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h1 className="text-5xl font-light mb-2">Conor Kenahan</h1>
        <p className="text-xl text-gray-600 mb-24">Music Producer & Photographer</p>

        {/* My Music */}
        <div className="mb-32">
          <h2 className="text-3xl font-light mb-12">My Music</h2>
          <div className="space-y-6">
            {myMusic.map((track: any) => (
              <MusicPlayer key={track._id} track={track} />
            ))}
          </div>
        </div>

        {/* Production Work */}
        <div>
          <h2 className="text-3xl font-light mb-12">Production</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {production.map((project: any) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}