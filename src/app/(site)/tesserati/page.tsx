import { pageMetadata } from '@/lib/seo'
import { PageHero } from '@/components/PageHero'
import { qMembers, type Member } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'
import { MemberList } from './MemberList'

export const revalidate = 300

export const metadata = {
  ...pageMetadata('/tesserati', 'Tesserati', 'Gli atleti dell’Atletica Avis Sansepolcro: nome e categoria.'),
  robots: { index: false, follow: true },
}

export default async function MembersPage() {
  const members = await fetchSanity<Member[]>(qMembers, {}, [])
  return (
    <>
      <PageHero
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Tesserati' }]}
        title="Elenco tesserati"
        subtitle="Nome e categoria. I minorenni e chi non ha dato il consenso compaiono solo con le iniziali."
        photo="/foto/tesserati.jpg"
      />
      <div className="wrap pt-6 md:pt-10">
        <MemberList members={members} />
      </div>
    </>
  )
}
