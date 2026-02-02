import { prisma } from '@/lib/prisma';
import { InteractiveCarCard } from '@/app/components/InteractiveCarCard';

export default async function Page() {
    const autos = await prisma.auto.findMany();

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center mb-8">Auto Overzicht</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {autos.map((auto) => (
                    <InteractiveCarCard key={auto.id} auto={auto} />
                ))}
            </div>
        </div>
    );
}

