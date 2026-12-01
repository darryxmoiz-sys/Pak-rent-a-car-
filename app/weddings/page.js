import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import Reveal from '@/components/Reveal';
import TourCard from '@/components/TourCard';
import CTA from '@/components/CTA';
import { cars, waLink } from '@/lib/data';
export const metadata = { title: 'Wedding Car Rental in Lahore', description: 'Wedding cars in Lahore for day (12 to 5) and night (6 to 10) functions. Wedding packages or car rent only, including outstation.' };

const slugs = ['mercedes-s-class', 'mercedes-g-wagon', 'range-rover', 'limousine-white', 'limousine-black', 'toyota-land-cruiser-lc300', 'toyota-land-cruiser-prado', 'mercedes-c-class', 'audi-a6', 'honda-civic-x'];
const slots = [['Day function', '12 PM to 5 PM'], ['Night function', '6 PM to 10 PM']];
const options = [
  ['Wedding package', 'Car with driver for your function. The price depends on the car you choose and the distance.', 'a wedding package'],
  ['Car rent only', 'Just the car, even for outstation. You pay only for the rent.', 'a wedding car on rent only'],
];

export default function Weddings() {
  const list = slugs.map((s) => cars.find((c) => c.slug === s)).filter(Boolean);
  return (
    <>
      <PageHead title="Wedding car rental in Lahore" text="Luxury cars for the bride and groom, baraat and VIP guests. Rates depend on the car and the distance, so call to confirm." />
      <Sec tone="light" title="Choose your timing">
        <div className="grid gap-5 md:grid-cols-2">
          {slots.map(([t, h]) => (
            <Reveal key={t}><a href={waLink(`Hello PAK Rent A Car & Tours, I need a wedding car for a ${t.toLowerCase()} (${h}).`)} target="_blank" rel="noreferrer" className="lift press block rounded-2xl border border-ink/10 bg-white p-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-reddk">{t}</p><p className="h mt-1 text-4xl">{h}</p><p className="mt-3 font-semibold text-reddk">Book on WhatsApp &rarr;</p>
            </a></Reveal>
          ))}
        </div>
      </Sec>
      <Sec title="Two ways to book">
        <div className="grid gap-5 md:grid-cols-2">
          {options.map(([t, d, topic]) => (
            <div key={t} className="lift flex flex-col rounded-2xl border border-white/10 bg-navy p-6">
              <h3 className="h text-2xl text-redhi">{t}</h3><p className="mt-2 flex-1 text-sm text-white/75">{d}</p>
              <a href={waLink(`Hello PAK Rent A Car & Tours, I'm interested in ${topic}.`)} target="_blank" rel="noreferrer" className="press shine mt-5 rounded-md bg-[#25D366] px-5 py-3 text-center font-semibold text-ink">WhatsApp for rate</a>
            </div>
          ))}
        </div>
      </Sec>
      <Sec tone="light" title="Wedding cars" intro="Tap WhatsApp on any car to confirm its rate.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((c) => <TourCard key={c.slug} car={c} topic="a wedding" />)}</div>
      </Sec>
      <CTA />
    </>
  );
}
