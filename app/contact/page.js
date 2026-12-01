import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import EnquiryForm from '@/components/EnquiryForm';
import { PHONES, EMAIL, ADDRESS, MAP, OWNER, SOCIAL } from '@/lib/data';
export const metadata = { title: 'Contact', description: 'Call or WhatsApp PAK Rent A Car & Tours in Lahore. 24-hour service.' };

export default function Contact() {
  return (
    <>
      <PageHead title="Book your car" text={`Call or WhatsApp ${OWNER} and the team, any time of day.`} />
      <Sec tone="light">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <ul className="space-y-3">
              {PHONES.map((p) => (
                <li key={p.intl} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white px-5 py-4">
                  <div>
                    <a href={`tel:+${p.intl}`} className="h text-3xl text-ink transition hover:text-reddk">{p.display}</a>
                    {p.label && <p className="text-xs font-semibold text-reddk">{p.label}</p>}
                  </div>
                  <span className="flex gap-2">
                    <a href={`tel:+${p.intl}`} className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-reddk">Call</a>
                    <a href={`https://wa.me/${p.intl}`} target="_blank" rel="noreferrer" className="rounded-md bg-[#25D366] px-4 py-2 text-sm font-semibold text-ink transition hover:opacity-90">WhatsApp</a>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6"><a href={`mailto:${EMAIL}`} className="font-semibold text-ink underline decoration-red decoration-2 underline-offset-4 hover:text-reddk">{EMAIL}</a></p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" className="rounded-md border border-ink/20 px-5 py-2 text-sm font-semibold transition hover:border-red hover:text-reddk">Facebook</a>
              <a href={SOCIAL.tiktok} target="_blank" rel="noreferrer" className="rounded-md border border-ink/20 px-5 py-2 text-sm font-semibold transition hover:border-red hover:text-reddk">TikTok</a>
            </div>
            <div className="mt-6 text-ink/75">
              <p>{ADDRESS}</p>
              <a href={MAP} target="_blank" rel="noreferrer" className="mt-2 inline-block font-semibold text-reddk hover:underline">Open in Google Maps</a>
            </div>
          </div>
          <EnquiryForm light />
        </div>
      </Sec>
    </>
  );
}
