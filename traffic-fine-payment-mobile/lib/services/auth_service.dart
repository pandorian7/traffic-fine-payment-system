import 'package:dio/dio.dart';
import '../core/api_client.dart';

class ApiException implements Exception {
  final String message;

  ApiException(this.message);

  @override
  String toString() {
    return message;
  }
}

class AuthService {
  static Dio get dio => ApiClient.dio;

  static String getErrorMessage(DioException e) {
    if (e.response?.data is Map) {
      return e.response?.data["message"] ??
          e.response?.data["error"] ??
          "Something went wrong";
    }

    return "Server connection failed";
  }

  // ==========================
  // DRIVER REGISTRATION
  // ==========================

  static Future<void> register({
    required String fullName,

    required String email,

    required String password,

    required String phoneNumber,
  }) async {
    try {
      print({
        "full_name": fullName,
        "email": email,
        "password": password,
        "phone_number": phoneNumber,
      });
      await dio.post(
        "/auth/register",
        data: {
          "full_name": fullName,
          "email": email,
          "password": password,
          "phone_number": phoneNumber,
        },
      );
    } on DioException catch (e) {
      print("BACKEND RESPONSE:");
      print(e.response?.data);

      throw ApiException(e.response?.data.toString() ?? "Registration failed");
    }
  }

  // ==========================
  // LOGIN
  // ==========================

  static Future<void> login({
    required String email,

    required String password,
  }) async {
    try {
      await dio.post(
        "/auth/login",

        data: {"email": email, "password": password},
      );
    } on DioException catch (e) {
      throw ApiException(getErrorMessage(e));
    }
  }

  // ==========================
  // GET LOGGED USER
  // ==========================

  static Future<Map<String, dynamic>> getCurrentUser() async {
    try {
      final response = await dio.get("/users/me");

      return response.data;
    } on DioException catch (e) {
      throw ApiException(getErrorMessage(e));
    }
  }

  // ==========================
  // LOGOUT
  // ==========================

  static Future<void> logout() async {
    try {
      await dio.post("/auth/logout");
    } on DioException catch (e) {
      throw ApiException(getErrorMessage(e));
    }
  }
}
