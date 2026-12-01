import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import Reveal from '@/components/Reveal';
import TourCard from '@/components/TourCard';
import TourForm from '@/components/TourForm';
import CTA from '@/components/CTA';
import { cars, waLink } from '@/lib/data';
export const metadata = { title: 'Tours & Northern Areas', description: 'Per seat tours, private vehicles, couple packages, school trips and rent without fuel to Naran, Kaghan, Gilgit, Hunza, Skardu and Kashmir.' };

const plans = [
  ['Per seat tour', 'Join a 19-seater Coaster and pay per seat. Hotel, food, meals and transport are all included, so there is nothing else to pay.', 'a per seat tour'],
  ['Full vehicle', 'Take a whole car, Hiace, Coaster or any vehicle from our listing for your own family or group.', 'a full vehicle tour'],
  ['Couple package', 'A private trip for two to Naran, Kaghan, Gilgit, Hunza, Skardu or Kashmir.', 'a couple package'],
  ['Rent without fuel', 'Only the vehicle. You pay for hotels, food and the rest yourself. Fuel is not included.', 'a vehicle without fuel'],
  ['School & group trips', 'Organised school, college and group trips with comfortable coaches.', 'a school trip'],
];
const places = ['Naran', 'Kaghan', 'Gilgit', 'Hunza', 'Skardu', 'Kashmir', 'All over Pakistan'];

export default function Tours() {
  const tour = cars.filter((c) => c.tour);
  return (
    <>
      <PageHead title="Tours & northern areas" text="Pick a plan that fits your budget. Rates change with route, days and group size, so message us on WhatsApp to confirm." />
      <Sec tone="light" title="Choose your plan">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map(([t, d, topic], i) => (
            <Reveal key={t} delay={i * 0.06}>
              <div className="lift flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6">
                <h3 className="h text-2xl">{t}</h3><p className="mt-2 flex-1 text-sm text-ink/70">{d}</p>
                <a href={waLink(`Hello PAK Rent A Car & Tours, I'm interested in ${topic}.`)} target="_blank" rel="noreferrer" className="press shine mt-5 rounded-md bg-[#25D366] px-5 py-3 text-center font-semibold text-ink">WhatsApp us</a>
              </div>
            </Reveal>
          ))}
        </div>
      </Sec>
      <Sec title="Where we go">
        <div className="flex flex-wrap gap-3">{places.map((p) => <span key={p} className="press rounded-full border border-white/20 px-5 py-2.5 font-semibold transition hover:border-red hover:text-redhi">{p}</span>)}</div>
      </Sec>
      <Sec tone="light" title="Vehicles for tours" intro="Rates are confirmed on call.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{tour.map((c) => <TourCard key={c.slug} car={c} topic="a tour" />)}</div>
      </Sec>
      <Sec title="Plan your tour" intro="Fill in the details and send them on WhatsApp.">
        <TourForm />
      </Sec>
      <CTA />
    </>
  );
}
