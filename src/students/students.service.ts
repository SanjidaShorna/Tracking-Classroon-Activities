import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentsRepository: Repository<Student>,
  ) {}

  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    // Check if studentId already exists
    const existingByStudentId = await this.studentsRepository.findOne({
      where: { studentId: createStudentDto.studentId },
    });
    
    if (existingByStudentId) {
      throw new ConflictException('Student with this student ID already exists');
    }

    // Check if email already exists
    const existingByEmail = await this.studentsRepository.findOne({
      where: { email: createStudentDto.email },
    });
    
    if (existingByEmail) {
      throw new ConflictException('Student with this email already exists');
    }

    const student = this.studentsRepository.create(createStudentDto);
    return this.studentsRepository.save(student);
  }

  async findAll(): Promise<Student[]> {
    return this.studentsRepository.find();
  }

  async findOne(id: string): Promise<Student> {
    const student = await this.studentsRepository.findOne({ where: { id } });
    if (!student) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }
    return student;
  }

  async update(id: string, updateStudentDto: UpdateStudentDto): Promise<Student> {
    const student = await this.findOne(id);
    
    // Check for duplicate studentId if being updated
    if (updateStudentDto.studentId && updateStudentDto.studentId !== student.studentId) {
      const existing = await this.studentsRepository.findOne({
        where: { studentId: updateStudentDto.studentId },
      });
      if (existing) {
        throw new ConflictException('Another student with this student ID already exists');
      }
    }
    
    // Check for duplicate email if being updated
    if (updateStudentDto.email && updateStudentDto.email !== student.email) {
      const existing = await this.studentsRepository.findOne({
        where: { email: updateStudentDto.email },
      });
      if (existing) {
        throw new ConflictException('Another student with this email already exists');
      }
    }
    
    Object.assign(student, updateStudentDto);
    return this.studentsRepository.save(student);
  }

  async remove(id: string): Promise<void> {
    const student = await this.findOne(id);
    await this.studentsRepository.remove(student);
  }

  async search(query: string): Promise<Student[]> {
    return this.studentsRepository
      .createQueryBuilder('student')
      .where('student.firstName ILIKE :query', { query: `%${query}%` })
      .orWhere('student.lastName ILIKE :query', { query: `%${query}%` })
      .orWhere('student.studentId ILIKE :query', { query: `%${query}%` })
      .orWhere('student.email ILIKE :query', { query: `%${query}%` })
      .getMany();
  }
}