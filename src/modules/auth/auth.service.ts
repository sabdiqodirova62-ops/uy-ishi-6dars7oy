import {ConflictException, Injectable, NotFoundException} from "@nestjs/common";
import { PrismaService } from "../../core/database/prisma.service";
import { RegisterDto } from "./dto/register.dto";
import argon from "argon2"
import { JwtService } from "@nestjs/jwt";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
    constructor(
        private prisma : PrismaService,
        private jwtService: JwtService
    ) {}
    async register(payload: RegisterDto ) {
        const hashPassword=await argon.hash(payload.password)
        const existUser=await this.prisma.user.findFirst({
            where: {
                phone: payload.phone
            }
        })
        if(existUser) {
            throw new ConflictException("User with this phone number already exists")
        }
        let newUser=await this.prisma.user.create({
            data:{
                ...payload,
                password:hashPassword
            }
        })
        return {
            success:true,
            message:"User registered successfully",
            accessToken: this.jwtService.sign({ id: newUser.id , role: newUser.role },{secret:process.env.SECRET_KEY})
        }
    }
    async login(payload:LoginDto){
          if (!payload.password || !payload.phone) {
        throw new NotFoundException("Phone and password required");
    }

        let existUser= await this.prisma.user.findFirst({
            where:{
                phone:payload.phone
            }
        })
        if(!existUser){
            throw new NotFoundException("user not found with this phone or password")
        }
        
        if( !await argon.verify(existUser.password, payload.password)){
            throw new NotFoundException("user not found with this phone or password")
        }
         return {
            success:true,
            message:"User login successfully",
            accessToken: this.jwtService.sign({ id: existUser.id , role: existUser.role },{secret:process.env.SECRET_KEY})
        }
    }
}