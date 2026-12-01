import './globals.css';
import Link from 'next/link';
import { Barlow_Condensed, DM_Sans } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import Preloader from '@/components/Preloader';
import Nav from '@/components/Nav';
import Social from '@/components/Social';
import FloatingButtons from '@/components/FloatingButtons';
import { PHONES, WA, EMAIL, ADDRESS, BUSINESS, SOCIAL } from '@/lib/data';

const display = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-display' });
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  metadataBase: new URL('https://pakrentacar.com'), // TODO: replace with the real domain
  openGraph: { siteName: 'PAK Rent A Car & Tours', type: 'website', locale: 'en_PK', images: ['/hero.jpg'] },
  twitter: { card: 'summary_large_image' },
  title: { default: 'PAK Rent A Car & Tours | Car Rental in Lahore', template: '%s | PAK Rent A Car & Tours' },
  description: 'Rent Land Cruiser, Range Rover, G Wagon, Mercedes, Prado, Fortuner, Hilux, Civic, Grand Cabin and Coaster in Lahore. Weddings, events and tours. 24-hour service.',
};

const schema = { '@context': 'https://schema.org', '@type': 'AutoRental', name: BUSINESS, email: EMAIL, telephone: PHONES.map((p) => '+' + p.intl), address: { '@type': 'PostalAddress', streetAddress: ADDRESS, addressLocality: 'Lahore', addressCountry: 'PK' }, openingHours: 'Mo-Su 00:00-23:59', areaServed: 'Lahore, Pakistan', sameAs: Object.values(SOCIAL) };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <SmoothScroll /><Preloader /><Nav />
        <main className="overflow-x-clip">{children}</main>
        <footer className="bg-night px-5 py-12 text-sm text-white/60">
          <div className="mx-auto grid max-w-6xl gap-8 border-t border-white/10 pt-10 md:grid-cols-3">
            <div>
              <p className="h text-xl text-white">PAK <span className="text-redhi">Rent A Car</span> &amp; Tours</p>
              <p className="mt-2">{ADDRESS}</p>
            </div>
            <div className="space-y-1"><Link href="/fleet" className="block hover:text-redhi">Our Fleet</Link><Link href="/weddings" className="block hover:text-redhi">Weddings</Link><Link href="/tours" className="block hover:text-redhi">Tours</Link><Link href="/rates" className="block hover:text-redhi">Rates</Link><Link href="/faq" className="block hover:text-redhi">FAQ</Link><Link href="/reviews" className="block hover:text-redhi">Reviews</Link><Link href="/about" className="block hover:text-redhi">About</Link><Link href="/contact" className="block hover:text-redhi">Contact</Link></div>
            <div className="space-y-1">
              {PHONES.map((p) => <a key={p.intl} href={`tel:+${p.intl}`} className="block hover:text-redhi">{p.display}</a>)}
              <a href={`mailto:${EMAIL}`} className="block hover:text-redhi">{EMAIL}</a>
              <a href={WA} className="block hover:text-redhi">WhatsApp</a>
              <Social className="pt-3" />
            </div>
          </div>
        </footer>
        <FloatingButtons />
      </body>
    </html>
  );
}
