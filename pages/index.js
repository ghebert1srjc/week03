// Import Head info into page
import Head from 'next/head';
//Import layout info
import Layout, { siteTitle } from '../components/layout';
//Import CSS
import utilStyles from '../styles/utils.module.css';
 
//HTML page info
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Welcome to my test Web App!!</p>
        <p>
          I enjoy making all types of stuff on my 'puter.{' '}
        </p>
      </section>
    </Layout>
  );
}