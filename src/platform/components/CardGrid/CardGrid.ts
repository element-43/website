import styled from 'styled-components';

// defaults
import { media } from '@/platform/defaults';

/**
 * A one-column grid that becomes two from tablet up. Used for services, engagements and projects.
 */
const CardGrid = styled.div`
  display: grid;
  gap: 1.2rem;
  grid-template-columns: 1fr;

  ${media.tabletAndUp`
    grid-template-columns: repeat(2, minmax(0, 1fr));
  `}
`;

export default CardGrid;
