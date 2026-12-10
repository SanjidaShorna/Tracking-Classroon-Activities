import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enrollment } from './entities/enrollment.entity';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { UpdateEnrollmentDto } from './dto/update-enrollment.dto';
import { StudentsService } from '../students/students.service';
import { CoursesService } from '../courses/courses.service';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment)
    private enrollmentsRepository: Repository<Enrollment>,
    private studentsService: StudentsService,
    private coursesService: CoursesService,
  ) {}

  async create(createEnrollmentDto: CreateEnrollmentDto): Promise<Enrollment> {
    // Verify student exists
    await this.studentsService.findOne(createEnrollmentDto.studentId);
    
    // Verify course exists
    await this.coursesService.findOne(createEnrollmentDto.courseId);
    
    // Check if enrollment already exists
    const existingEnrollment = await this.enrollmentsRepository.findOne({
      where: {
        studentId: createEnrollmentDto.studentId,
        courseId: createEnrollmentDto.courseId,
      },
    });
    
    if (existingEnrollment) {
      throw new ConflictException('Student is already enrolled in this course');
    }
    
    const enrollment = this.enrollmentsRepository.create({
      ...createEnrollmentDto,
      enrollmentDate: new Date(),
    });
    
    return this.enrollmentsRepository.save(enrollment);
  }

  async findAll(): Promise<Enrollment[]> {
    return this.enrollmentsRepository.find({
      relations: ['student', 'course'],
    });
  }

  async findOne(id: string): Promise<Enrollment> {
    const enrollment = await this.enrollmentsRepository.findOne({
      where: { id },
      relations: ['student', 'course'],
    });
    
    if (!enrollment) {
      throw new NotFoundException(`Enrollment with ID ${id} not found`);
    }
    
    return enrollment;
  }

  async update(id: string, updateEnrollmentDto: UpdateEnrollmentDto): Promise<Enrollment> {
    const enrollment = await this.findOne(id);
    
    if (updateEnrollmentDto.studentId) {
      await this.studentsService.findOne(updateEnrollmentDto.studentId);
    }
    
    if (updateEnrollmentDto.courseId) {
      await this.coursesService.findOne(updateEnrollmentDto.courseId);
      
      // Check for duplicate enrollment if course is being changed
      if (updateEnrollmentDto.courseId !== enrollment.courseId) {
        const existing = await this.enrollmentsRepository.findOne({
          where: {
            studentId: updateEnrollmentDto.studentId || enrollment.studentId,
            courseId: updateEnrollmentDto.courseId,
          },
        });
        
        if (existing) {
          throw new ConflictException('Student is already enrolled in this course');
        }
      }
    }
    
    Object.assign(enrollment, updateEnrollmentDto);
    return this.enrollmentsRepository.save(enrollment);
  }

  async remove(id: string): Promise<void> {
    const enrollment = await this.findOne(id);
    await this.enrollmentsRepository.remove(enrollment);
  }

  async findByStudent(studentId: string): Promise<Enrollment[]> {
    await this.studentsService.findOne(studentId);
    
    return this.enrollmentsRepository.find({
      where: { studentId },
      relations: ['course', 'course.instructor'],
    });
  }

  async findByCourse(courseId: string): Promise<Enrollment[]> {
    await this.coursesService.findOne(courseId);
    
    return this.enrollmentsRepository.find({
      where: { courseId },
      relations: ['student'],
    });
  }
}