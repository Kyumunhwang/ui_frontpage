import { NavigationPatternId } from '../../data/navigation12Patterns';
import { AppBarDemo } from './demos/AppBarDemo';
import { BackNavigationDemo } from './demos/BackNavigationDemo';
import { BreadcrumbDemo } from './demos/BreadcrumbDemo';
import { CarouselDemo } from './demos/CarouselDemo';
import { FabDemo } from './demos/FabDemo';
import { HamburgerMenuDemo } from './demos/HamburgerMenuDemo';
import { InfiniteScrollDemo } from './demos/InfiniteScrollDemo';
import { PaginationDemo } from './demos/PaginationDemo';
import { ScrollToTopDemo } from './demos/ScrollToTopDemo';
import { SideDrawerDemo } from './demos/SideDrawerDemo';
import { TabBarDemo } from './demos/TabBarDemo';
import { TabsDemo } from './demos/TabsDemo';

export function renderNavigationDemo(id: NavigationPatternId, compact = false) {
  switch (id) {
    case 'app-bar':
      return <AppBarDemo compact={compact} />;
    case 'tab-bar':
      return <TabBarDemo compact={compact} />;
    case 'tabs':
      return <TabsDemo compact={compact} />;
    case 'hamburger-menu':
      return <HamburgerMenuDemo compact={compact} />;
    case 'side-drawer':
      return <SideDrawerDemo compact={compact} />;
    case 'breadcrumb':
      return <BreadcrumbDemo compact={compact} />;
    case 'pagination':
      return <PaginationDemo compact={compact} />;
    case 'infinite-scroll':
      return <InfiniteScrollDemo compact={compact} />;
    case 'back-navigation':
      return <BackNavigationDemo compact={compact} />;
    case 'fab':
      return <FabDemo compact={compact} />;
    case 'carousel':
      return <CarouselDemo compact={compact} />;
    case 'scroll-to-top':
      return <ScrollToTopDemo compact={compact} />;
  }
}
