import { IsDateString, IsNumber, IsUUID, IsOptional } from 'class-validator';

export class CreateAttendanceDto {
  @IsDateString()
  date: string;

  @IsNumber()
  @IsOptional()
  totalStudents?: number;

  @IsNumber()
  @IsOptional()
  presentCount?: number;

  @IsNumber()
  @IsOptional()
  absentCount?: number;

  @IsUUID()
  courseId: string;
}