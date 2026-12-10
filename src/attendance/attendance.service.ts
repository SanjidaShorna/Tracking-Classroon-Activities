import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';
import { AttendanceHistory } from './entities/attendance-history.entity';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { CreateAttendanceHistoryDto } from './dto/create-attendance-history.dto';
import { CoursesService } from '../courses/courses.service';
import { EnrollmentsService } from '../enrollments/enrollments.service';

@Injectable()
export class AttendanceService {
    constructor(
        @InjectRepository(Attendance)
        private attendanceRepository: Repository<Attendance>,
        @InjectRepository(AttendanceHistory)
        private attendanceHistoryRepository: Repository<AttendanceHistory>,
        private coursesService: CoursesService,
        private enrollmentsService: EnrollmentsService,
    ) { }

    async create(createAttendanceDto: CreateAttendanceDto): Promise<Attendance> {
        // Verify course exists
        await this.coursesService.findOne(createAttendanceDto.courseId);

        const attendance = this.attendanceRepository.create({
            ...createAttendanceDto,
            date: new Date(createAttendanceDto.date),
        });

        return this.attendanceRepository.save(attendance);
    }

    async findAll(): Promise<Attendance[]> {
        return this.attendanceRepository.find({
            relations: ['course', 'attendanceHistory', 'attendanceHistory.student'],
        });
    }

    async findOne(id: string): Promise<Attendance> {
        const attendance = await this.attendanceRepository.findOne({
            where: { id },
            relations: ['course', 'attendanceHistory', 'attendanceHistory.student'],
        });

        if (!attendance) {
            throw new NotFoundException(`Attendance record with ID ${id} not found`);
        }

        return attendance;
    }

    async update(id: string, updateAttendanceDto: UpdateAttendanceDto): Promise<Attendance> {
        const attendance = await this.findOne(id);

        if (updateAttendanceDto.courseId) {
            await this.coursesService.findOne(updateAttendanceDto.courseId);
        }

        // Don't modify the DTO directly, prepare update data
        const updateData: any = { ...updateAttendanceDto };

        if (updateAttendanceDto.date) {
            // Convert string date to Date object for the entity
            updateData.date = new Date(updateAttendanceDto.date);
        }

        Object.assign(attendance, updateData);
        return this.attendanceRepository.save(attendance);
    }

    async remove(id: string): Promise<void> {
        const attendance = await this.findOne(id);
        await this.attendanceRepository.remove(attendance);
    }

    async findByCourse(courseId: string): Promise<Attendance[]> {
        await this.coursesService.findOne(courseId);

        return this.attendanceRepository.find({
            where: { courseId },
            relations: ['course', 'attendanceHistory', 'attendanceHistory.student'],
            order: { date: 'DESC' },
        });
    }

    async recordAttendance(
        attendanceId: string,
        createAttendanceHistoryDto: CreateAttendanceHistoryDto,
    ): Promise<AttendanceHistory> {
        // Verify attendance record exists
        await this.findOne(attendanceId);

        // Verify student exists (through enrollments service)
        await this.enrollmentsService.findOne(createAttendanceHistoryDto.enrollmentId);

        const attendanceHistory = this.attendanceHistoryRepository.create({
            ...createAttendanceHistoryDto,
            attendanceId,
        });

        return this.attendanceHistoryRepository.save(attendanceHistory);
    }

    async getAttendanceHistory(attendanceId: string): Promise<AttendanceHistory[]> {
        await this.findOne(attendanceId);

        return this.attendanceHistoryRepository.find({
            where: { attendanceId },
            relations: ['student'],
            order: { createdAt: 'DESC' },
        });
    }

    async getStudentAttendanceHistory(studentId: string): Promise<AttendanceHistory[]> {
        return this.attendanceHistoryRepository.find({
            where: { studentId },
            relations: ['attendance', 'attendance.course'],
            order: { createdAt: 'DESC' },
        });
    }
}