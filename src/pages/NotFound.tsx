import { Link } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import Layout from '../components/site/Layout'
import Roll from '../components/site/Roll'

export default function NotFound() {
  return (
    <Layout>
      <Head>
        <title>Page not found — Rudy Paningal</title>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <div className="notfound">
        <span className="tag"><small>404</small>Not found</span>
        <h1>Page not found</h1>
        <p>That page does not exist. The work and contact details are on the homepage.</p>
        <Link to="/" className="btn">
          <Roll text="Back to homepage" />
        </Link>
      </div>
    </Layout>
  )
}
