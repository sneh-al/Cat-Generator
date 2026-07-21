import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { DefaultCatchBoundary } from '#/components/DefaultCatchBoundary'
import Header from '#/components/Header/Header'
import { NotFound } from '#/components/NotFound'
import { NavBar } from '#/components/nav/NavBar'
import appCss from '#/styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Purrpix' },
      { name: 'description', content: 'Generate random cats with beautiful images' },
    ],
    locale: 'en',
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap', rel: 'stylesheet' },
      { rel: 'stylesheet', href: appCss }
    ],
  }),
  errorComponent: (props) => {
    return (
      <DefaultCatchBoundary {...props} />
    )
  },
  notFoundComponent: () => <NotFound />,
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Header />
      <Outlet />
      <NavBar />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className=' relative'>
        {children}
        <TanStackRouterDevtools />
        <Scripts />
      </body>
    </html>
  )
}
