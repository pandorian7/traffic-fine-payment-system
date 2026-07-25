import 'package:dio/dio.dart';
import '../core/api_client.dart';
import 'auth_service.dart' show ApiException;

/// Fine endpoints.
///
/// Every method talks to the backend directly. Request bodies use snake_case
/// because the backend sets
/// `spring.jackson.property-naming-strategy=SNAKE_CASE`; sending camelCase
/// binds every field to null and fails validation with 400.
class FineService {
  /// POST /api/fines/lookup — public. Used by the driver payment flow.
  static Future<Map<String, dynamic>> lookupFine(
    String referenceNumber,
    int categoryId,
  ) async {
    final response = await ApiClient.dio.post(
      '/fines/lookup',
      data: {
        'reference_number': referenceNumber.trim(),
        'category_id': categoryId,
      },
    );
    return _unwrapObject(response, 'Fine not found');
  }

  /// GET /api/fines/my-fines — fines issued against the logged-in driver.
  static Future<List<dynamic>> getMyFines() async {
    final response = await ApiClient.dio.get('/fines/my-fines');
    return _unwrapList(response);
  }

  /// GET /api/categories — public. Populates the category dropdown.
  static Future<List<dynamic>> getCategories() async {
    final response = await ApiClient.dio.get('/categories');
    return _unwrapList(response);
  }

  /// GET /api/fines/issued — fines issued by the logged-in officer.
  static Future<List<dynamic>> getIssuedFines() async {
    final response = await ApiClient.dio.get('/fines/issued');
    final fines = _unwrapList(response);

    // Newest first. issued_at is ISO-8601 from the backend.
    fines.sort((a, b) {
      final dateA = DateTime.tryParse(a['issued_at']?.toString() ?? '');
      final dateB = DateTime.tryParse(b['issued_at']?.toString() ?? '');
      if (dateA == null && dateB == null) return 0;
      if (dateA == null) return 1;
      if (dateB == null) return -1;
      return dateB.compareTo(dateA);
    });

    return fines;
  }

  /// GET /api/fines/driver-lookup — officer-only. Resolves a driving licence
  /// number to that driver's profile, so the officer never has to know a UUID.
  static Future<Map<String, dynamic>> lookupDriverByLicense(
    String licenseNumber,
  ) async {
    final response = await ApiClient.dio.get(
      '/fines/driver-lookup',
      queryParameters: {'licenseNumber': licenseNumber.trim().toUpperCase()},
    );
    return _unwrapObject(
      response,
      'No driver found with licence $licenseNumber',
    );
  }

  /// POST /api/fines — officer-only. Returns the new fine's reference number.
  ///
  /// The driver may be identified by either [driverId] or [licenseNumber];
  /// the backend accepts whichever is supplied.
  static Future<String> createFine({
    required String vehicleNumber,
    required String fineCategory,
    required String district,
    required int amount,
    required DateTime dueAt,
    String? driverId,
    String? licenseNumber,
    double? longitude,
    double? latitude,
  }) async {
    final response = await ApiClient.dio.post(
      '/fines',
      data: {
        'vehicle_number': vehicleNumber.trim(),
        'fine_category': fineCategory,
        'district': district,
        'amount': amount,
        'due_at': dueAt.toIso8601String(),
        if (driverId != null && driverId.isNotEmpty) 'driver_id': driverId,
        if (licenseNumber != null && licenseNumber.isNotEmpty)
          'license_number': licenseNumber.trim().toUpperCase(),
        'longitude': ?longitude,
        'latitude': ?latitude,
      },
    );

    final data = _unwrapObject(response, 'Could not issue the fine');
    final reference = data['reference_id'];
    if (reference == null) {
      throw ApiException('The fine was created but no reference was returned.');
    }
    return reference.toString();
  }

  // ── envelope helpers ──────────────────────────────────────────────

  static Map<String, dynamic> _unwrapObject(
    Response response,
    String fallbackMessage,
  ) {
    final body = response.data;
    if (body is! Map || body['success'] != true || body['data'] == null) {
      throw ApiException(_messageOf(body, fallbackMessage));
    }
    return Map<String, dynamic>.from(body['data'] as Map);
  }

  static List<dynamic> _unwrapList(Response response) {
    final body = response.data;
    if (body is! Map || body['success'] != true) {
      throw ApiException(_messageOf(body, 'Could not load data'));
    }
    final data = body['data'];
    return data is List ? List<dynamic>.from(data) : <dynamic>[];
  }

  static String _messageOf(dynamic body, String fallback) {
    if (body is Map &&
        body['message'] is String &&
        (body['message'] as String).isNotEmpty) {
      return body['message'] as String;
    }
    return fallback;
  }
}
