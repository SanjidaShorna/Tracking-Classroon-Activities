class Student {
  final String id;
  final String studentId;
  final String firstName;
  final String lastName;
  final String email;
  final String? phone;
  final DateTime createdAt;
  
  Student({
    required this.id,
    required this.studentId,
    required this.firstName,
    required this.lastName,
    required this.email,
    this.phone,
    required this.createdAt,
  });
  
  factory Student.fromJson(Map<String, dynamic> json) {
    return Student(
      id: json['id'],
      studentId: json['studentId'],
      firstName: json['firstName'],
      lastName: json['lastName'],
      email: json['email'],
      phone: json['phone'],
      createdAt: DateTime.parse(json['createdAt']),
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'studentId': studentId,
      'firstName': firstName,
      'lastName': lastName,
      'email': email,
      'phone': phone,
    };
  }
  
  String get fullName => '$firstName $lastName';
}