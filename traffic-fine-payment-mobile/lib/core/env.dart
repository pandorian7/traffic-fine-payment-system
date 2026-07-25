import 'package:flutter/foundation.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

class Env {
  static Future<void> load() async {
    try {
      await dotenv.load(fileName: ".env");
    } catch (e) {
      // Non-fatal: callers pass a fallback, so the app still runs without .env.
      debugPrint("Failed to load .env using flutter_dotenv: $e");
    }
  }

  static String get(String key, {String fallback = ''}) {
    return dotenv.env[key] ?? fallback;
  }
}
