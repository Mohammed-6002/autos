import Link from 'next/link';

type InteractiveCarCardProps = {
  auto: {
    id: number;
    merk: string;
    model: string;
    bouwjaar: number;
  };
};

export function InteractiveCarCard({ auto }: InteractiveCarCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      {/* Auto informatie */}
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {auto.merk} {auto.model}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        Bouwjaar: {auto.bouwjaar}
      </p>

      <Link
        href={`/autos/${auto.id}`}
        className="inline-block px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg
                   transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        Bekijk detail
      </Link>
    </div>
  );
}

