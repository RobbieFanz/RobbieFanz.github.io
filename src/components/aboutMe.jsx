import { Skill } from "./skill";
import { GlowCard } from "./GlowCard";


export function AboutMe(){
  const skills = [
    { name: 'Languages', items: ['Python', 'JavaScript', 'Java'], className: '2xl:col-span-2' },
    { name: 'Frameworks', items: ['FastAPI', 'LangChain', 'LangGraph', 'React'], className: '2xl:col-span-2' },
    { name: 'Tools', items: ['VS code', 'GitHub', 'Copilot', 'Claude Code'], className: '2xl:col-span-2' },
    { name: 'Database', items: ['PostgreSQL', 'MongoDB'], className: '2xl:col-span-2 2xl:col-start-2' },
    { name: 'Cloud', items: ['Google Cloud'], className: 'lg:col-span-2 2xl:col-span-2' },
  ];
  const certifications = [
    'Infosys Certified Generative AI Professional',
    'Infosys Certified Spring Associate',
    'Infosys Certified React Professional',
  ];
    return(
    <>
      <h1 className="pt-39 text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-center">About Me</h1>
      <p className="text-lg md:text-4xl tracking-tighter text-center mx-10">
      My name is Robert Fanzutti, I am a software engineer based in Connecticut.
      <br/>My professional skills are listed below
      
      </p>

      <section className="mt-10 lg:mt-20 mx-3 sm:mx-5 md:mx-15">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-center">Skills</h2>
      <div aria-hidden="true" className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300"/>
      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-6">
          {skills.map((skill) => (
            <div key={skill.name} className={skill.className}>
              <Skill items={skill.items} name={skill.name}/>
            </div>
          ))}
      </div>
      </section>
      <div className="grid grid-cols-1 gap-4 mx-3 sm:mx-5 md:mx-15 mt-10 lg:mt-20 mb-50 lg:grid-cols-2">
        <GlowCard className="p-5 xs:p-8 lg:col-span-2">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Experience</h2>
          <p className="mt-5 text-lg md:text-2xl">
            Software Engineer at Infosys Limited<br/>
            <span className="text-indigo-200">June 2025 - Present</span>
          </p>
        </GlowCard>

        <GlowCard className="p-5 xs:p-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Certifications</h2>
          <ul className="mt-5 space-y-3 text-lg md:text-xl">
            {certifications.map((certification) => (
              <li key={certification}>{certification}</li>
            ))}
          </ul>
        </GlowCard>

        <GlowCard className="p-5 xs:p-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Education</h2>
          <p className="mt-5 text-lg md:text-xl">
            Central Connecticut State University<br/>
            B.S. in Computer Science Honors<br/>
            Minor in Mathematics<br/>
            <span className="text-indigo-200">Graduated May 2025</span>
          </p>
        </GlowCard>
      </div>
    </>
    )

}