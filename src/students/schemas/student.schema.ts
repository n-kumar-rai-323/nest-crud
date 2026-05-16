import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Document, Types} from "mongoose";

@Schema({timestamps: true})
export class StudentData extends Document{
    @Prop({required: true})
    name: string;

    @Prop({required: true, unique: true})
    email: string;

    @Prop({type: Types.ObjectId, ref: 'AddressData',required:true })
    address: Types.ObjectId

}

export const StudentSchemas= SchemaFactory.createForClass(StudentData)