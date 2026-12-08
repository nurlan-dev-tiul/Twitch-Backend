import { IsEmail, IsNotEmpty, IsString, Matches, MinLength } from 'class-validator';
import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class CreateUserInput{
  @Field()
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/) // чтоб были только латинские буквы
  username: string

  @Field()
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string

  @Field()
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password: string
}