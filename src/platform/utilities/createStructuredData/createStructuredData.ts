// constants
import { SHARE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/platform/constants';
import { COMPANY } from '@/content/constants';

// types
import type { StructuredDataNode } from '@/platform/types';
import type { Options } from './types';

// utilities
import createAssetUrl from '@/platform/utilities/createAssetUrl';

/**
 * The stable identifiers the graph's nodes refer to each other by. A node is declared once and pointed at
 * from everywhere else, so a crawler reading two pages understands it is the same company both times.
 */
const ORGANISATION_ID = `${SITE_URL}/#organisation`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * The company itself. Every claim here is one the site already makes in `company.json` — nothing is inferred,
 * and anything the data does not hold (a telephone number, a street address, a founding date) is left out
 * rather than guessed at.
 */
const createOrganisationNode = (): StructuredDataNode => ({
  '@id': ORGANISATION_ID,
  '@type': 'ProfessionalService',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'GB',
  },
  areaServed: {
    '@type': 'Country',
    name: 'United Kingdom',
  },
  description: COMPANY.tagline,
  email: COMPANY.email,
  // The company number, as it appears on the register. The one claim here a reader can independently check.
  identifier: {
    '@type': 'PropertyValue',
    name: 'Companies House',
    value: COMPANY.registrationNumber,
  },
  image: createAssetUrl(SHARE_IMAGE.path),
  legalName: COMPANY.legalName,
  logo: createAssetUrl('favicon.png'),
  name: COMPANY.name,
  sameAs: [COMPANY.social.gitHub, COMPANY.social.linkedIn],
  slogan: COMPANY.headline,
  url: `${SITE_URL}/`,
});

const createWebSiteNode = (): StructuredDataNode => ({
  '@id': WEBSITE_ID,
  '@type': 'WebSite',
  description: SITE_DESCRIPTION,
  inLanguage: 'en-GB',
  name: SITE_NAME,
  publisher: { '@id': ORGANISATION_ID },
  url: `${SITE_URL}/`,
});

/**
 * The trail to the current page. The home page is its own breadcrumb and says nothing useful, so it has none.
 */
const createBreadcrumbNode = (canonicalUrl: string, title: string): StructuredDataNode | null => {
  if (canonicalUrl === `${SITE_URL}/`) {
    return null;
  }

  return {
    '@id': `${canonicalUrl}#breadcrumb`,
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', item: `${SITE_URL}/`, name: SITE_NAME, position: 1 },
      { '@type': 'ListItem', item: canonicalUrl, name: title, position: 2 },
    ],
  };
};

/**
 * Builds the JSON-LD graph for a page: the company, the site, this page, its breadcrumb, and whatever the
 * page itself adds.
 * @param {Options} options - the page's canonical URL, title and description, its Schema.org type, and any
 * nodes the page contributes.
 * @returns {StructuredDataNode} the graph, ready to be serialised into a script tag.
 */
const createStructuredData = ({
  canonicalUrl,
  description,
  nodes = [],
  pageType = 'WebPage',
  title,
}: Options): StructuredDataNode => {
  const breadcrumb = createBreadcrumbNode(canonicalUrl, title);
  const page: StructuredDataNode = {
    '@id': `${canonicalUrl}#webpage`,
    '@type': pageType,
    about: { '@id': ORGANISATION_ID },
    description,
    inLanguage: 'en-GB',
    isPartOf: { '@id': WEBSITE_ID },
    name: title,
    url: canonicalUrl,
    ...(breadcrumb ? { breadcrumb: { '@id': breadcrumb['@id'] } } : {}),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [createOrganisationNode(), createWebSiteNode(), page, ...(breadcrumb ? [breadcrumb] : []), ...nodes],
  };
};

export { ORGANISATION_ID };

export default createStructuredData;
