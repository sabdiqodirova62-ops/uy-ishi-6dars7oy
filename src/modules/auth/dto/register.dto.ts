import { ApiProperty } from "@nestjs/swagger";
import { IsMobilePhone, IsNotEmpty, IsString, MinLength } from "class-validator";

export class RegisterDto {
    @ApiProperty({example:"ali valiyey"})
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    fullname:string
    @ApiProperty({example:"+998998850109"})
    @IsMobilePhone("uz-UZ")

    phone:string
    @ApiProperty({example:"12345678"}) 
    @IsString()
    @MinLength(6)
    password:string
}

