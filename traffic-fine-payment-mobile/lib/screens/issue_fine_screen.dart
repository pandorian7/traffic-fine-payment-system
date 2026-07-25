import 'package:flutter/material.dart';
import '../services/auth_service.dart' show ApiException;
import '../services/fine_service.dart';

class IssueFineScreen extends StatefulWidget {
  final Function(int)? onTabChanged;
  const IssueFineScreen({super.key, this.onTabChanged});

  @override
  State<IssueFineScreen> createState() => _IssueFineScreenState();
}

class _IssueFineScreenState extends State<IssueFineScreen> {
  final _formKey = GlobalKey<FormState>();

  final _vehicleNumber = TextEditingController();
  final _licenseNumber = TextEditingController();
  final _amount = TextEditingController();

  // Driver resolved from the licence number via GET /api/fines/driver-lookup.
  // An officer cannot know a driver's UUID at the roadside, so the licence
  // printed on the physical card is the lookup key.
  Map<String, dynamic>? _driver;
  bool _lookingUpDriver = false;
  String? _driverLookupError;

  List<dynamic> _categories = [];
  int? _selectedCategoryId;
  bool _loadingCategories = true;
  String? _categoriesError;

  String _selectedDistrict = "COLOMBO";
  DateTime _dueDate = DateTime.now().add(const Duration(days: 14));

  bool _isSubmitting = false;

  final List<String> _districts = [
    "COLOMBO",
    "GAMPAHA",
    "KALUTARA",
    "KANDY",
    "MATALE",
    "NUWARA_ELIYA",
    "GALLE",
    "MATARA",
    "HAMBANTOTA",
    "JAFFNA",
    "KILINOCHCHI",
    "MANNAR",
    "VAVUNIYA",
    "MULLAITIVU",
    "BATTICALOA",
    "AMPARA",
    "TRINCOMALEE",
    "KURUNEGALA",
    "PUTTALAM",
    "ANURADHAPURA",
    "POLONNARUWA",
    "BADULLA",
    "MONERAGALA",
    "RATNAPURA",
    "KEGALLE",
  ];

  @override
  void initState() {
    super.initState();
    _loadCategories();
  }

  Future<void> _loadCategories() async {
    setState(() {
      _loadingCategories = true;
      _categoriesError = null;
    });

    try {
      final categories = await FineService.getCategories();
      if (!mounted) return;
      setState(() {
        _categories = categories;
        _loadingCategories = false;
        if (categories.isEmpty) {
          _categoriesError =
              "No fine categories are configured on the server yet.";
        }
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _loadingCategories = false;
        _categoriesError = e is ApiException
            ? e.message
            : "Could not load fine categories.";
      });
    }
  }

  Future<void> _lookupDriver() async {
    final licence = _licenseNumber.text.trim();
    if (licence.isEmpty) {
      setState(() => _driverLookupError = "Enter a licence number first.");
      return;
    }

    setState(() {
      _lookingUpDriver = true;
      _driverLookupError = null;
      _driver = null;
    });

    try {
      final driver = await FineService.lookupDriverByLicense(licence);
      if (!mounted) return;
      setState(() {
        _driver = driver;
        _lookingUpDriver = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _lookingUpDriver = false;
        _driverLookupError = e is ApiException
            ? e.message
            : "Driver lookup failed.";
      });
    }
  }

  /// Prefills the amount with the category's official spot-fine figure. The
  /// officer can still override it, since the API accepts a custom amount.
  void _onCategoryChanged(int? categoryId) {
    setState(() {
      _selectedCategoryId = categoryId;
      final category = _categories.firstWhere(
        (c) => (c['id'] as num).toInt() == categoryId,
        orElse: () => null,
      );
      if (category != null) {
        final standard = category['standard_amount'];
        if (standard != null) {
          _amount.text = (standard as num).toInt().toString();
        }
      }
    });
  }

  Future<void> _selectDueDate(BuildContext context) async {
    final DateTime? picked = await showDatePicker(
      context: context,
      initialDate: _dueDate,
      firstDate: DateTime.now(),
      lastDate: DateTime.now().add(const Duration(days: 365)),
    );
    if (picked != null && picked != _dueDate) {
      setState(() => _dueDate = picked);
    }
  }

  void _submitFine() async {
    if (!_formKey.currentState!.validate()) return;

    if (_driver == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Look up the driver by licence number first.'),
          backgroundColor: Colors.red,
        ),
      );
      return;
    }

    final selectedCategory = _categories.firstWhere(
      (c) => (c['id'] as num).toInt() == _selectedCategoryId,
      orElse: () => null,
    );

    if (selectedCategory == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Select a fine category.'),
          backgroundColor: Colors.red,
        ),
      );
      return;
    }

    setState(() => _isSubmitting = true);

    try {
      final referenceId = await FineService.createFine(
        vehicleNumber: _vehicleNumber.text.trim(),
        driverId: _driver!['id']?.toString(),
        licenseNumber: _licenseNumber.text.trim(),
        fineCategory: selectedCategory['category'].toString(),
        district: _selectedDistrict,
        amount: int.parse(_amount.text.trim()),
        dueAt: _dueDate,
      );

      if (!mounted) return;
      await _showSuccessDialog(referenceId);
    } on ApiException catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(e.message), backgroundColor: Colors.red),
      );
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Could not reach the server. Please try again.'),
          backgroundColor: Colors.red,
        ),
      );
    } finally {
      if (mounted) setState(() => _isSubmitting = false);
    }
  }

  Future<void> _showSuccessDialog(String referenceId) {
    return showDialog(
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
            const Text(
              'Reference Number:',
              style: TextStyle(fontWeight: FontWeight.bold, color: Colors.grey),
            ),
            const SizedBox(height: 4),
            SelectableText(
              referenceId,
              style: const TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
                color: Colors.black,
              ),
            ),
            const SizedBox(height: 8),
            const Text(
              'Please hand this reference number to the driver for payment.',
              style: TextStyle(fontSize: 12),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () {
              Navigator.pop(ctx);
              _resetForm();
              if (widget.onTabChanged != null) {
                widget.onTabChanged!(0);
              } else if (Navigator.canPop(context)) {
                Navigator.pop(context);
              }
            },
            child: const Text(
              'DONE',
              style: TextStyle(color: Color(0xFF0077E6)),
            ),
          ),
        ],
      ),
    );
  }

  void _resetForm() {
    _vehicleNumber.clear();
    _licenseNumber.clear();
    _amount.clear();
    setState(() {
      _driver = null;
      _selectedCategoryId = null;
      _driverLookupError = null;
    });
  }

  @override
  void dispose() {
    _vehicleNumber.dispose();
    _licenseNumber.dispose();
    _amount.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xfff8faff),
      appBar: AppBar(
        title: const Text(
          'Issue New Fine',
          style: TextStyle(fontWeight: FontWeight.bold),
        ),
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
                _buildLabel("DRIVING LICENCE NUMBER"),
                Row(
                  children: [
                    Expanded(
                      child: _buildTextField(
                        controller: _licenseNumber,
                        icon: Icons.badge_outlined,
                        hintText: "e.g. B1234567",
                        textCapitalization: TextCapitalization.characters,
                        validator: (value) => value == null || value.isEmpty
                            ? "Licence number is required"
                            : null,
                      ),
                    ),
                    const SizedBox(width: 12),
                    SizedBox(
                      height: 56,
                      child: ElevatedButton(
                        onPressed: _lookingUpDriver ? null : _lookupDriver,
                        style: ElevatedButton.styleFrom(
                          backgroundColor: const Color(0xFF0077E6),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(14),
                          ),
                          elevation: 0,
                        ),
                        child: _lookingUpDriver
                            ? const SizedBox(
                                width: 20,
                                height: 20,
                                child: CircularProgressIndicator(
                                  color: Colors.white,
                                  strokeWidth: 2,
                                ),
                              )
                            : const Icon(Icons.search, color: Colors.white),
                      ),
                    ),
                  ],
                ),
                if (_driverLookupError != null)
                  _buildInlineError(_driverLookupError!),
                if (_driver != null) _buildDriverCard(),
                const SizedBox(height: 20),

                _buildLabel("VEHICLE NUMBER"),
                _buildTextField(
                  controller: _vehicleNumber,
                  icon: Icons.directions_car_outlined,
                  hintText: "e.g. CAA-1234",
                  textCapitalization: TextCapitalization.characters,
                  validator: (value) => value == null || value.isEmpty
                      ? "Vehicle Number is required"
                      : null,
                ),
                const SizedBox(height: 20),

                _buildLabel("FINE CATEGORY"),
                _buildCategoryField(),
                const SizedBox(height: 20),

                _buildLabel("DISTRICT"),
                _buildDropdownShell(
                  child: DropdownButton<String>(
                    value: _selectedDistrict,
                    isExpanded: true,
                    icon: const Icon(Icons.arrow_drop_down, color: Colors.grey),
                    onChanged: (String? newValue) {
                      setState(() => _selectedDistrict = newValue!);
                    },
                    items: _districts
                        .map<DropdownMenuItem<String>>(
                          (String value) => DropdownMenuItem<String>(
                            value: value,
                            child: Text(value.replaceAll('_', ' ')),
                          ),
                        )
                        .toList(),
                  ),
                ),
                const SizedBox(height: 20),

                _buildLabel("AMOUNT (Rs.)"),
                _buildTextField(
                  controller: _amount,
                  icon: Icons.money_outlined,
                  hintText: "Select a category to prefill",
                  keyboardType: TextInputType.number,
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return "Amount is required";
                    }
                    final parsed = int.tryParse(value);
                    if (parsed == null) return "Enter a valid number";
                    if (parsed <= 0) return "Amount must be greater than 0";
                    return null;
                  },
                ),
                const SizedBox(height: 20),

                _buildLabel("DUE DATE"),
                GestureDetector(
                  onTap: () => _selectDueDate(context),
                  child: Container(
                    padding: const EdgeInsets.symmetric(
                      vertical: 16,
                      horizontal: 16,
                    ),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: const Color(0xFFE2E8F0)),
                    ),
                    child: Row(
                      children: [
                        const Icon(
                          Icons.calendar_today_outlined,
                          color: Colors.grey,
                          size: 20,
                        ),
                        const SizedBox(width: 12),
                        Text(
                          "${_dueDate.day}/${_dueDate.month}/${_dueDate.year}",
                          style: const TextStyle(
                            fontSize: 16,
                            color: Colors.black87,
                          ),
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

  /// Confirmation card so the officer can check the name against the licence
  /// in their hand before issuing.
  Widget _buildDriverCard() {
    final name = _driver?['full_name']?.toString() ?? 'Unknown';
    final phone = _driver?['phone_number']?.toString() ?? '—';
    final nic = _driver?['nic']?.toString();

    return Container(
      margin: const EdgeInsets.only(top: 12),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: const Color(0xFFE8F5E9),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: const Color(0xFFA5D6A7)),
      ),
      child: Row(
        children: [
          const Icon(Icons.person_outline, color: Color(0xFF2E7D32)),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  name,
                  style: const TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 15,
                    color: Color(0xFF1B5E20),
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  nic == null || nic.isEmpty ? phone : "$phone · NIC $nic",
                  style: const TextStyle(
                    fontSize: 12,
                    color: Color(0xFF2E7D32),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCategoryField() {
    if (_loadingCategories) {
      return _buildDropdownShell(
        child: const Padding(
          padding: EdgeInsets.symmetric(vertical: 14),
          child: Text(
            "Loading categories…",
            style: TextStyle(color: Colors.grey),
          ),
        ),
      );
    }

    if (_categoriesError != null) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildInlineError(_categoriesError!),
          TextButton.icon(
            onPressed: _loadCategories,
            icon: const Icon(Icons.refresh, size: 18),
            label: const Text("Retry"),
          ),
        ],
      );
    }

    return _buildDropdownShell(
      child: DropdownButton<int>(
        value: _selectedCategoryId,
        isExpanded: true,
        hint: const Text("Select a category"),
        icon: const Icon(Icons.arrow_drop_down, color: Colors.grey),
        onChanged: _onCategoryChanged,
        items: _categories.map<DropdownMenuItem<int>>((c) {
          final category = Map<String, dynamic>.from(c as Map);
          final label = category['description']?.toString() ??
              category['category']?.toString() ??
              'Unknown';
          final id = (category['id'] as num).toInt();
          return DropdownMenuItem<int>(
            value: id,
            child: Text(label, overflow: TextOverflow.ellipsis),
          );
        }).toList(),
      ),
    );
  }

  Widget _buildDropdownShell({required Widget child}) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: const Color(0xFFE2E8F0)),
      ),
      child: DropdownButtonHideUnderline(child: child),
    );
  }

  Widget _buildInlineError(String message) {
    return Padding(
      padding: const EdgeInsets.only(top: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Icon(Icons.error_outline, color: Colors.red, size: 16),
          const SizedBox(width: 6),
          Expanded(
            child: Text(
              message,
              style: const TextStyle(color: Colors.red, fontSize: 12),
            ),
          ),
        ],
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
    TextCapitalization textCapitalization = TextCapitalization.none,
    String? Function(String?)? validator,
  }) {
    return TextFormField(
      controller: controller,
      keyboardType: keyboardType,
      textCapitalization: textCapitalization,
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
