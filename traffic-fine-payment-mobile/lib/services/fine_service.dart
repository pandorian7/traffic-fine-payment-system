import '../core/api_client.dart';
import '../models/fine.dart';

class FineService {
  static Future<List<Fine>> getFines() async {
    final response = await ApiClient.dio.get('/fines');
    final List data = response.data as List;
    return data.map((e) => Fine.fromJson(e)).toList();
  }

  static Future<Fine> getFineDetail(String id) async {
    final response = await ApiClient.dio.get('/fines/\$id');
    return Fine.fromJson(response.data);
  }
}
