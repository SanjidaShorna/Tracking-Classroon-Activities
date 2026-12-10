import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest'; 
import { AppModule } from './../src/app.module';

describe('ClassTrack E2E Tests', () => {
  let app: INestApplication;
  let userId: string;
  let courseId: string;
  let studentId: string;
  let enrollmentId: string;
  let attendanceId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Users API', () => {
    it('should create a user', () => {
      return request(app.getHttpServer())
        .post('/users')
        .send({
          email: 'e2e.instructor@test.edu',
          password: 'password123',
          firstName: 'E2E',
          lastName: 'Instructor',
          role: 'instructor',
        })
        .expect(201)
        .then((response) => {
          expect(response.body).toHaveProperty('id');
          expect(response.body.email).toBe('e2e.instructor@test.edu');
          userId = response.body.id;
        });
    });

    it('should get all users', () => {
      return request(app.getHttpServer())
        .get('/users')
        .expect(200)
        .then((response) => {
          expect(Array.isArray(response.body)).toBe(true);
          expect(response.body.length).toBeGreaterThan(0);
        });
    });
  });

  describe('Courses API', () => {
    it('should create a course', () => {
      return request(app.getHttpServer())
        .post('/courses')
        .send({
          title: 'E2E Test Course',
          code: 'E2E101',
          description: 'E2E Test Course Description',
          startDate: '2024-01-15',
          endDate: '2024-05-15',
          instructorId: userId,
        })
        .expect(201)
        .then((response) => {
          expect(response.body).toHaveProperty('id');
          expect(response.body.title).toBe('E2E Test Course');
          courseId = response.body.id;
        });
    });

    it('should get all courses', () => {
      return request(app.getHttpServer())
        .get('/courses')
        .expect(200)
        .then((response) => {
          expect(Array.isArray(response.body)).toBe(true);
        });
    });
  });

  describe('Students API', () => {
    it('should create a student', () => {
      return request(app.getHttpServer())
        .post('/students')
        .send({
          studentId: 'E2E001',
          firstName: 'E2E',
          lastName: 'Student',
          email: 'e2e.student@test.edu',
          phone: '555-0000',
        })
        .expect(201)
        .then((response) => {
          expect(response.body).toHaveProperty('id');
          studentId = response.body.id;
        });
    });

    it('should search students', () => {
      return request(app.getHttpServer())
        .get('/students/search?q=E2E')
        .expect(200)
        .then((response) => {
          expect(Array.isArray(response.body)).toBe(true);
        });
    });
  });

  describe('Enrollments API', () => {
    it('should enroll student in course', () => {
      return request(app.getHttpServer())
        .post('/enrollments')
        .send({
          studentId: studentId,
          courseId: courseId,
        })
        .expect(201)
        .then((response) => {
          expect(response.body).toHaveProperty('id');
          enrollmentId = response.body.id;
        });
    });

    it('should get enrollments by course', () => {
      return request(app.getHttpServer())
        .get(`/enrollments/course/${courseId}`)
        .expect(200)
        .then((response) => {
          expect(Array.isArray(response.body)).toBe(true);
        });
    });
  });

  describe('Attendance API', () => {
    it('should create attendance record', () => {
      return request(app.getHttpServer())
        .post('/attendance')
        .send({
          date: '2024-01-16',
          courseId: courseId,
          totalStudents: 1,
          presentCount: 1,
          absentCount: 0,
        })
        .expect(201)
        .then((response) => {
          expect(response.body).toHaveProperty('id');
          attendanceId = response.body.id;
        });
    });

    it('should get attendance by course', () => {
      return request(app.getHttpServer())
        .get(`/attendance/course/${courseId}`)
        .expect(200)
        .then((response) => {
          expect(Array.isArray(response.body)).toBe(true);
        });
    });
  });

  describe('Cleanup (optional)', () => {
    it('should delete test data', async () => {
      // Note: In a real test, you might want to clean up
      // But for e2e tests, we often leave data for inspection
      console.log('\nTest Data Created:');
      console.log('User ID:', userId);
      console.log('Course ID:', courseId);
      console.log('Student ID:', studentId);
      console.log('Enrollment ID:', enrollmentId);
      console.log('Attendance ID:', attendanceId);
    });
  });
});