import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  appNavigationItems,
  appNavigationPaths,
  appRouteForView,
  resolveAppNavigationPath,
} from '@/web/app-navigation.ts';
import {
  applyNavigationPath,
  closeNavSheetStack,
  createMoreNavSheetLevel,
  createNavSheetLevel,
  firstNavigationView,
  navigationItemHasSheet,
  navigationItemHoldsView,
  openNavSheetStack,
  PHONE_TABS,
  phoneNavigationLabel,
  phoneTabAction,
  phoneTabs,
  popNavSheetStack,
  pushNavigationPath,
  pushNavSheetStack,
  startNavigationHistory,
  visibleNavigationItems,
} from '@/web/navigation.ts';

import type {
  Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_RememberRoute,
  Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_RememberRoute_Returns,
  Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_RememberRoute_Route,
  Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_Stop,
  Tests_Web_Navigation_BrowserHistory_ReplacesAnUnknownPathWithTheFirstPage_Stop,
  Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_RememberRoute,
  Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_RememberRoute_Returns,
  Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_RememberRoute_Route,
  Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_Stop,
  Tests_Web_Navigation_CreateHistoryBrowser_Entries,
  Tests_Web_Navigation_CreateHistoryBrowser_InitialPath,
  Tests_Web_Navigation_CreateHistoryBrowser_Listeners,
  Tests_Web_Navigation_CreateHistoryBrowser_Move,
  Tests_Web_Navigation_CreateHistoryBrowser_Move_Direction,
  Tests_Web_Navigation_CreateHistoryBrowser_Move_NextPath,
  Tests_Web_Navigation_CreateHistoryBrowser_Move_NextPosition,
  Tests_Web_Navigation_CreateHistoryBrowser_Move_Returns,
  Tests_Web_Navigation_CreateHistoryBrowser_NextPath,
  Tests_Web_Navigation_CreateHistoryBrowser_Returns,
  Tests_Web_Navigation_DashboardNavigation_KeepsDesktopAndPhoneDestinationsAligned_MoreGroup,
  Tests_Web_Navigation_DashboardNavigation_KeepsDesktopAndPhoneDestinationsAligned_MoreLevel,
  Tests_Web_Navigation_DashboardNavigation_KeepsDesktopAndPhoneDestinationsAligned_Tabs,
  Tests_Web_Navigation_DashboardNavigation_MarksAParentCurrentForDeclaredChildViews_Item,
  Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_GroupedItem,
  Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_VisibleGroup,
  Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_VisibleItems,
  Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_VisibleLevel,
  Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_VisibleSheetGroup,
  Tests_Web_Navigation_DashboardNavigation_PicksWhatEachPhoneTabDoesWhenTapped_GroupedItem,
  Tests_Web_Navigation_DashboardNavigation_PicksWhatEachPhoneTabDoesWhenTapped_Level,
  Tests_Web_Navigation_DashboardNavigation_PicksWhatEachPhoneTabDoesWhenTapped_PageItem,
  Tests_Web_Navigation_DashboardNavigation_UsesShortLabelsOnlyInPhoneBar_Item,
  Tests_Web_Navigation_HistoryFixture,
  Tests_Web_Navigation_HistoryPosition,
  Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_ChildLevel,
  Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_GroupedItem,
  Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_MoreLevel,
  Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_PushedStack,
  Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_RootStack,
  Tests_Web_Navigation_PathFromHistoryUrl_CurrentPath,
  Tests_Web_Navigation_PathFromHistoryUrl_Returns,
  Tests_Web_Navigation_PathFromHistoryUrl_Url,
  Tests_Web_Navigation_RouteState,
} from '@/types/tests/web/navigation.test.d.ts';
import type { Web_AppNavigation_Route } from '@/types/web/app-navigation.d.ts';
import type {
  Web_Navigation_Browser,
  Web_Navigation_Location,
  Web_Navigation_PopStateListener,
} from '@/types/web/navigation.d.ts';

/**
 * Navigation - Path From History URL.
 *
 * Normalizes the URL shapes accepted by History API calls for the in-memory
 * browser fixture. Relative strings resolve against a stable test origin.
 *
 * @param {Tests_Web_Navigation_PathFromHistoryUrl_Url}         url         - Url.
 * @param {Tests_Web_Navigation_PathFromHistoryUrl_CurrentPath} currentPath - Current path.
 *
 * @returns {Tests_Web_Navigation_PathFromHistoryUrl_Returns}
 *
 * @since 1.1.0
 */
const pathFromHistoryURL = (
  url: Tests_Web_Navigation_PathFromHistoryUrl_Url,
  currentPath: Tests_Web_Navigation_PathFromHistoryUrl_CurrentPath,
): Tests_Web_Navigation_PathFromHistoryUrl_Returns => {
  if (url === undefined || url === null) {
    return currentPath;
  }

  if (url instanceof URL) {
    return url.pathname;
  }

  return new URL(url, 'http://navigation.test').pathname;
};

/**
 * Navigation - Create History Browser.
 *
 * Provides the shared navigation helpers with a deterministic browser history.
 * Tests can move Back and Forward without depending on a DOM environment.
 *
 * @param {Tests_Web_Navigation_CreateHistoryBrowser_InitialPath} initialPath - Initial path.
 *
 * @returns {Tests_Web_Navigation_CreateHistoryBrowser_Returns}
 *
 * @since 1.1.0
 */
const createHistoryBrowser = (initialPath: Tests_Web_Navigation_CreateHistoryBrowser_InitialPath): Tests_Web_Navigation_CreateHistoryBrowser_Returns => {
  const entries: Tests_Web_Navigation_CreateHistoryBrowser_Entries = [initialPath];
  const position: Tests_Web_Navigation_HistoryPosition = { value: 0 };
  const listeners: Tests_Web_Navigation_CreateHistoryBrowser_Listeners = new Set<Web_Navigation_PopStateListener>();
  const location: Web_Navigation_Location = { pathname: initialPath };

  /**
   * Navigation - Move.
   *
   * Moves to an existing entry and emits the browser's popstate notification.
   * Attempts beyond either end of the history list leave state unchanged.
   *
   * @param {Tests_Web_Navigation_CreateHistoryBrowser_Move_Direction} direction - Direction.
   *
   * @returns {Tests_Web_Navigation_CreateHistoryBrowser_Move_Returns}
   *
   * @since 1.1.0
   */
  const move: Tests_Web_Navigation_CreateHistoryBrowser_Move = (direction: Tests_Web_Navigation_CreateHistoryBrowser_Move_Direction): Tests_Web_Navigation_CreateHistoryBrowser_Move_Returns => {
    const nextPosition: Tests_Web_Navigation_CreateHistoryBrowser_Move_NextPosition = position['value'] + direction;
    if (nextPosition < 0 || nextPosition >= entries.length) {
      return;
    }

    const nextPath: Tests_Web_Navigation_CreateHistoryBrowser_Move_NextPath = entries.at(nextPosition);
    if (nextPath === undefined) {
      return;
    }

    position.value = nextPosition;
    location.pathname = nextPath;

    for (const listener of listeners) {
      listener();
    }

    return;
  };

  const browser: Web_Navigation_Browser = {
    addEventListener: (_type, listener) => {
      listeners.add(listener);

      return;
    },
    history: {
      pushState: (_data, _unused, url) => {
        const nextPath: Tests_Web_Navigation_CreateHistoryBrowser_NextPath = pathFromHistoryURL(url, location['pathname']);

        entries.splice(position['value'] + 1);

        entries.push(nextPath);

        position.value = entries.length - 1;
        location.pathname = nextPath;

        return;
      },
      replaceState: (_data, _unused, url) => {
        const nextPath: Tests_Web_Navigation_CreateHistoryBrowser_NextPath = pathFromHistoryURL(url, location['pathname']);

        entries.splice(position['value'], 1, nextPath);
        location.pathname = nextPath;

        return;
      },
    },
    location,
    removeEventListener: (_type, listener) => {
      listeners.delete(listener);

      return;
    },
  };

  return {
    back: () => move(-1),
    browser,
    entries,
    forward: () => move(1),
  };
};

describe('dashboard navigation', () => {
  it('keeps desktop and phone destinations aligned', () => {
    const tabs: Tests_Web_Navigation_DashboardNavigation_KeepsDesktopAndPhoneDestinationsAligned_Tabs = phoneTabs(appNavigationItems);

    expect(appNavigationItems.map((item) => item['label'])).toEqual([
      'Overview',
      'Containers',
      'History',
      'Settings',
      'Access tokens',
      'Notifications',
    ]);

    expect(PHONE_TABS).toBe(4);

    expect(tabs['tabs'].map((item) => item['id'])).toEqual([
      'overview',
      'containers',
      'history',
    ]);

    expect(tabs['more'].map((item) => item['id'])).toEqual([
      'settings',
      'access',
      'notifications',
    ]);

    expect(tabs['tabs'].length + 1).toBeLessThanOrEqual(PHONE_TABS);

    const moreLevel: Tests_Web_Navigation_DashboardNavigation_KeepsDesktopAndPhoneDestinationsAligned_MoreLevel = createMoreNavSheetLevel(tabs['more']);
    const moreGroup: Tests_Web_Navigation_DashboardNavigation_KeepsDesktopAndPhoneDestinationsAligned_MoreGroup = moreLevel['groups'].at(0);

    if (moreGroup === undefined) {
      throw new Error('The More sheet needs a row group.');
    }

    expect(moreGroup['rows']).toMatchObject([
      {
        description: 'Schedule and update rules',
        label: 'Settings',
      },
      {
        description: 'Tokens for scripts and tools',
        label: 'Access tokens',
      },
      {
        description: 'Where alerts are sent',
        label: 'Notifications',
      },
    ]);

    return;
  });

  it('opens a group at the first page current role can use', () => {
    const groupedItem: Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_GroupedItem = {
      groups: [{
        id: 'settings',
        label: 'Settings',
        pages: [
          {
            id: 'access',
            label: 'Access tokens',
            permission: 'tokens:write',
          },
          {
            id: 'notifications',
            label: 'Notifications',
            permission: 'notifications:write',
          },
        ],
      }],
      icon: 'settings',
      id: 'settings',
      isGroup: true,
      label: 'Settings',
    };
    const visibleItems: Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_VisibleItems = visibleNavigationItems(
      [groupedItem],
      (permission) => permission === 'notifications:write',
    );
    const visibleGroup: Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_VisibleGroup = visibleItems.at(0);

    if (visibleGroup === undefined) {
      throw new Error('The Settings group needs one visible page.');
    }

    const visibleLevel: Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_VisibleLevel = createNavSheetLevel(visibleGroup);
    const visibleSheetGroup: Tests_Web_Navigation_DashboardNavigation_OpensAGroupAtTheFirstPageCurrentRoleCanUse_VisibleSheetGroup = visibleLevel['groups'].at(0);

    if (visibleSheetGroup === undefined) {
      throw new Error('The Settings sheet needs a row group.');
    }

    expect(firstNavigationView(visibleGroup)).toBe('notifications');

    expect(navigationItemHasSheet(visibleGroup)).toBe(true);

    expect(visibleSheetGroup['rows'].map((row) => row['label'])).toEqual(['Notifications']);

    return;
  });

  it('picks what each phone tab does when tapped', () => {
    const groupedItem: Tests_Web_Navigation_DashboardNavigation_PicksWhatEachPhoneTabDoesWhenTapped_GroupedItem = {
      groups: [
        {
          id: 'general',
          label: 'General',
          pages: [{
            count: 3,
            description: 'Schedule and update rules',
            icon: 'settings',
            id: 'settings',
            label: 'Settings',
          }],
        },
        {
          id: 'settings',
          label: 'Settings',
          pages: [{
            id: 'access',
            label: 'Access tokens',
          }],
        },
      ],
      icon: 'settings',
      id: 'settings',
      isGroup: true,
      label: 'Settings',
    };
    const pageItem: Tests_Web_Navigation_DashboardNavigation_PicksWhatEachPhoneTabDoesWhenTapped_PageItem = appNavigationItems.at(0);

    if (pageItem === undefined) {
      throw new Error('The console needs at least one page.');
    }

    const level: Tests_Web_Navigation_DashboardNavigation_PicksWhatEachPhoneTabDoesWhenTapped_Level = createNavSheetLevel(groupedItem, 'More');

    expect(level).toMatchObject({
      id: 'settings',
      parentTitle: 'More',
      title: 'Settings',
    });

    expect(level['groups']).toMatchObject([
      {
        id: 'general',
        label: 'General',
        rows: [{
          count: 3,
          description: 'Schedule and update rules',
          id: 'general-settings',
          view: 'settings',
        }],
      },
      {
        id: 'settings',
        rows: [{
          icon: 'settings',
          id: 'settings-access',
        }],
      },
    ]);

    expect(level['groups'].at(1)).not.toHaveProperty('label');

    expect(phoneTabAction(groupedItem, 'notifications')).toMatchObject({
      kind: 'open-sheet',
      level: {
        id: 'settings',
      },
    });

    expect(phoneTabAction(groupedItem, 'overview', 'settings')).toStrictEqual({ kind: 'close-sheet' });

    expect(phoneTabAction(pageItem, firstNavigationView(pageItem))).toStrictEqual({ kind: 'scroll-top' });

    expect(phoneTabAction(pageItem, 'notifications')).toStrictEqual({
      kind: 'navigate',
      view: firstNavigationView(pageItem),
    });

    expect(phoneTabs(appNavigationItems.slice(0, 2))).toStrictEqual({
      more: [],
      tabs: appNavigationItems.slice(0, 2),
    });

    return;
  });

  it('marks a parent current for declared child views', () => {
    const item: Tests_Web_Navigation_DashboardNavigation_MarksAParentCurrentForDeclaredChildViews_Item = {
      groups: [{
        id: 'overview',
        label: 'Overview',
        pages: [{
          activeViews: ['security'],
          id: 'overview',
          label: 'Overview',
        }],
      }],
      icon: 'overview',
      id: 'overview',
      label: 'Overview',
    };

    expect(navigationItemHoldsView(item, 'overview')).toBe(true);

    expect(navigationItemHoldsView(item, 'security')).toBe(true);

    expect(navigationItemHoldsView(item, 'containers')).toBe(false);

    return;
  });

  it('uses short labels only in phone bar', () => {
    const item: Tests_Web_Navigation_DashboardNavigation_UsesShortLabelsOnlyInPhoneBar_Item = {
      groups: [{
        id: 'access',
        label: 'Access tokens',
        pages: [{
          id: 'access',
          label: 'Access tokens',
        }],
      }],
      icon: 'key',
      id: 'access',
      label: 'Access tokens',
      shortLabel: 'Tokens',
    };

    expect(item['label']).toBe('Access tokens');

    expect(phoneNavigationLabel(item)).toBe('Tokens');

    return;
  });

  it('maps every full console page through the app path table', () => {
    expect(appNavigationPaths).toEqual({
      account: '/account',
      accessTokens: '/access-tokens',
      containers: '/containers',
      history: '/history',
      notifications: '/notifications',
      overview: '/overview',
      root: '/',
      settings: '/settings',
    });

    expect(resolveAppNavigationPath('/')['route']).toMatchObject({
      path: '/',
      view: 'overview',
    });

    expect(resolveAppNavigationPath('/overview')['route']).toEqual(appRouteForView('overview'));

    expect(resolveAppNavigationPath('/containers')['route']).toEqual(appRouteForView('containers'));

    expect(resolveAppNavigationPath('/history')['route']).toEqual(appRouteForView('history'));

    expect(resolveAppNavigationPath('/settings')['route']).toEqual(appRouteForView('settings'));

    expect(resolveAppNavigationPath('/access-tokens')['route']).toEqual(appRouteForView('access'));

    expect(resolveAppNavigationPath('/notifications')['route']).toEqual(appRouteForView('notifications'));

    expect(resolveAppNavigationPath('/account')['route']).toEqual(appRouteForView('security'));

    expect(resolveAppNavigationPath('/missing')).toEqual({
      path: '/overview',
      replace: true,
      route: appRouteForView('overview'),
    });

    return;
  });

  return;
});

describe('browser history', () => {
  it('pushes page entries and restores them with Back and Forward', () => {
    const fixture: Tests_Web_Navigation_HistoryFixture = createHistoryBrowser('/');
    const routeState: Tests_Web_Navigation_RouteState = {
      value: resolveAppNavigationPath('/')['route'],
    };
    /**
     * Navigation - Remember Route.
     *
     * Records each route published by initial and popstate navigation.
     * Assertions read the same mutable holder after every transition.
     *
     * @param {Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_RememberRoute_Route} route - Route.
     *
     * @returns {Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_RememberRoute_Returns}
     *
     * @since 1.1.0
     */
    const rememberRoute: Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_RememberRoute = (route: Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_RememberRoute_Route): Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_RememberRoute_Returns => {
      routeState.value = route;

      return;
    };
    const stop: Tests_Web_Navigation_BrowserHistory_PushesPageEntriesAndRestoresThemWithBackAndForward_Stop = startNavigationHistory(
      fixture['browser'],
      resolveAppNavigationPath,
      rememberRoute,
    );
    const containersRoute: Web_AppNavigation_Route = appRouteForView('containers');

    pushNavigationPath(fixture['browser'], containersRoute['path']);
    applyNavigationPath(fixture['browser'], resolveAppNavigationPath, rememberRoute);

    const settingsRoute: Web_AppNavigation_Route = appRouteForView('settings');

    pushNavigationPath(fixture['browser'], settingsRoute['path']);
    applyNavigationPath(fixture['browser'], resolveAppNavigationPath, rememberRoute);

    expect(fixture['entries']).toEqual([
      '/',
      '/containers',
      '/settings',
    ]);

    expect(routeState['value']).toEqual(settingsRoute);

    fixture.back();

    expect(routeState['value']).toEqual(containersRoute);

    expect(fixture['browser']['location']['pathname']).toBe('/containers');

    fixture.forward();

    expect(routeState['value']).toEqual(settingsRoute);

    expect(fixture['browser']['location']['pathname']).toBe('/settings');

    stop();

    return;
  });

  it('replaces an unknown path with the first page', () => {
    const fixture: Tests_Web_Navigation_HistoryFixture = createHistoryBrowser('/missing');
    const routeState: Tests_Web_Navigation_RouteState = {
      value: resolveAppNavigationPath('/')['route'],
    };
    const stop: Tests_Web_Navigation_BrowserHistory_ReplacesAnUnknownPathWithTheFirstPage_Stop = startNavigationHistory(
      fixture['browser'],
      resolveAppNavigationPath,
      (route) => {
        routeState.value = route;

        return;
      },
    );

    expect(fixture['entries']).toEqual(['/overview']);

    expect(fixture['browser']['location']['pathname']).toBe('/overview');

    expect(routeState['value']).toEqual(appRouteForView('overview'));

    stop();

    return;
  });

  it('restores the requested address after sign-in or first-run setup', () => {
    const fixture: Tests_Web_Navigation_HistoryFixture = createHistoryBrowser('/account');
    const routeState: Tests_Web_Navigation_RouteState = {
      value: resolveAppNavigationPath('/')['route'],
    };
    /**
     * Navigation - Remember Route.
     *
     * Records repeated address application around authentication completion.
     * The stable holder verifies those applications do not change history.
     *
     * @param {Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_RememberRoute_Route} route - Route.
     *
     * @returns {Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_RememberRoute_Returns}
     *
     * @since 1.1.0
     */
    const rememberRoute: Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_RememberRoute = (route: Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_RememberRoute_Route): Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_RememberRoute_Returns => {
      routeState.value = route;

      return;
    };
    const stop: Tests_Web_Navigation_BrowserHistory_RestoresTheRequestedAddressAfterSignInOrFirstRunSetup_Stop = startNavigationHistory(
      fixture['browser'],
      resolveAppNavigationPath,
      rememberRoute,
    );

    applyNavigationPath(fixture['browser'], resolveAppNavigationPath, rememberRoute);
    applyNavigationPath(fixture['browser'], resolveAppNavigationPath, rememberRoute);

    expect(fixture['entries']).toEqual(['/account']);

    expect(routeState['value']).toEqual(appRouteForView('security'));

    stop();

    return;
  });

  return;
});

describe('navigation sheet stack', () => {
  it('opens pushes pops and closes without mutation', () => {
    const groupedItem: Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_GroupedItem = {
      groups: [{
        id: 'settings',
        label: 'Settings',
        pages: [
          {
            id: 'access',
            label: 'Access tokens',
          },
          {
            id: 'notifications',
            label: 'Notifications',
          },
        ],
      }],
      icon: 'settings',
      id: 'settings',
      isGroup: true,
      label: 'Settings',
    };
    const moreLevel: Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_MoreLevel = createMoreNavSheetLevel([groupedItem]);
    const childLevel: Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_ChildLevel = createNavSheetLevel(groupedItem, 'More');
    const rootStack: Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_RootStack = openNavSheetStack(moreLevel);
    const pushedStack: Tests_Web_Navigation_NavigationSheetStack_OpensPushesPopsAndClosesWithoutMutation_PushedStack = pushNavSheetStack(rootStack, childLevel);

    expect(rootStack).toEqual([moreLevel]);

    expect(pushedStack).toEqual([
      moreLevel,
      childLevel,
    ]);

    expect(popNavSheetStack(pushedStack)).toEqual([moreLevel]);

    expect(popNavSheetStack(rootStack)).toBe(rootStack);

    expect(closeNavSheetStack()).toEqual([]);

    return;
  });

  return;
});
