import { type FC } from 'react';

// types
import type { Props } from './types';

/**
 * Serialises a JSON-LD graph into the document.
 *
 * `<` is escaped because the serialised JSON sits inside a script element, where the parser would end the
 * script at a literal `</script>` wherever it appeared — including inside a string.
 */
const StructuredData: FC<Props> = ({ data }) => (
  <script
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }}
    type="application/ld+json"
  />
);

export default StructuredData;
