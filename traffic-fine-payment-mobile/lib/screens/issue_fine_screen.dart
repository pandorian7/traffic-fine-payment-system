import 'package:flutter/material.dart';
import '../services/fine_service.dart';

class IssueFineScreen extends StatefulWidget {
  const IssueFineScreen({super.key});

  @override
  State<IssueFineScreen> createState() => _IssueFineScreenState();
}

class _IssueFineScreenState extends State<IssueFineScreen> {
  final _formKey = GlobalKey<FormState>();

  final _vehicleNumber = TextEditingController();
  final _driverId = TextEditingController(); 
  final _fineCategory = TextEditingController(); // Should ideally be a dropdown ID
  final _amount = TextEditingController();

  String _selectedDistrict = "COLOMBO";
  DateTime _dueDate = DateTime.now().add(const Duration(days: 14));

  bool _isSubmitting = false;

  final List<String> _districts = [
    "COLOMBO", "GAMPAHA", "KALUTARA", "KANDY", "MATALE", "NUWARA_ELIYA",
    "GALLE", "MATARA", "HAMBANTOTA", "JAFFNA", "KILINOCHCHI", "MANNAR",
    "VAVUNIYA", "MULLAITIVU", "BATTICALOA", "AMPARA", "TRINCOMALEE",
    "KURUNEGALA", "PUTTALAM", "ANURADHAPURA", "POLONNARUWA", "BADULLA",
    "MONERAGALA", "RATNAPURA", "KEGALLE"
  ];

  Future<void> _selectDueDate(BuildContext context) async {
    final DateTime? picked = await showDatePicker(
      context: context,
      initialDate: _dueDate,
      firstDate: DateTime.now(),
      lastDate: DateTime.now().add(const Duration(days: 365)),
    );
    if (picked != null && picked != _dueDate) {
      setState(() {
        _dueDate = picked;
      });
    }
  }

  void _submitFine() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isSubmitting = true);

    try {
      final fineData = {
        "vehicle_number": _vehicleNumber.text.trim(),
        "driver_id": _driverId.text.trim(),
        "fine_category": _fineCategory.text.trim().isEmpty ? "SPEEDING" : _fineCategory.text.trim(),
        "district": _selectedDistrict,
        "amount": int.tryParse(_amount.text.trim()) ?? 0,
        "due_at": _dueDate.toIso8601String(),
        "longitude": 0.0,
        "latitude": 0.0,
      };

      final referenceId = await FineService.createFine(fineData);

      if (referenceId != null) {
        if (!mounted) return;
        
        // Show success dialog with Reference Number
        await showDialog(
          context: context,
          barrierDismissible: false,
          builder: (ctx) => AlertDialog(
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            title: const Row(
              children: [
                Icon(Icons.check_circle, color: Colors.green),
                SizedBox(width: 8),
                Text('Fine Issued'),
              ],
            ),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('The fine was issued successfully.'),
                const SizedBox(height: 16),
                const Text('Reference Number:', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.grey)),
                const SizedBox(height: 4),
                SelectableText(
                  referenceId,
                  style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.black),
                ),
                const SizedBox(height: 8),
                const Text('Please hand this reference number to the driver for payment.', style: TextStyle(fontSize: 12)),
              ],
            ),
            actions: [
              TextButton(
                onPressed: () {
                  Navigator.pop(ctx);
                  Navigator.pop(context);
                },
                child: const Text('DONE', style: TextStyle(color: Color(0xFF0077E6))),
              ),
            ],
          ),
        );
      } else {
        if (!mounted) return;
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Failed to issue fine.'), backgroundColor: Colors.red),
        );
      }
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Error: $e'), backgroundColor: Colors.red),
      );
    } finally {
      if (mounted) {
        setState(() => _isSubmitting = false);
      }
    }
  }

  @override
  void dispose() {
    _vehicleNumber.dispose();
    _driverId.dispose();
    _fineCategory.dispose();
    _amount.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xfff8faff),
      appBar: AppBar(
        title: const Text('Issue New Fine', style: TextStyle(fontWeight: FontWeight.bold)),
        backgroundColor: Colors.white,
        foregroundColor: Colors.black,
        elevation: 0,
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _buildLabel("VEHICLE NUMBER"),
                _buildTextField(
                  controller: _vehicleNumber,
                  icon: Icons.directions_car_outlined,
                  hintText: "e.g. CAA-1234",
                  validator: (value) => value!.isEmpty ? "Vehicle Number is required" : null,
                ),
                const SizedBox(height: 20),

                _buildLabel("DRIVER ID (SYSTEM UUID)"),
                _buildTextField(
                  controller: _driverId,
                  icon: Icons.badge_outlined,
                  hintText: "Enter Driver's System UUID",
                  validator: (value) => value!.isEmpty ? "Driver ID is required" : null,
                ),
                const SizedBox(height: 20),

                _buildLabel("FINE CATEGORY"),
                _buildTextField(
                  controller: _fineCategory,
                  icon: Icons.list_alt_outlined,
                  hintText: "e.g. SPEEDING",
                  validator: (value) => value!.isEmpty ? "Category is required" : null,
                ),
                const SizedBox(height: 20),

                _buildLabel("DISTRICT"),
                const SizedBox(height: 8),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: const Color(0xFFE2E8F0)),
                  ),
                  child: DropdownButtonHideUnderline(
                    child: DropdownButton<String>(
                      value: _selectedDistrict,
                      isExpanded: true,
                      icon: const Icon(Icons.arrow_drop_down, color: Colors.grey),
                      onChanged: (String? newValue) {
                        setState(() {
                          _selectedDistrict = newValue!;
                        });
                      },
                      items: _districts.map<DropdownMenuItem<String>>((String value) {
                        return DropdownMenuItem<String>(
                          value: value,
                          child: Text(value),
                        );
                      }).toList(),
                    ),
                  ),
                ),
                const SizedBox(height: 20),

                _buildLabel("AMOUNT (Rs.)"),
                _buildTextField(
                  controller: _amount,
                  icon: Icons.money_outlined,
                  hintText: "e.g. 5000",
                  keyboardType: TextInputType.number,
                  validator: (value) {
                    if (value == null || value.isEmpty) return "Amount is required";
                    if (int.tryParse(value) == null) return "Enter a valid number";
                    return null;
                  },
                ),
                const SizedBox(height: 20),

                _buildLabel("DUE DATE"),
                const SizedBox(height: 8),
                GestureDetector(
                  onTap: () => _selectDueDate(context),
                  child: Container(
                    padding: const EdgeInsets.symmetric(vertical: 16, horizontal: 16),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: const Color(0xFFE2E8F0)),
                    ),
                    child: Row(
                      children: [
                        const Icon(Icons.calendar_today_outlined, color: Colors.grey, size: 20),
                        const SizedBox(width: 12),
                        Text(
                          "${_dueDate.day}/${_dueDate.month}/${_dueDate.year}",
                          style: const TextStyle(fontSize: 16, color: Colors.black87),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 40),

                SizedBox(
                  width: double.infinity,
                  height: 56,
                  child: ElevatedButton(
                    onPressed: _isSubmitting ? null : _submitFine,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF0077E6),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16),
                      ),
                      elevation: 0,
                    ),
                    child: _isSubmitting
                        ? const CircularProgressIndicator(color: Colors.white)
                        : const Text(
                            "Issue Fine",
                            style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.bold,
                              color: Colors.white,
                            ),
                          ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildLabel(String text) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8.0),
      child: Text(
        text,
        style: const TextStyle(
          fontSize: 11,
          fontWeight: FontWeight.bold,
          color: Colors.grey,
          letterSpacing: 1,
        ),
      ),
    );
  }

  Widget _buildTextField({
    required TextEditingController controller,
    required IconData icon,
    required String hintText,
    TextInputType? keyboardType,
    String? Function(String?)? validator,
  }) {
    return TextFormField(
      controller: controller,
      keyboardType: keyboardType,
      validator: validator,
      decoration: InputDecoration(
        prefixIcon: Icon(icon, color: Colors.grey, size: 20),
        hintText: hintText,
        filled: true,
        fillColor: Colors.white,
        contentPadding: const EdgeInsets.symmetric(vertical: 16),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: Color(0xFFE2E8F0)),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: Color(0xFFE2E8F0)),
        ),
      ),
    );
  }
}
