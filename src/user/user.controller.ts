import { Controller, Post, Get, Body } from '@nestjs/common';
import { UserService } from './user.service';
import {CreateUserDTO} from "./DTO/create-user.dto"
@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

  @Post()
  create(@Body() body: CreateUserDTO){
    return this.userService.createUser(body);
  }

  @Get()
  findAll(){
    return this.userService.getUsers();
  }
}

