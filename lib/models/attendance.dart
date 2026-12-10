class Attendance {
  final String id;
  final DateTime date;
  final int totalStudents;
  final int presentCount;
  final int absentCount;
  final String courseId;
  final DateTime createdAt;
  final List<dynamic>? attendanceHistory;
  
  Attendance({
    required this.id,
    required this.date,
    required this.totalStudents,
    required this.presentCount,
    required this.absentCount,
    required this.courseId,
    required this.createdAt,
    this.attendanceHistory,
  });
  
  factory Attendance.fromJson(Map<String, dynamic> json) {
    return Attendance(
      id: json['id'],
      date: DateTime.parse(json['date']),
      totalStudents: json['totalStudents'],
      presentCount: json['presentCount'],
      absentCount: json['absentCount'],
      courseId: json['courseId'],
      createdAt: DateTime.parse(json['createdAt']),
      attendanceHistory: json['attendanceHistory'],
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'date': date.toIso8601String(),
      'totalStudents': totalStudents,
      'presentCount': presentCount,
      'absentCount': absentCount,
      'courseId': courseId,
    };
  }
}

class AttendanceHistory {
  final String id;
  final String status; // 'present', 'absent', 'late', 'excused'
  final String? notes;
  final DateTime? checkInTime;
  final DateTime? checkOutTime;
  final String studentId;
  final Map<String, dynamic>? student;
  
  AttendanceHistory({
    required this.id,
    required this.status,
    this.notes,
    this.checkInTime,
    this.checkOutTime,
    required this.studentId,
    this.student,
  });
  
  factory AttendanceHistory.fromJson(Map<String, dynamic> json) {
    return AttendanceHistory(
      id: json['id'],
      status: json['status'],
      notes: json['notes'],
      checkInTime: json['checkInTime'] != null 
          ? DateTime.parse(json['checkInTime']) 
          : null,
      checkOutTime: json['checkOutTime'] != null 
          ? DateTime.parse(json['checkOutTime']) 
          : null,
      studentId: json['studentId'],
      student: json['student'],
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'status': status,
      'notes': notes,
      'checkInTime': checkInTime?.toIso8601String(),
      'checkOutTime': checkOutTime?.toIso8601String(),
      'enrollmentId': studentId, // Note: This should be enrollmentId from your API
    };
  }
}