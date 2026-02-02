import { prisma } from '@/lib/prisma';
import { LikeButton } from '@/app/components/LikeButton';
import Link from 'next/link';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const auto = await prisma.auto.findUnique({
        where: { id: parseInt(id) },
    });

    if (!auto) {
        return <div>Auto niet gevonden</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Link href="/autos" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
                Naar de overzicht
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
                    <h1 className="text-3xl font-bold mb-4">{auto.merk} {auto.model}</h1>
                    <p className="text-lg mb-2">Bouwjaar: {auto.bouwjaar}</p>

                    <p className="text-lg font-semibold mb-3">Specificaties</p>
                    <div className="text-lg mb-2">Merk: {auto.merk}</div>
                    <div className="text-lg mb-2">Model: {auto.model}</div>
                    <div className="text-lg mb-2">Bouwjaar: {auto.bouwjaar}</div>
                    <div className="text-lg mb-2">ID: {auto.id}</div>
                    <div className="mt-4 text-sm text-gray-500">Toegevoegd op: {auto.createdAt.toLocaleDateString('nl-NL')}</div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
                    <h1 className="text-3xl font-bold mb-4">Vind je deze auto leuk?</h1>
                    <h2 className="text-xl font-bold mb-4">{auto.merk} {auto.model}</h2>
                    <p className="text-lg mb-4">Bouwjaar: {auto.bouwjaar}</p>
                    <LikeButton />
                </div>
            </div>
        </div>
    );
}

