import 'package:dio/dio.dart';
import 'storage_service.dart';

/// Thin Dio wrapper around the TrafficSL backend.
///
/// The backend authenticates with an HttpOnly `access_token` cookie rather
/// than a bearer token, so this client captures `set-cookie` from every
/// response and replays it on subsequent requests. The cookie is persisted so
/// a session survives an app restart.
class ApiClient {
  static late Dio dio;
  static String? _cookie;

  static Future<void> init() async {
    dio = Dio(
      BaseOptions(
        baseUrl: "http://10.0.2.2:8080/api",
        connectTimeout: const Duration(seconds: 10),
        receiveTimeout: const Duration(seconds: 10),
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        // Let non-5xx responses resolve so services can read the backend's
        // ApiResponse envelope (which carries a useful `message`) instead of
        // only seeing a DioException.
        validateStatus: (status) => status != null && status < 500,
      ),
    );

    _cookie = await StorageService.getCookie();

    dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) {
          if (_cookie != null) {
            options.headers['cookie'] = _cookie;
          }
          return handler.next(options);
        },
        onResponse: (response, handler) async {
          final cookies = response.headers['set-cookie'];
          if (cookies != null && cookies.isNotEmpty) {
            _cookie = cookies.join('; ');
            await StorageService.saveCookie(_cookie!);
          }
          return handler.next(response);
        },
      ),
    );
  }

  /// Drops the session cookie in memory and on disk.
  static Future<void> clearSession() async {
    _cookie = null;
    await StorageService.clear();
  }

  /// True when a session cookie is present. Only indicates that the user has
  /// logged in before — the backend still decides whether it is still valid.
  static bool get hasSession => _cookie != null && _cookie!.isNotEmpty;
}
