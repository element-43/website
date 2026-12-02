import styled from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

const Paragraph = styled.p`
  color: ${palette.greyScale.black};
  font-size: 1.3rem;
  line-height: 1.6rem;
  margin: 0 0 1rem;
  max-width: 44rem;
`;

export default Paragraph;
