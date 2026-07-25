import 'package:flutter/material.dart';
import 'core/routes.dart';
import 'core/api_client.dart';

import 'core/env.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await Env.load();
  await ApiClient.init();

  runApp(const TrafficFineApp());
}

class TrafficFineApp extends StatelessWidget {
  const TrafficFineApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Traffic Fine System',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),

      initialRoute: '/',
      routes: AppRoutes.routes,
    );
  }
}