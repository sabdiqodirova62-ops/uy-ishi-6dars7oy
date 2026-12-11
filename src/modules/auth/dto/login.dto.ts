import { PartialType } from "@nestjs/swagger";
import { RegisterDto } from "./register.dto.js";

export class LoginDto extends PartialType(RegisterDto) {}