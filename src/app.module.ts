import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { StudentModule } from './student/student.module'
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmailModule } from './email/email.module';
import { UserModule } from './user/user.module';
import { StudentsModule } from './students/students.module';

@Module({
  imports: [
    // Load environment variables
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // MongoDB connection
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URL'),
        serverSelectionTimeoutMS: 5000, // optional (production safety)
        autoIndex:true
      }),
    }),

    EmailModule,
    StudentModule,
    UserModule,
    StudentsModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }