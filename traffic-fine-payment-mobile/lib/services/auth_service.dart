import '../core/api_client.dart';
import '../core/storage_service.dart';

class AuthService {

  static Future<bool> login(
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
        return true;
      }
      return false;

    } catch (e) {

      print("Login error: $e");
      return false;

    }
  }


  static Future<bool> register({

    required String email,
    required String password,
    required String fullName,
    required String phoneNumber,

  }) async {

    try {

      final requestData = {

        "email": email.trim(),
        "password": password.trim(),
        "full_name": fullName.trim(),
        "phone_number": phoneNumber.trim(),

      };


      print("Register Request:");
      print(requestData);


      final response = await ApiClient.dio.post(
        '/auth/register',
        data: requestData,
      );


      print("Register Response:");
      print(response.data);


      return response.data['success'] == true;


    } catch (e) {

      print("Register error: $e");
      return false;

    }

  }


  static Future<void> logout() async {

    try {

      await ApiClient.dio.post('/auth/logout');

    } catch (_) {}


    await StorageService.clear();

  }

}