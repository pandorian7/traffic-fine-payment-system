import 'package:flutter/material.dart';
import '../models/fine.dart';
import '../services/fine_service.dart';
import '../widgets/bottom_navbar.dart';

class FineListScreen extends StatefulWidget {
  const FineListScreen({super.key});

  @override
  State<FineListScreen> createState() => _FineListScreenState();
}

class _FineListScreenState extends State<FineListScreen> {
  late Future<List<Fine>> _finesFuture;

  @override
  void initState() {
    super.initState();
    _finesFuture = FineService.getFines();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFF),
      appBar: AppBar(
        backgroundColor: const Color(0xFFF8FAFF),
        elevation: 0,
        title: const Text(
          'Your Fines',
          style: TextStyle(color: Colors.black, fontWeight: FontWeight.bold),
        ),
        leading: const SizedBox.shrink(),
      ),
      body: FutureBuilder<List<Fine>>(
        future: _finesFuture,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return Center(child: Text('Error: ${snapshot.error}'));
          }
          final fines = snapshot.data ?? [];
          if (fines.isEmpty) {
            return const Center(child: Text('No fines found'));
          }
          return ListView.separated(
            padding: const EdgeInsets.all(16),
            itemCount: fines.length,
            separatorBuilder: (_, index) => const SizedBox(height: 12),
            itemBuilder: (context, index) {
              final fine = fines[index];
              return ListTile(
                tileColor: Colors.white,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
                title: Text(
                  fine.description,
                  style: const TextStyle(fontWeight: FontWeight.bold),
                ),
                subtitle: Text('Amount: Rs. ${fine.amount.toStringAsFixed(2)}'),
                trailing: fine.paid
                    ? const Icon(Icons.check_circle, color: Colors.green)
                    : const Icon(Icons.payment, color: Colors.orange),
                onTap: () {
                  Navigator.pushNamed(context, '/details', arguments: fine);
                },
              );
            },
          );
        },
      ),
      bottomNavigationBar: BottomNavBar(currentIndex: 0, onTap: (_) {}),
    );
  }
}
