import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../core/api_client.dart';

class FineService {
  static Future<Map<String, dynamic>?> lookupFine(String referenceNumber, int categoryId) async {
    try {
      // First try to check our local mock database (SharedPreferences)
      SharedPreferences prefs = await SharedPreferences.getInstance();
      String? mockData = prefs.getString('mock_fine_$referenceNumber');
      if (mockData != null) {
        return jsonDecode(mockData) as Map<String, dynamic>;
      }

      // Fallback to backend (even though it's commented out in Spring Boot)
      final response = await ApiClient.dio.post(
        '/fines/lookup',
        data: {
          'referenceNumber': referenceNumber,
          'categoryId': categoryId,
        },
      );
      
      if (response.data['success'] == true) {
        return response.data['data'] as Map<String, dynamic>;
      }
    } catch (e) {
      // Ignore errors for disabled endpoint
    }
    return null;
  }

  static Future<List<dynamic>> getDriverFines() async {
    try {
      final response = await ApiClient.dio.get('/driver/fines');
      if (response.data['success'] == true) {
        return response.data['data'] as List<dynamic>;
      }
    } catch (e) {
      // Fallback or empty list
    }
    return [];
  }

  static Future<List<dynamic>> getCategories() async {
    try {
      final response = await ApiClient.dio.get('/categories');
      if (response.data['success'] == true) {
        return response.data['data'] as List<dynamic>;
      }
    } catch (e) {
      // Fallback
    }
    return [];
  }

  static Future<List<dynamic>> getIssuedFines() async {
    List<dynamic> finesList = [];
    
    try {
      final response = await ApiClient.dio.get('/fines/issued');
      if (response.data['success'] == true) {
        finesList.addAll(response.data['data'] as List<dynamic>);
      }
    } catch (e) {
      // Backend failed, rely on mock data
    }
    
    // Check SharedPreferences for any mocked fines issued in this session
    try {
      SharedPreferences prefs = await SharedPreferences.getInstance();
      final keys = prefs.getKeys().where((k) => k.startsWith('mock_fine_'));
      for (String key in keys) {
        final mockData = prefs.getString(key);
        if (mockData != null) {
          finesList.add(jsonDecode(mockData));
        }
      }
    } catch (e) {
      // Ignore prefs error
    }
    
    // Sort so newest are first
    finesList.sort((a, b) {
      final dateA = DateTime.tryParse(a['issued_date']?.toString() ?? '') ?? DateTime.now();
      final dateB = DateTime.tryParse(b['issued_date']?.toString() ?? '') ?? DateTime.now();
      return dateB.compareTo(dateA); // Descending order
    });
    
    return finesList;
  }

  static Future<String?> createFine(Map<String, dynamic> fineData) async {
    try {
      final response = await ApiClient.dio.post('/fines', data: fineData);
      if (response.data['success'] == true) {
        String ref = response.data['data']['reference_id'].toString();
        
        // Mock save to shared preferences to bridge the gap
        SharedPreferences prefs = await SharedPreferences.getInstance();
        
        // Prepare mock data mapping for lookup screen
        Map<String, dynamic> mockRecord = {
          "reference_number": ref,
          "category": fineData['fine_category'],
          "violation": "${fineData['fine_category']} Violation",
          "amount": (fineData['amount'] as num).toDouble(),
          "status": "PENDING",
          "district": fineData['district'],
          "officer": "Traffic Police Officer", // Mock
          "issued_date": DateTime.now().toString(),
        };
        
        await prefs.setString('mock_fine_$ref', jsonEncode(mockRecord));
        
        return ref;
      }
      return null;
    } catch (e) {
      print("Create fine error: $e");
      return null;
    }
  }
}
