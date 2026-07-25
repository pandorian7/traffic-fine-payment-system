import 'package:shared_preferences/shared_preferences.dart';

/// Local persistence for the session.
///
/// The backend issues an HttpOnly cookie rather than a bearer token, so the
/// cookie is what gets stored. The role is cached alongside it purely to route
/// the user to the right home screen on launch — it is read from
/// `GET /api/auth/me`, never asserted by the client.
class StorageService {
  static const String _cookieKey = "session_cookie";
  static const String _roleKey = "role";

  static Future<void> saveCookie(String cookie) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_cookieKey, cookie);
  }

  static Future<String?> getCookie() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString(_cookieKey);
  }

  /// Stores the role reported by the backend, e.g. OFFICER, USER, ADMIN.
  static Future<void> saveRole(String role) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_roleKey, role);
  }

  static Future<String?> getRole() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString(_roleKey);
  }

  static Future<void> clear() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_cookieKey);
    await prefs.remove(_roleKey);
  }
}
