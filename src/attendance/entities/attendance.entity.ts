import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { Course } from '../../courses/entities/course.entity';
import { AttendanceHistory } from './attendance-history.entity';

@Entity('attendance')
export class Attendance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  date: Date;

  @Column()
  totalStudents: number;

  @Column()
  presentCount: number;

  @Column()
  absentCount: number;

  @ManyToOne(() => Course, (course) => course.attendanceRecords)
  course: Course;

  @Column()
  courseId: string;

  @OneToMany(() => AttendanceHistory, (history) => history.attendance)
  attendanceHistory: AttendanceHistory[];

  @CreateDateColumn()
  createdAt: Date;
}
