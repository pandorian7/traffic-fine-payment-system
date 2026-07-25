import 'dart:convert';
import 'package:dio/dio.dart';
import 'env.dart';
import 'storage_service.dart';

class ApiClient {
  static late Dio dio;
  static String? _cookie;

  static void clearCookie() {
    _cookie = null;
  }

  static Future<void> init() async {
    final baseUrl = Env.get('API_BASE_URL', fallback: 'http://10.0.2.2:8080/api');
    _cookie = await StorageService.getToken();

    dio = Dio(
      BaseOptions(
        baseUrl: baseUrl,
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
      ),
    );

    dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) {
          if (_cookie != null) {
            options.headers['cookie'] = _cookie;
            
            // Mock the /driver/profile endpoint by decoding the backend JWT
            if (options.path.contains('/driver/profile')) {
              try {
                final match = RegExp(r'access_token=([^;]+)').firstMatch(_cookie!);
                if (match != null) {
                  final token = match.group(1)!;
                  final parts = token.split('.');
                  if (parts.length >= 2) {
                    final payloadString = parts[1];
                    final normalized = base64Url.normalize(payloadString);
                    final decoded = utf8.decode(base64Url.decode(normalized));
                    final payload = jsonDecode(decoded);
                    
                    return handler.resolve(Response(
                      requestOptions: options,
                      statusCode: 200,
                      data: {
                        "success": true,
                        "data": {
                          "email": payload['sub'] ?? 'Unknown',
                          "full_name": payload['role'] == 'officer' ? "Traffic Officer" : "Registered Driver",
                        }
                      }
                    ));
                  }
                }
              } catch (e) {
                // Let it fall through to backend if decoding fails
              }
            }
          }
          return handler.next(options);
        },
        onResponse: (response, handler) {
          final cookies = response.headers['set-cookie'];
          if (cookies != null && cookies.isNotEmpty) {
            _cookie = cookies.join('; ');
            StorageService.saveToken(_cookie!);
          }
          return handler.next(response);
        },
      )
    );

    dio.interceptors.add(
      LogInterceptor(
        requestBody: true,
        responseBody: true,
      ),
    );
  }
}