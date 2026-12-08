import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../core/prisma/prisma.service.js';
import { CreateUserInput } from './inputs/create-user.input.js';
import { hash } from 'argon2';


@Injectable()
export class AccountService {
  public constructor(private readonly prismaService: PrismaService){}

  async findAll(){
    const users = await this.prismaService.user.findMany()
    return users;
  }

  // ======= Регистрация пользователя
  async create(input: CreateUserInput){
    const { username, email, password } = input;

    // Прверяем есть ли такой пользователь в БД
    const isUsernameExists = await this.prismaService.user.findUnique({
      where: {
        username
      }
    })
    if(isUsernameExists) {
      throw new ConflictException('Это имя пользователя уже занято')
    }

    // Прверяем есть ли такой email в БД
    const isEmailExists = await this.prismaService.user.findUnique({
      where: {
        email
      }
    })
    if(isEmailExists) {
      throw new ConflictException('Эта почта уже занята')
    }

    // Сохраняем пользователя в БД
    const user = await this.prismaService.user.create({
      data: {
        username,
        email,
        password: await hash(password),
        displayName: username
      }
    })

    return user;
  }
}
