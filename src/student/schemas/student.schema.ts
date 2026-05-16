import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Document} from "mongoose";

export type StudentDocument = Student & Document;

@Schema({timestamps: true})
export class Student{
    @Prop({required: true})
    name: string;

    @Prop({required: true})
    age: number;

    @Prop({required: true})
    email : string;

    @Prop({required: true})
    phone : string;

    @Prop({required: true})
    address : string;

    @Prop({required: true})
    course : string;

    @Prop({required: true})
    grade : string;

    @Prop({required: true})
    enrollmentDate : Date;

    @Prop({required: true})
    graduationDate : Date;

    @Prop({required: true})
    isActive : boolean;
    
}

export const StudentSchema = SchemaFactory.createForClass(Student);