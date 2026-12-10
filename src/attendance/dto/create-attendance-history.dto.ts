import { IsString, IsUUID, IsOptional, IsEnum } from 'class-validator';

export class CreateAttendanceHistoryDto {
  @IsEnum(['present', 'absent', 'late', 'excused'])
  status: string;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsUUID()
  enrollmentId: string;

  @IsOptional()
  checkInTime?: Date;

  @IsOptional()
  checkOutTime?: Date;
}