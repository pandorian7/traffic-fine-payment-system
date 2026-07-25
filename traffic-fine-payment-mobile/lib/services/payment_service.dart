import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../core/api_client.dart';

class PaymentService {
  static Future<Map<String, dynamic>?> processPayment({
    required String referenceNumber,
    required int categoryId,
    required String paymentMethod,
  }) async {
    try {
      // Simulate backend payment and mark local mock fine as PAID
      SharedPreferences prefs = await SharedPreferences.getInstance();
      String? mockData = prefs.getString('mock_fine_$referenceNumber');
      if (mockData != null) {
        Map<String, dynamic> fineData = jsonDecode(mockData);
        fineData['status'] = 'PAID';
        await prefs.setString('mock_fine_$referenceNumber', jsonEncode(fineData));
        
        // Return mock success
        return {
          "status": "SUCCESS",
          "message": "Payment processed successfully",
        };
      }

      // Fallback
      final response = await ApiClient.dio.post(
        '/payments',
        data: {
          'referenceNumber': referenceNumber,
          'categoryId': categoryId,
          'paymentMethod': paymentMethod,
        },
      );
      if (response.data['success'] == true) {
        return response.data['data'] as Map<String, dynamic>;
      }
    } catch (e) {
      // Return null or handle error
    }
    return null;
  }
}
