import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes, ValidationPipe } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { CreateAttendanceHistoryDto } from './dto/create-attendance-history.dto';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  create(@Body() createAttendanceDto: CreateAttendanceDto) {
    return this.attendanceService.create(createAttendanceDto);
  }

  @Get()
  findAll() {
    return this.attendanceService.findAll();
  }

  @Get('course/:courseId')
  findByCourse(@Param('courseId') courseId: string) {
    return this.attendanceService.findByCourse(courseId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.attendanceService.findOne(id);
  }

  @Patch(':id')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  update(@Param('id') id: string, @Body() updateAttendanceDto: UpdateAttendanceDto) {
    return this.attendanceService.update(id, updateAttendanceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.attendanceService.remove(id);
  }

  @Post(':id/record')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  recordAttendance(
    @Param('id') id: string,
    @Body() createAttendanceHistoryDto: CreateAttendanceHistoryDto,
  ) {
    return this.attendanceService.recordAttendance(id, createAttendanceHistoryDto);
  }

  @Get(':id/history')
  getAttendanceHistory(@Param('id') id: string) {
    return this.attendanceService.getAttendanceHistory(id);
  }

  @Get('student/:studentId/history')
  getStudentAttendanceHistory(@Param('studentId') studentId: string) {
    return this.attendanceService.getStudentAttendanceHistory(studentId);
  }
}