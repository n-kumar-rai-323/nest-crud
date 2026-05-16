import { Injectable } from '@nestjs/common';
import { User } from 'src/user/schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import {CreateUserDTO} from "./DTO/create-user.dto"

@Injectable()
export class UserService {
    constructor(
        @InjectModel(User.name) 
        private userModel: Model<User>
    ) {}

    async createUser(data: CreateUserDTO): Promise<User>{
      const createdUser = new this.userModel(data);
      return createdUser.save();
    }

    async getUsers(): Promise<User[]>{
        return this.userModel.find().exec();
    }
}
