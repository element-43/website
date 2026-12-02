import { type FC, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

// components
import GlobalStyle from '@/platform/components/GlobalStyle';

// containers
import Shell from '@/platform/containers/Shell';

// enums
import { AppRouteEnum } from '@/platform/enums';

// pages
import About from '@/about/pages/About';
import Clients from '@/clients/pages/Clients';
import Contact from '@/contact/pages/Contact';
import Home from '@/home/pages/Home';
import NotFound from '@/not-found/pages/NotFound';
import Services from '@/services/pages/Services';
import Team from '@/team/pages/Team';

// providers
import { StoreProvider } from '@/platform/providers';

// types
import type { Props } from './types';

// utilities
import { createAppStore } from '@/platform/utilities';

const App: FC<Props> = ({ logger }) => {
  // Created once, so a re-render never swaps the store out from under the tree.
  const [store] = useState(() => createAppStore({ logger }));

  return (
    <StoreProvider store={store}>
      <GlobalStyle />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Shell>
          <Routes>
            <Route element={<Home />} path={AppRouteEnum.Home} />
            <Route element={<About />} path={AppRouteEnum.About} />
            <Route element={<Services />} path={AppRouteEnum.Services} />
            <Route element={<Clients />} path={AppRouteEnum.Clients} />
            <Route element={<Team />} path={AppRouteEnum.Team} />
            <Route element={<Contact />} path={AppRouteEnum.Contact} />
            <Route element={<NotFound />} path={AppRouteEnum.GameOver} />
            <Route element={<NotFound />} path="*" />
          </Routes>
        </Shell>
      </BrowserRouter>
    </StoreProvider>
  );
};

export default App;
