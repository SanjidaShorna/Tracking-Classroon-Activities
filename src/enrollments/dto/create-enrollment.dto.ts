import { IsUUID, IsBoolean, IsOptional } from 'class-validator';

export class CreateEnrollmentDto {
  @IsUUID()
  studentId: string;

  @IsUUID()
  courseId: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}