
import type { Profile } from '../../types';
import ProfileCard from './ProfileCard';

interface LeadershipSectionProps {
    title: string;
    profiles: Profile[];
    id: string;
}

export default function LeadershipSection({ title, profiles, id }: LeadershipSectionProps) {
    const handleViewCV = (name: string) => {
        alert(`Curriculum de ${name}\n\nEsta funcionalidad estará disponible próximamente.`);
    };

    return (
        <section id={id} className="scroll-mt-32 mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b-2 border-slate-900">
                {title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {profiles.map((profile) => (
                    <ProfileCard
                        key={profile.id}
                        name={profile.name}
                        role={profile.role}
                        appointmentDate={profile.appointmentDate}
                        imageUrl={profile.imageUrl}
                        onViewCV={() => handleViewCV(profile.name)}
                    />
                ))}
            </div>
        </section>
    );
}
