import { type FC } from 'react';
import styled from 'styled-components';

// components
import Button from '@/platform/components/Button';
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Title from '@/platform/components/Title';

// defaults
import { palette, typography } from '@/platform/defaults';

// enums
import { AppRouteEnum } from '@/platform/enums';

const Code = styled.pre`
  background-color: ${palette.greyScale.black};
  color: ${palette.brand.green300};
  font-family: ${typography.monoFontFamily};
  font-size: 0.9rem;
  line-height: 1.3rem;
  margin: 0 0 2rem;
  overflow-x: auto;
  padding: 1rem;
`;

const NotFound: FC = () => (
  <Page description="There is nothing at this address." noIndex title="Twilight zone">
    <Title level={1}>Game over</Title>
    <Paragraph>
      There is nothing at this address. Either the page moved, or you have found a link we forgot to fix.
    </Paragraph>
    <Code>
      {[
        '> locate page',
        'searching...',
        'ERR 404: no such page',
        '> suggest',
        'try: /services /clients /about /team /contact',
      ].join('\n')}
    </Code>
    <Button to={AppRouteEnum.Home}>Insert coin</Button>
  </Page>
);

export default NotFound;
