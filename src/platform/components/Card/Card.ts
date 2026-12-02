import styled from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

/**
 * The hard-edged container the site uses for projects, services and roles. The offset shadow keeps the
 * pixel-art feel of the original design.
 */
const Card = styled.article`
  background-color: ${palette.greyScale.white};
  border: 0.15rem solid ${palette.greyScale.black};
  box-shadow: 0.35rem 0.35rem 0 ${palette.brand.purple500};
  display: flex;
  flex-direction: column;
  padding: 1.2rem;
  transition:
    box-shadow 300ms ease-in-out,
    transform 300ms ease-in-out;

  &:hover {
    box-shadow: 0.35rem 0.35rem 0 ${palette.brand.green500};
    transform: translate(-0.15rem, -0.15rem);
  }
`;

export default Card;
