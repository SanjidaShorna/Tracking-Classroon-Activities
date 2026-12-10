import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { Attendance } from './attendance.entity';
import { Student } from '../../students/entities/student.entity';

@Entity('attendance_history')
export class AttendanceHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: ['present', 'absent', 'late', 'excused'] })
  status: string;

  @Column({ nullable: true })
  notes: string;

  @Column({ type: 'timestamp', nullable: true })
  checkInTime: Date;

  @Column({ type: 'timestamp', nullable: true })
  checkOutTime: Date;

  @ManyToOne(() => Attendance, (attendance) => attendance.attendanceHistory)
  attendance: Attendance;

  @Column()
  attendanceId: string;

  @ManyToOne(() => Student)
  student: Student;

  @Column()
  studentId: string;

  @CreateDateColumn()
  createdAt: Date;
}