export default async function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
              Tussentoets - Next.js
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Totaal punten: 100
            </p>
          </div>

          {/* Welcome Message */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <p className="text-gray-700 dark:text-gray-300">
              Welkom bij de Next.js tussentoets! In deze toets ga je werken aan
              een auto database applicatie met overzichtspagina&apos;s,
              detailpagina&apos;s, API routes, en interactieve componenten.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mt-3">
              Begin met Opdracht 1 om je project op te zetten en de database te
              vullen met testdata.
            </p>
          </div>

          {/* Assignment Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
             {/* Opdracht 1 */}
             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-t-4 border-blue-500 hover:shadow-xl transition-shadow">
               <div className="flex justify-between items-start mb-3">
                 <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                   Opdracht 1
                 </h3>
                 <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium px-3 py-1 rounded-full">
                   15 pt
                 </span>
               </div>
               <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-3">
                 Project Setup en Database Seeding
               </h4>
               <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                 <p>
                   Installeer alle benodigde dependencies en configureer je MySQL database.
                   Maak een nieuwe database aan genaamd <span className="font-mono text-gray-800 dark:text-gray-200">car_database</span>.
                 </p>
                 <p>
                   Configureer je environment variabelen in een <span className="font-mono">.env</span> bestand
                   en push het Prisma schema naar je database. Vul vervolgens de database met
                   testdata door het seed script uit te voeren.
                 </p>
               </div>
             </div>

             {/* Opdracht 2 */}
             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-t-4 border-green-500 hover:shadow-xl transition-shadow">
               <div className="flex justify-between items-start mb-3">
                 <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                   Opdracht 2
                 </h3>
                 <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm font-medium px-3 py-1 rounded-full">
                   25 pt
                 </span>
               </div>
               <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-3">
                 Auto Overzichtspagina
               </h4>
               <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                 <p>
                   Maak een nieuwe pagina op de route <span className="font-mono text-gray-800 dark:text-gray-200">/autos</span> die
                   fungeert als een overzichtspagina. Deze pagina moet een Server Component zijn
                   en alle auto&apos;s uit de database ophalen met Prisma.
                 </p>
                 <p>
                   Toon minimaal het merk en model van elke auto in een lijst.
                   Elk item moet klikbaar zijn en navigeren naar de detailpagina van die auto.
                   Gebruik Next.js Link componenten voor de navigatie.
                 </p>
               </div>
             </div>

             {/* Opdracht 3 */}
             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-t-4 border-purple-500 hover:shadow-xl transition-shadow">
               <div className="flex justify-between items-start mb-3">
                 <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                   Opdracht 3
                 </h3>
                 <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-sm font-medium px-3 py-1 rounded-full">
                   25 pt
                 </span>
               </div>
               <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-3">
                 Auto Detailpagina met Styling
               </h4>
               <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                 <p>
                   Implementeer een dynamische detailpagina voor individuele auto&apos;s.
                   Gebruik Next.js dynamic routing om een pagina te maken die reageert op
                   verschillende auto ID&apos;s in de URL.
                 </p>
                 <p>
                   Haal de juiste auto op uit de database op basis van de ID parameter.
                   Toon alle relevante auto-informatie zoals merk, model, bouwjaar, kleur,
                   prijs en andere eigenschappen op een overzichtelijke manier.
                 </p>
                 <p>
                   Gebruik Tailwind CSS utility classes om de pagina een professionele en
                   visueel aantrekkelijke opmaak te geven. Denk aan card layouts, goede
                   uitlijning en leesbare typografie.
                 </p>
               </div>
             </div>

             {/* Opdracht 4 */}
             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-t-4 border-orange-500 hover:shadow-xl transition-shadow">
               <div className="flex justify-between items-start mb-3">
                 <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                   Opdracht 4
                 </h3>
                 <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-sm font-medium px-3 py-1 rounded-full">
                   20 pt
                 </span>
               </div>
               <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-3">
                 API Route voor Auto&apos;s
               </h4>
               <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                 <p>
                   Maak een nieuwe API route die alle auto&apos;s uit de database ophaalt
                   en teruggeeft als JSON. Deze route moet een GET request handler hebben
                   die gebruik maakt van Prisma om de data op te halen.
                 </p>
                 <p>
                   Implementeer robuuste error handling in je API route. Bij fouten moet
                   de juiste HTTP status code worden teruggegeven (500 voor server errors)
                   samen met een duidelijke foutmelding in JSON formaat.
                 </p>
                 <p>
                   Test je API route door deze te bezoeken in de browser of met een tool
                   zoals Postman of Thunder Client.
                 </p>
               </div>
             </div>

             {/* Opdracht 5 */}
             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-t-4 border-pink-500 hover:shadow-xl transition-shadow md:col-span-2 lg:col-span-1">
               <div className="flex justify-between items-start mb-3">
                 <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                   Opdracht 5
                 </h3>
                 <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 text-sm font-medium px-3 py-1 rounded-full">
                   15 pt
                 </span>
               </div>
               <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-3">
                 Interactieve Component met useState
               </h4>
               <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                 <p>
                   Voor deze opdracht is er al een component voorbereid in{' '}
                   <span className="font-mono text-gray-800 dark:text-gray-200">
                     app/components/InteractiveCarCard.tsx
                   </span>
                   . Dit component mist echter nog de state logica.
                 </p>
                 <p>
                   Jouw taak is om het component af te maken door useState toe te voegen
                   voor een &quot;like&quot; functionaliteit. Voeg de benodigde imports toe, maak een
                   state variabele aan, en implementeer de click handler.
                 </p>
                 <p>
                   Integreer vervolgens dit Client Component in je auto detailpagina van
                   Opdracht 3. De detailpagina blijft een Server Component, maar bevat nu
                   een interactief Client Component. Dit demonstreert hoe beide component
                   types samenwerken.
                 </p>
               </div>
             </div>
          </div>

           {/* Instructions */}
           <div className="bg-blue-50 dark:bg-gray-700 rounded-lg p-6 mt-8">
             <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
               📖 Instructies
             </h3>
             <p className="text-gray-700 dark:text-gray-300 text-left">
               Lees de volledige opdrachten in het Word document <code className="bg-white dark:bg-gray-800 px-2 py-1 rounded">Opdracht - Les 4.docx</code>.
               Begin met Opdracht 1 om je development omgeving op te zetten.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
}
