import { BookOpen, Briefcase, Code, type LucideIcon } from 'lucide-react'
import { usePreferences } from '../context/Preferences'
import type { SkillGroupIcon } from '../content/types'
import { Section, Tags } from './ui'

const iconesGrupo: Record<SkillGroupIcon, LucideIcon> = {
  work: Briefcase,
  code: Code,
  study: BookOpen,
}

export function Skills() {
  const { skills: s } = usePreferences().t

  return (
    <Section id="skills" title={s.title}>

      <div className="grid gap-5 md:grid-cols-3">
        {s.groups.map(grupo => {
          const Icone = iconesGrupo[grupo.icon]
          return (
            <div key={grupo.title}>
              <div className="flex h-full flex-col gap-4 rounded-3xl border border-line p-6">
                <h3 className="flex items-center gap-2.5 font-semibold">
                  <Icone className="size-5 text-muted" aria-hidden /> {grupo.title}
                </h3>
                <Tags items={grupo.tags} />
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
