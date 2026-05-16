import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AddressData } from './schemas/address.schema';
import { StudentData } from './schemas/student.schema';


@Injectable()
export class StudentsService {
    constructor(
        @InjectModel(AddressData.name) 
        private AddressModel: Model<AddressData>,
        @InjectModel(StudentData.name)
        private StudentModel: Model<StudentData>
    ){}

    async createStudent(data): Promise<StudentData>{
        const address = await this.AddressModel.create({
            street: data.street,
            city:data.city,
            country: data.country,
            zipCode: data.zipCode
        });

        const CreateStudent = await this.StudentModel.create({
            name : data.name,
            email: data.email,
            address: address._id,
        })
        return CreateStudent

    } 

    async getStudents():Promise<StudentData[]>{
        return this.StudentModel.find().populate('address')
    }
}
