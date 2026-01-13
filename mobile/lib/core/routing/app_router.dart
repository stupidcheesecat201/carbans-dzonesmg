import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../features/auth/auth_controller.dart';
import '../../features/auth/login_page.dart';
import '../../features/shell/shell_page.dart';
import '../../features/home/home_page.dart';
import '../../features/deposit/deposit_page.dart';
import '../../features/deposit/flow/new_deposit_capture_page.dart';
import '../../features/deposit/flow/new_deposit_review_page.dart';
import '../../features/deposit/flow/deposit_detail_page.dart';
import '../../features/history/history_page.dart';
import '../../features/setting/setting_page.dart';
import 'route_names.dart';

final appRouterProvider = Provider<GoRouter>((ref) {
  final isLoggedIn = ref.watch(isLoggedInProvider);

  return GoRouter(
    initialLocation: RouteNames.login,
    debugLogDiagnostics: true,
    redirect: (context, state) {
      final goingToLogin = state.matchedLocation == RouteNames.login;

      if (!isLoggedIn && !goingToLogin) return RouteNames.login;
      if (isLoggedIn && goingToLogin) return RouteNames.home;

      return null;
    },
    routes: [
      GoRoute(
        path: RouteNames.login,
        builder: (context, state) => const LoginPage(),
      ),

      // 4-tab shell
      StatefulShellRoute.indexedStack(
        builder: (context, state, navShell) => ShellPage(navigationShell: navShell),
        branches: [
          // HOME TAB
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: RouteNames.home,
                builder: (context, state) => const HomePage(),
              ),
            ],
          ),

          // DEPOSIT TAB + nested flow
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: RouteNames.deposit,
                builder: (context, state) => const DepositPage(),
                routes: [
                  GoRoute(
                    path: 'capture',
                    builder: (context, state) => const NewDepositCapturePage(),
                  ),
                  GoRoute(
                    path: 'review',
                    builder: (context, state) => const NewDepositReviewPage(),
                  ),
                  GoRoute(
                    path: 'detail',
                    builder: (context, state) => const DepositDetailPage(),
                  ),
                ],
              ),
            ],
          ),

          // HISTORY TAB
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: RouteNames.history,
                builder: (context, state) => const HistoryPage(),
              ),
            ],
          ),

          // SETTING TAB
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: RouteNames.setting,
                builder: (context, state) => const SettingPage(),
              ),
            ],
          ),
        ],
      ),
    ],
    errorBuilder: (context, state) => Scaffold(
      body: Center(child: Text('Route error: ${state.error}')),
    ),
  );
});
