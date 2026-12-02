import Link from 'next/link'
export const metadata = { title: 'Admin' }
export default function AdminPage() { return <main className="shell page-section admin-page"><p className="eyebrow"><span className="eyebrow-line" /> ADMINISTRATION</p><h1>Not connected<em>.</em></h1><p>The admin dashboard is unavailable because Supabase has not been connected. No login or content changes are available on this site yet.</p><Link className="inline-link" href="/">Return home →</Link></main> }
