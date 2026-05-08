import { EmptyState } from '../components/EmptyState'
import { Layout } from '../components/Layout'

export function NotFoundPage() {
  return (
    <Layout showSearch={false}>
      <EmptyState title="Page not found" message="That route does not exist in Movies App." />
    </Layout>
  )
}
