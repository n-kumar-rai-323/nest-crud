import { Schema, Prop, SchemaFactory } from "@nestjs/mongoose";
import { Document} from "mongoose";
import {Address, AddressSchema} from "./address.schema";



@Schema({
    timestamps: true
})

export class User extends Document{

    @Prop({required: true})
    name: string;

    @Prop({required: true, unique: true})
    email: string;

    @Prop({type: AddressSchema, required: true})
    address: Address;
}

export const UserSchema = SchemaFactory.createForClass(User);