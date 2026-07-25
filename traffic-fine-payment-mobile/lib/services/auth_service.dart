import 'package:dio/dio.dart';
import '../core/api_client.dart';
import '../core/storage_service.dart';

class AuthService {
  static Future<String?> login(
    String email,
    String password,
    String role,
  ) async {
    try {
      final response = await ApiClient.dio.post(
        '/auth/login',
        data: {
          "email": email.trim(),
          "password": password.trim(),
        },
      );

      if (response.data['success'] == true) {
        await StorageService.saveRole(role);
        return null; // null means success
      }
      return response.data['message'] ?? 'Login failed';
    } on DioException catch (e) {
      final data = e.response?.data;
      if (data is Map && data['message'] != null) {
        return data['message'].toString();
      }
      return e.message ?? 'Login failed due to connection error';
    } catch (e) {
      return e.toString();
    }
  }

  static Future<String?> register({
    required String email,
    required String password,
    required String fullName,
    required String phoneNumber,
    required String licenseNumber,
    required String nic,
  }) async {
    try {
      final requestData = {
        "email": email.trim(),
        "password": password.trim(),
        "full_name": fullName.trim(),
        "phone_number": phoneNumber.trim(),
        "license_number": licenseNumber.trim(),
        "nic": nic.trim(),
      };

      final response = await ApiClient.dio.post(
        '/auth/register',
        data: requestData,
      );

      if (response.data['success'] == true) {
        return null; // null means success
      }
      return response.data['message'] ?? 'Registration failed';
    } on DioException catch (e) {
      final data = e.response?.data;
      if (data is Map && data['message'] != null) {
        return data['message'].toString();
      }
      return e.message ?? 'Registration failed due to connection error';
    } catch (e) {
      return e.toString();
    }
  }


  static Future<void> logout() async {
    try {
      await ApiClient.dio.post('/auth/logout');
    } catch (_) {}

    ApiClient.clearCookie();
    await StorageService.clear();
  }

}