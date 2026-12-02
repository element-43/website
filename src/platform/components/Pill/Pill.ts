import styled from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

/**
 * A square-edged tag, used to label the technology behind a project.
 */
const Pill = styled.span`
  background-color: ${palette.greyScale.lightGrey};
  border-left: 0.2rem solid ${palette.brand.purple500};
  color: ${palette.greyScale.black};
  display: inline-block;
  font-size: 1rem;
  line-height: 1.4rem;
  padding: 0.1rem 0.5rem;
  text-transform: uppercase;
  white-space: nowrap;
`;

export default Pill;
