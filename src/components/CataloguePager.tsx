import { useCatalogue } from '../context/catalogue-state'

export function Pager({ page, pages, setPage }: { page: number; pages: number; setPage: (page: number) => void }) {
  if (pages <= 1) return null
  return <nav aria-label="Results pages" className="flex flex-wrap justify-center items-center gap-4 py-6">
    <button className="button disabled:opacity-50" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
    <span aria-live="polite">Page {page} of {pages}</span>
    <button className="button disabled:opacity-50" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
  </nav>
}

export default function CataloguePager() {
  const { page, pages, setPage } = useCatalogue()
  return <Pager page={page} pages={pages} setPage={setPage} />
}
