import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { BRAND } from '../../constants/brand';
import { buildPageTitle } from '../../utils/seo';

function Seo({ title, description, path = '/', jsonLd }) {
  const pageTitle = buildPageTitle(title);
  const url = `${BRAND.siteUrl}${path}`;

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={BRAND.name} />
      <link rel="canonical" href={url} />
      {jsonLd ? <script type="application/ld+json">{JSON.stringify(jsonLd)}</script> : null}
    </Helmet>
  );
}

export default Seo;
