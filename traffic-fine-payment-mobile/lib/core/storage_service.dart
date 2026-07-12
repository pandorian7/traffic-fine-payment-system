import 'package:shared_preferences/shared_preferences.dart';

class StorageService {
  static const _tokenKey = 'jwt_token';
  static const _loggedInKey = 'logged_in';
  static Future<SharedPreferences> _prefs() async =>
      SharedPreferences.getInstance();

  static Future<void> saveToken(String token) async {
    final prefs = await _prefs();
    await prefs.setString(_tokenKey, token);
  }

  static Future<String?> getToken() async {
    final prefs = await _prefs();
    return prefs.getString(_tokenKey);
  }

  static Future<void> deleteToken() async {
    final prefs = await _prefs();
    await prefs.remove(_tokenKey);
  }

  static Future<void> markLoggedIn() async {
    final prefs = await _prefs();
    await prefs.setBool(_loggedInKey, true);
  }

  static Future<void> clearLogin() async {
    final prefs = await _prefs();
    await prefs.remove(_loggedInKey);
  }

  static Future<void> clear() async {
    final prefs = await _prefs();
    await prefs.remove(_tokenKey);
    await prefs.remove(_loggedInKey);
  }

  static Future<bool> isLoggedIn() async {
    final prefs = await _prefs();
    return prefs.getBool(_loggedInKey) == true;
  }
}
