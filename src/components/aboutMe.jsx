import { Skill } from "./skill";
import { GlowCard } from "./GlowCard";
import { FaGraduationCap, FaCode, FaCertificate, FaPuzzlePiece, FaTools, FaDatabase, FaCloud } from "react-icons/fa";
import { FaArrowUpRightDots } from "react-icons/fa6";


export function AboutMe(){
  const skills = [
    { name: 'Languages', icon: FaCode, items: ['Python', 'JavaScript', 'Java'], className: '2xl:col-span-2' },
    { name: 'Frameworks', icon: FaPuzzlePiece, items: ['FastAPI', 'LangChain', 'LangGraph', 'React'], className: '2xl:col-span-2' },
    { name: 'Tools', icon: FaTools, items: ['VS code', 'GitHub', 'Copilot', 'Claude Code'], className: '2xl:col-span-2' },
    { name: 'Database', icon: FaDatabase, items: ['PostgreSQL', 'MongoDB'], className: '2xl:col-span-2 2xl:col-start-2' },
    { name: 'Cloud', icon: FaCloud, items: ['Google Cloud'], className: 'lg:col-span-2 lg:w-[calc(50%-0.5rem)] lg:justify-self-center 2xl:col-span-2 2xl:w-full' },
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
              <Skill icon={skill.icon} items={skill.items} name={skill.name}/>
            </div>
          ))}
      </div>
      </section>
      <div className="grid grid-cols-1 gap-4 mx-3 sm:mx-5 md:mx-15 mt-10 lg:mt-20 mb-50 lg:grid-cols-2">
        <GlowCard className="p-5 xs:p-8 lg:col-span-2">
          <h2 className="flex items-center gap-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Experience
            <FaArrowUpRightDots aria-hidden="true" className="about-icon h-7 w-7 shrink-0 md:h-8 md:w-8"/>
          </h2>
          <p className="mt-5 text-lg md:text-2xl">
            Software Engineer at Infosys Limited<br/>
            <span className="text-indigo-200">June 2025 - Present</span>
          </p>
        </GlowCard>

        <GlowCard className="p-5 xs:p-8">
          <h2 className="flex items-center gap-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Certifications
            <FaCertificate aria-hidden="true" className="about-icon h-7 w-7 shrink-0 md:h-8 md:w-8"/>
          </h2>
          <ul className="mt-5 space-y-3 text-lg md:text-xl">
            {certifications.map((certification) => (
              <li key={certification}>{certification}</li>
            ))}
          </ul>
        </GlowCard>

        <GlowCard className="p-5 xs:p-8">
          <h2 className="flex items-center gap-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Education
            <FaGraduationCap aria-hidden="true" className="about-icon h-7 w-7 shrink-0 md:h-8 md:w-8"/>
          </h2>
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