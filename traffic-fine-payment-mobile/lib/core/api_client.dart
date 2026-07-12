import 'package:dio/dio.dart';
import 'package:cookie_jar/cookie_jar.dart';
import 'package:dio_cookie_manager/dio_cookie_manager.dart';


class ApiClient {

  static late Dio dio;

  static final CookieJar cookieJar = CookieJar();



  static Future<void> init() async {

    dio = Dio(
      BaseOptions(
        baseUrl: "http://10.0.2.2:8080/api",
        headers: {
          "Content-Type": "application/json",
        },
      ),
    );


    dio.interceptors.add(
      CookieManager(cookieJar),
    );

  }

}