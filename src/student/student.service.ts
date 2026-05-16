import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Student, StudentDocument } from './schemas/student.schema';
import { EmailService } from '../email/email.service';

@Injectable()
export class StudentService {

    constructor(
        @InjectModel(Student.name)
        private studentModel: Model<StudentDocument>,

        private emailService: EmailService,
    ) { }

    async createStudent(data: Partial<Student>): Promise<Student> {

        const student = new this.studentModel(data);
        const saved = await student.save();

        // send email
        await this.emailService.sendEmail(
            saved.email,
            'Registration Successful 🎉',
            `<h2>Hello ${saved.name}</h2><p>Welcome to system 🚀</p>`
        );

        return saved;
    }

    async getALlStudents(): Promise<Student[]> {
        return this.studentModel.find().exec();
    }

    async getStudentById(id: string): Promise<Student | null> {
        return this.studentModel.findById(id).exec();
    }

    async updateStudent(id: string, data: Partial<Student>):
        Promise<Student | null> {
    
        const student= await this.studentModel.findByIdAndUpdate(id, {
            name: data.name ?? null,
            age: data.age ?? null,
            email: data.email ?? null,
            phone: data.phone ?? null,
            address: data.address ?? null,
            course: data.course ?? null,
            grade: data.grade ?? null,
            enrollmentDate: data.enrollmentDate ?? null,
            graduationDate: data.graduationDate ?? null,
            isActive: data.isActive ?? null,
        }, {overwrite: true, new: true}).exec();

        // if(student){
        //     // send email
        //     await this.emailService.sendEmail(
        //         student.email,
        //         'Profile Updated ✏️',
        //         `<h2>Hello ${student.name}</h2><p>Your profile has been updated successfully.</p>`
        //     );
        // }
        return student;
    }

    // patch
    async patchStudent(id: string, data: Partial<Student>): Promise<Student | null> {
        return this.studentModel.findByIdAndUpdate(id, data, { new: true }).exec();
    }
    async deleteStudent(id: string): Promise<Student | null> {
        return this.studentModel.findByIdAndDelete(id).exec();
    }
}