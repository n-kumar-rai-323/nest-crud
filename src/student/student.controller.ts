import { Body, Controller, Get, Param, Post, Put, Patch, Delete, NotFoundException } from '@nestjs/common';
import { StudentService } from './student.service';
import { Student } from './schemas/student.schema';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) { }
    @Post()
    async addStudent(@Body() data: Partial<Student>): Promise<Student> {
        return this.studentService.createStudent(data)
    }
    @Get()
    async getAllStudents() {
        return this.studentService.getALlStudents();
    }
    @Get(":id")
    async getStudentById(@Param("id") id: string) {
        return this.studentService.getStudentById(id);
    }
    @Put(":id")
    async updateStudent(@Param("id") id: string, @Body() data: Partial<Student>) {
        return this.studentService.updateStudent(id, data)
    }
    @Patch(":id")
    async patchStudent(@Param("id") id: string, @Body() data: Partial<Student>) {
        return this.studentService.patchStudent(id, data);
    }

    @Delete(":id")
    async deleteStudent(@Param("id") id: string) {
        const result = await this.studentService.deleteStudent(id);
        if (!result) {
            throw new NotFoundException("Student not found");
        }

        return {
            message: "Student deleted successfully",
            id,
        };
    }

}
