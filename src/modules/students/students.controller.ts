import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentDto } from './dto/student.dto';
import { AuthGuard } from '../../coommon/guards/auth-guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../generated/prisma/enums';
import { RolesGuard } from '../../coommon/decorator/roles';
import {RoleGuard} from '../../coommon/guards/role-guard'

@ApiBearerAuth()
@Controller('students')
export class StudentsController {
    constructor(private readonly studentService:StudentsService){}
    @ApiOperation({
        summary:`${Roles.admin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin,Roles.teacher)
    @Post()
    createStudent(@Body() payload :StudentDto){
        return this.studentService.createStudent(payload)
    }
}
