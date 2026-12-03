import { type FC } from 'react';
import styled from 'styled-components';

// components
import Pill from '@/platform/components/Pill';
import Title from '@/platform/components/Title';

// defaults
import { media } from '@/platform/defaults';

// types
import type { Props } from './types';

const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
const Heading = styled(Title)`
  margin: 0;
`;
const Items = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;
const Wrapper = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: 1fr;

  ${media.tabletAndUp`
    grid-template-columns: repeat(2, minmax(0, 1fr));
  `}
`;

const SkillList: FC<Props> = ({ groups }) => (
  <Wrapper>
    {groups.map(({ id, items, title }) => (
      <Group key={`skill-list__group-${id}`}>
        <Heading level={4} size={5}>
          {title}
        </Heading>
        <Items>
          {items.map((item, index) => (
            <Pill key={`skill-list__group-${id}-item-${index}`}>{item}</Pill>
          ))}
        </Items>
      </Group>
    ))}
  </Wrapper>
);

export default SkillList;
