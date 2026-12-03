// types
import type { StructuredDataNode } from '@/platform/types';
import type { Service } from '@/content/types';

// utilities
import { ORGANISATION_ID } from '@/platform/utilities/createStructuredData';

/**
 * Describes one service to a crawler. `outcomes` is what the engagement actually produces, which is the
 * nearest honest thing to an offer catalogue the content data holds.
 * @param {Service} service - the service, as the content data holds it.
 * @returns {StructuredDataNode} a `Service` node.
 */
const createServiceSchema = ({ description, outcomes, title }: Service): StructuredDataNode => ({
  '@type': 'Service',
  description,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    itemListElement: outcomes.map((outcome) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: outcome },
    })),
  },
  name: title,
  provider: { '@id': ORGANISATION_ID },
  serviceType: title,
});

export default createServiceSchema;
