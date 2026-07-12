import 'package:flutter/material.dart';
import '../models/fine.dart';
import '../screens/home_screen.dart';
import '../screens/login_screen.dart';
import '../screens/profile_screen.dart';
import '../screens/payment_history_screen.dart';
import '../screens/payment_screen.dart';
import '../screens/payment_success_screen.dart';
import '../screens/fine_details_screen.dart';
import '../screens/fine_search_screen.dart';
import '../screens/splash_screen.dart';

class AppRoutes {
  static Map<String, WidgetBuilder> routes = {
    '/': (context) => SplashScreen(),
    '/login': (context) => LoginScreen(),
    '/home': (context) => const HomeScreen(),
    '/search': (context) => const FineSearchScreen(),
    '/details': (context) {
      final args = ModalRoute.of(context)?.settings.arguments as Fine?;
      return FineDetailsScreen(fine: args);
    },
    '/payment': (context) {
      final args = ModalRoute.of(context)?.settings.arguments;
      return PaymentScreen(fine: args);
    },
    '/success': (context) => PaymentSuccessScreen(),
    '/history': (context) => PaymentHistoryScreen(),
    '/payment-history': (context) => PaymentHistoryScreen(),
    '/profile': (context) => ProfileScreen(),
  };
}
