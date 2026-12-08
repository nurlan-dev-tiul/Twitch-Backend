import { Args, Mutation, Resolver, Query } from '@nestjs/graphql';
import { AccountService } from './account.service.js';
import { UserModel } from './models/user.model.js';
import { CreateUserInput } from './inputs/create-user.input.js';

@Resolver('Account')
export class AccountResolver {
  constructor(private readonly accountService: AccountService) {}

  // Получение всех пользователей
  @Query(() => [UserModel], {name: 'findAllUsers'})
  async findAll() {
    return this.accountService.findAll()
  }
  // Добавляем пользователя в БД
  @Mutation(() => UserModel, { name: 'createUser' })
  async create(@Args('data') input: CreateUserInput){
   return this.accountService.create(input);
  }
}
