import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { StudentDto } from './dto/student.dto';

@Injectable()
export class StudentsService {
    constructor(private prisma:PrismaService,
        private jwtService: JwtService
    ){}


    async createStudent(payload:StudentDto){
        let student=await this.prisma.students.create({
            data:payload
        }
        )
        return{
            succes:true,
            message:"student created succesfully",
             accessToken: this.jwtService.sign({ id: student.id , role: "student" },{secret:process.env.SECRET_KEY})
        }
        
    }
}
