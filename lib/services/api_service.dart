import 'dart:convert';
import 'dart:io';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class ApiService {
  // Use 10.0.2.2 for Android emulator, localhost for iOS simulator
  static String baseUrl = Platform.isAndroid 
      ? 'http://10.0.2.2:3000'
      : 'http://localhost:3000';
  
  // For physical device testing, you'll need your computer's IP
  // static String baseUrl = 'http://192.168.1.100:3000';
  
  static final ApiService _instance = ApiService._internal();
  factory ApiService() => _instance;
  ApiService._internal();
  
  Future<String?> _getToken() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString('auth_token');
  }
  
  Future<void> _saveToken(String token) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('auth_token', token);
  }
  
  Future<void> clearToken() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('auth_token');
  }
  
  Future<Map<String, String>> _getHeaders({bool withAuth = true}) async {
    final headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    
    if (withAuth) {
      final token = await _getToken();
      if (token != null) {
        headers['Authorization'] = 'Bearer $token';
      }
    }
    
    return headers;
  }
  
  Future<dynamic> _handleResponse(http.Response response) async {
    if (response.statusCode >= 200 && response.statusCode < 300) {
      if (response.body.isEmpty) return null;
      return json.decode(response.body);
    } else if (response.statusCode == 401) {
      // Token expired or invalid
      await clearToken();
      throw Exception('Authentication failed. Please login again.');
    } else {
      final error = json.decode(response.body);
      throw Exception(error['message'] ?? 'Request failed');
    }
  }
  
  // Authentication endpoints
  Future<dynamic> login(String email, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: await _getHeaders(withAuth: false),
      body: json.encode({'email': email, 'password': password}),
    );
    
    final result = await _handleResponse(response);
    if (result['access_token'] != null) {
      await _saveToken(result['access_token']);
    }
    return result;
  }
  
  Future<dynamic> register(Map<String, dynamic> userData) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/register'),
      headers: await _getHeaders(withAuth: false),
      body: json.encode(userData),
    );
    
    final result = await _handleResponse(response);
    if (result['access_token'] != null) {
      await _saveToken(result['access_token']);
    }
    return result;
  }
  
  // User endpoints
  Future<dynamic> getCurrentUser() async {
    final response = await http.get(
      Uri.parse('$baseUrl/users/me'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }
  
  // Course endpoints
  Future<List<dynamic>> getCourses() async {
    final response = await http.get(
      Uri.parse('$baseUrl/courses'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }
  
  Future<dynamic> createCourse(Map<String, dynamic> courseData) async {
    final response = await http.post(
      Uri.parse('$baseUrl/courses'),
      headers: await _getHeaders(),
      body: json.encode(courseData),
    );
    return _handleResponse(response);
  }
  
  // Student endpoints
  Future<List<dynamic>> getStudents() async {
    final response = await http.get(
      Uri.parse('$baseUrl/students'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }
  
  Future<dynamic> createStudent(Map<String, dynamic> studentData) async {
    final response = await http.post(
      Uri.parse('$baseUrl/students'),
      headers: await _getHeaders(),
      body: json.encode(studentData),
    );
    return _handleResponse(response);
  }
  
  // Enrollment endpoints
  Future<List<dynamic>> getCourseEnrollments(String courseId) async {
    final response = await http.get(
      Uri.parse('$baseUrl/enrollments/course/$courseId'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }
  
  Future<dynamic> enrollStudent(String studentId, String courseId) async {
    final response = await http.post(
      Uri.parse('$baseUrl/enrollments'),
      headers: await _getHeaders(),
      body: json.encode({
        'studentId': studentId,
        'courseId': courseId,
      }),
    );
    return _handleResponse(response);
  }
  
  // Attendance endpoints
  Future<List<dynamic>> getCourseAttendance(String courseId) async {
    final response = await http.get(
      Uri.parse('$baseUrl/attendance/course/$courseId'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }
  
  Future<dynamic> createAttendance(Map<String, dynamic> attendanceData) async {
    final response = await http.post(
      Uri.parse('$baseUrl/attendance'),
      headers: await _getHeaders(),
      body: json.encode(attendanceData),
    );
    return _handleResponse(response);
  }
  
  Future<dynamic> recordStudentAttendance(
    String attendanceId,
    Map<String, dynamic> attendanceData,
  ) async {
    final response = await http.post(
      Uri.parse('$baseUrl/attendance/$attendanceId/record'),
      headers: await _getHeaders(),
      body: json.encode(attendanceData),
    );
    return _handleResponse(response);
  }
  
  Future<List<dynamic>> getStudentAttendanceHistory(String studentId) async {
    final response = await http.get(
      Uri.parse('$baseUrl/attendance/student/$studentId/history'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }
}