import { Module } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { StudentData, StudentSchemas } from './schemas/student.schema';
import { AddressData, AddressSchemas } from './schemas/address.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {name:StudentData.name, schema: StudentSchemas},
      {name: AddressData.name, schema: AddressSchemas}
    ]),
  ],
  providers: [StudentsService],
  controllers: [StudentsController]
})
export class StudentsModule {}
