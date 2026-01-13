import 'package:flutter_riverpod/flutter_riverpod.dart';

class AppUser {
  final String id;
  final String email;
  const AppUser({required this.id, required this.email});
}

class AuthController extends Notifier<AppUser?> {
  @override
  AppUser? build() => null; // default: logged out

  Future<void> login({required String email, required String password}) async {
    // TODO: replace with Supabase Auth
    // MVP: dummy login
    state = AppUser(id: 'u_001', email: email);
  }

  Future<void> logout() async {
    state = null;
  }
}

final authControllerProvider =
    NotifierProvider<AuthController, AppUser?>(() => AuthController());

final isLoggedInProvider = Provider<bool>((ref) {
  return ref.watch(authControllerProvider) != null;
});
