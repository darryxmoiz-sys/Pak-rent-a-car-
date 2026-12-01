import { SOCIAL, WA } from '@/lib/data';
// Only real handles. To add Instagram or YouTube, add the URL to SOCIAL in lib/data.js and a row here.
const list = [['Facebook', SOCIAL.facebook, '#1877F2'], ['TikTok', SOCIAL.tiktok, '#25F4EE'], ['WhatsApp', WA, '#25D366']].filter((x) => x[1]);
export default function Social({ className = '' }) {
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {list.map(([n, href, c]) => (
        <a key={n} href={href} target="_blank" rel="noreferrer" aria-label={`PAK Rent A Car on ${n}`} className="press flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold transition hover:border-white/60">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />{n}
        </a>
      ))}
    </div>
  );
}
