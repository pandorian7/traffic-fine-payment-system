class Fine {
  final String referenceNumber;
  final String violation;
  final double amount;
  final String district;
  final String officer;
  final String category;
  final String issuedDate;
  final bool paid;

  Fine({
    required this.referenceNumber,
    required this.violation,
    required this.amount,
    required this.district,
    required this.officer,
    required this.category,
    required this.issuedDate,
    required this.paid,
  });

  factory Fine.fromJson(Map<String, dynamic> json) => Fine(
    referenceNumber: json['reference_number'] as String,
    violation: json['violation'] as String,
    amount: (json['amount'] as num).toDouble(),
    district: json['district'] as String,
    officer: json['officer'] as String,
    category: json['category'] as String,
    issuedDate: json['issued_date'] as String,
    paid: json['paid'] as bool,
  );

  String get description => '$violation · $category';
}
