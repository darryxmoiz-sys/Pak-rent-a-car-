import Link from 'next/link';
import { waLink } from '@/lib/data';
// No prices: the only call to action is WhatsApp.
export default function TourCard({ car, topic = 'a trip', className = '' }) {
  const [src, alt] = car.images[0] || [];
  return (
    <div className={`lift group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy ${className}`}>
      <Link href={`/fleet/${car.slug}`} className="block aspect-[4/3] overflow-hidden bg-panel">
        {src && <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-redhi">{car.type}</p>
        <h3 className="h mt-1 text-xl">{car.name}</h3>
        <p className="mt-1 text-sm text-white/65">{car.blurb}</p>
        <p className="mt-3 text-xs text-white/50">Rates vary by route and days. Call to confirm.</p>
        <a href={waLink(`Hello PAK Rent A Car & Tours, I'd like to confirm the rate of ${car.name} for ${topic}.`)} target="_blank" rel="noreferrer" className="press shine mt-4 rounded-md bg-[#25D366] px-5 py-3 text-center font-semibold text-ink">WhatsApp for rate</a>
      </div>
    </div>
  );
}
