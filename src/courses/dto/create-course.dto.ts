import { IsString, IsDateString, IsBoolean, IsOptional, IsUUID } from 'class-validator';

export class CreateCourseDto {
  @IsString()
  title: string;

  @IsString()
  code: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsUUID()
  instructorId: string;
}