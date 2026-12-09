import { GlowCard } from "./GlowCard";
import { TechnologyBadge } from "./TechnologyBadge";

export function Skill({items, name}){
    return <GlowCard className="h-full p-5 xs:p-6">
        <h3 className="mb-5 flex items-center gap-3 text-xl font-semibold tracking-tight text-white md:text-2xl">
            <span aria-hidden="true" className="h-7 w-1 rounded-full bg-gradient-to-b from-cyan-300 to-indigo-400"/>
            {name}
        </h3>
        <ul className="flex flex-wrap gap-2">
            {items.map((item) => (
                <TechnologyBadge key={item}>
                    {item}
                </TechnologyBadge>
            ))}
        </ul>
    </GlowCard>
}