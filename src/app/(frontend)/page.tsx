import Link from 'next/link'

export default function HomePage() {
  const isDev = process.env.NODE_ENV !== 'production'

  return (
    <main>
      <h1>OGS Softwares</h1>
      <p>Phase 1 CMS foundation is active. Visual design is scheduled for Phase 2+.</p>
      <nav aria-label="Setup links">
        <ul>
          <li>
            <Link href="/keystatic">Keystatic Admin (/keystatic)</Link>
          </li>
          {isDev && (
            <li>
              <Link href="/_debug">Debug CMS data (/_debug)</Link>
            </li>
          )}
        </ul>
      </nav>
    </main>
  )
}
