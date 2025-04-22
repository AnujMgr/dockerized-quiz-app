import type { Page, PageProps, Errors, ErrorBag } from '@inertiajs/inertia'
import 'vite/client'

declare global {
  interface InteriaPage extends Page<PageProps> {
    props: {
      errors: Errors & ErrorBag,
      params: Record<string, any>,
      auth: {
        user: {
          name: string,
          avatar: string | null,
          id: string,
        }
        role: {
          name: string
          permissions: Array<{ id: string, name: string, guard_name: string }>
        }
      }
      laravelVersion: string
      phpVersion: string
    }
  }
  function route(name: string, params?: any)
}
