import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Document} from "mongoose";
@Schema({ timestamps: true})

export class AddressData extends Document{
    
    @Prop({required: true})
    street: string;

    @Prop({required: true})
    city: string;

    @Prop({required: true})
    country: string;

    @Prop({required: true})
    zipCode: string;

}

export const AddressSchemas = SchemaFactory.createForClass(AddressData)