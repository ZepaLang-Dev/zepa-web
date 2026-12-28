import { Head, Link, usePage } from '@inertiajs/react'

// Props come from the Zepa action (web_shape_props: draft rows and
// hidden fields never reach here). Shared props: auth, csrf_token.
export default function Index({ posts, title }) {
  const { auth } = usePage().props
  return (
    <main>
      <Head title={title} />
      <h1>{title}</h1>
      <p>Signed in as {auth?.user ?? 'guest'}</p>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
