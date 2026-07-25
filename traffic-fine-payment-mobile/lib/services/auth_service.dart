import 'package:dio/dio.dart';
import '../core/api_client.dart';
import '../core/storage_service.dart';

/// Raised when the backend rejects a request. Carries the `message` from the
/// backend's ApiResponse envelope so screens can show something useful.
class ApiException implements Exception {
  final String message;
  ApiException(this.message);

  @override
  String toString() => message;
}

class AuthService {
  /// Logs in and then resolves the caller's real role from the server.
  ///
  /// The role is deliberately not a parameter: it comes from
  /// `GET /api/auth/me`, so an officer screen cannot be reached by simply
  /// picking "Police Officer" in a dropdown.
  ///
  /// Returns the role string (OFFICER, ADMIN, USER).
  static Future<String> login(String email, String password) async {
    final response = await ApiClient.dio.post(
      '/auth/login',
      data: {
        "email": email.trim(),
        "password": password.trim(),
      },
    );

    if (response.data is! Map || response.data['success'] != true) {
      throw ApiException(_messageOf(response, 'Invalid email or password'));
    }

    final profile = await getCurrentUser();
    final role = (profile['role'] ?? 'USER').toString().toUpperCase();
    await StorageService.saveRole(role);
    return role;
  }

  /// GET /api/auth/me — the authenticated user's profile.
  static Future<Map<String, dynamic>> getCurrentUser() async {
    final response = await ApiClient.dio.get('/auth/me');

    if (response.data is! Map || response.data['success'] != true) {
      throw ApiException(_messageOf(response, 'Could not load your profile'));
    }
    return Map<String, dynamic>.from(response.data['data'] as Map);
  }

  /// Registers a driver account. Licence and NIC are optional on the API, but
  /// the driver flow depends on the licence, so callers should supply it.
  static Future<void> register({
    required String email,
    required String password,
    required String fullName,
    required String phoneNumber,
    String? licenseNumber,
    String? nic,
  }) async {
    final response = await ApiClient.dio.post(
      '/auth/register',
      data: {
        "email": email.trim(),
        "password": password.trim(),
        "full_name": fullName.trim(),
        "phone_number": _toE164(phoneNumber),
        if (licenseNumber != null && licenseNumber.trim().isNotEmpty)
          "license_number": licenseNumber.trim().toUpperCase(),
        if (nic != null && nic.trim().isNotEmpty)
          "nic": nic.trim().toUpperCase(),
      },
    );

    if (response.data is! Map || response.data['success'] != true) {
      throw ApiException(_messageOf(response, 'Registration failed'));
    }
  }

  static Future<void> logout() async {
    try {
      await ApiClient.dio.post('/auth/logout');
    } catch (_) {
      // Clearing the local session matters more than the server round-trip.
    }
    await ApiClient.clearSession();
  }

  /// The backend accepts 07XXXXXXXX, 7XXXXXXXX or +94XXXXXXXXX, but only the
  /// +94 form reaches Twilio, so normalise before sending.
  static String _toE164(String phone) {
    final trimmed = phone.trim().replaceAll(RegExp(r'[\s-]'), '');
    if (trimmed.startsWith('+94')) return trimmed;
    if (trimmed.startsWith('0')) return '+94${trimmed.substring(1)}';
    if (trimmed.startsWith('94')) return '+$trimmed';
    return '+94$trimmed';
  }

  /// Pulls `message` out of the backend envelope, falling back to a default.
  static String _messageOf(Response response, String fallback) {
    final data = response.data;
    if (data is Map &&
        data['message'] is String &&
        (data['message'] as String).isNotEmpty) {
      return data['message'] as String;
    }
    return fallback;
  }
}
