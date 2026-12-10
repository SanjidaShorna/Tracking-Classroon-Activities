class Course {
  final String id;
  final String title;
  final String code;
  final String? description;
  final DateTime startDate;
  final DateTime endDate;
  final bool isActive;
  final String instructorId;
  final Map<String, dynamic>? instructor;
  
  Course({
    required this.id,
    required this.title,
    required this.code,
    this.description,
    required this.startDate,
    required this.endDate,
    required this.isActive,
    required this.instructorId,
    this.instructor,
  });
  
  factory Course.fromJson(Map<String, dynamic> json) {
    return Course(
      id: json['id'],
      title: json['title'],
      code: json['code'],
      description: json['description'],
      startDate: DateTime.parse(json['startDate']),
      endDate: DateTime.parse(json['endDate']),
      isActive: json['isActive'] ?? true,
      instructorId: json['instructorId'],
      instructor: json['instructor'],
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'title': title,
      'code': code,
      'description': description,
      'startDate': startDate.toIso8601String(),
      'endDate': endDate.toIso8601String(),
      'isActive': isActive,
      'instructorId': instructorId,
    };
  }
}