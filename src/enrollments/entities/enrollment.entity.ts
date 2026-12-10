import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, Unique } from 'typeorm';
import { Student } from '../../students/entities/student.entity';
import { Course } from '../../courses/entities/course.entity';

@Entity('enrollments')
@Unique(['studentId', 'courseId']) // A student can only enroll once in a course
export class Enrollment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  enrollmentDate: Date;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => Student, (student) => student.enrollments)
  student: Student;

  @Column()
  studentId: string;

  @ManyToOne(() => Course, (course) => course.enrollments)
  course: Course;

  @Column()
  courseId: string;

  @CreateDateColumn()
  createdAt: Date;
}