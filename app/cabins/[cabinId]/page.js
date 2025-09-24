import Cabin from "../../_components/Cabin";
import Reservation from "../../_components/Reservation";
import Spinner from "../../_components/Spinner";
import { getCabin, getCabins } from "../../_lib/data-service";
import { Suspense } from "react";

// export const metadata = {
//   title: "Cabin",
// };

// This function has access to params
export async function generateMetadata({ params }) {
  const { name } = await getCabin(params.cabinId);
  return {
    title: `Cabin ${name}`,
  };
}

// Make Dynamic Pages static with generateStaticParams (Good for performance; use this when your app has a finite set of values for a dynamic segment of a URL)
// If now the entire website is completely static, it can now be exported as SSG and can be deployed easily on any hosting providers that support static sites (Add output: 'export' in next config) | just deploy the "out" folder
export async function generateStaticParams() {
  const cabins = await getCabins();

  const ids = cabins.map((cabin) => ({ cabinId: cabin.id + "" }));

  return ids;
}

export default async function Page({ params }) {
  const cabin = await getCabin(params.cabinId);

  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Cabin cabin={cabin} />

      <div>
        <h2 className="text-5xl font-semibold text-center mb-10 text-accent-400">
          Reserve {cabin.name} today. Pay on arrival.
        </h2>
        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>
      </div>
    </div>
  );
}
