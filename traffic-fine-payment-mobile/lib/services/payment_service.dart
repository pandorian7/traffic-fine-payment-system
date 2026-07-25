import '../core/api_client.dart';
import 'auth_service.dart' show ApiException;

class PaymentService {
  /// POST /api/payments — public endpoint used for on-the-spot payment.
  ///
  /// The amount is derived server-side from the fine, so it is deliberately
  /// not sent. On success the backend marks the fine PAID and notifies the
  /// issuing officer.
  static Future<Map<String, dynamic>> processPayment({
    required String referenceNumber,
    required int categoryId,
    String paymentMethod = 'MOBILE',
  }) async {
    final response = await ApiClient.dio.post(
      '/payments',
      data: {
        'reference_number': referenceNumber.trim(),
        'category_id': categoryId,
        'payment_method': paymentMethod,
      },
    );

    final body = response.data;
    if (body is! Map || body['success'] != true || body['data'] == null) {
      throw ApiException(_messageOf(body, 'Payment could not be processed'));
    }
    return Map<String, dynamic>.from(body['data'] as Map);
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
