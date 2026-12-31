import {
  IsEmail,
  IsString,
  MinLength,
  MaxLength,
  Matches,
  IsOptional,
} from "class-validator";
import { Match } from "./match.decorator";

export class RegisterDto {
  @IsString({ message: "Full name is required" })
  @MinLength(2, { message: "Full name must be at least 2 characters" })
  fullName: string;

  @IsEmail({}, { message: "Please enter a valid email address" })
  email: string;

  @IsString({ message: "Password is required" })
  @MinLength(8, { message: "Password must be at least 8 characters" })
  @MaxLength(128, { message: "Password must not exceed 128 characters" })
  @Matches(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
  @Matches(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
  @Matches(/[0-9]/, { message: "Password must contain at least one number" })
  password: string;

  @IsString({ message: "Confirm password is required" })
  @Match("password", { message: "Passwords do not match" })
  confirmPassword: string;
}
