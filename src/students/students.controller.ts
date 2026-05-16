import { Body, Controller, Get, Post } from '@nestjs/common';
import { StudentsService } from './students.service';


@Controller('students')
export class StudentsController {

    constructor (private readonly studentService: StudentsService){}
    @Post()
    create(@Body() body){
        return this.studentService.createStudent(body)
    }

    @Get()
    getAll(){
        return this.studentService.getStudents();
    }
}
