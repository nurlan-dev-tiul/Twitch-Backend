import { ID, ObjectType, Field } from "@nestjs/graphql";

// Описываем модель на то какие данные мы будем получать
@ObjectType()
export class UserModel {
  @Field(() => ID)
  id: String

  @Field(() => String)
  username: String

  @Field(() => String)
  email: String

  @Field(() => String)
  password: String

  @Field(() => String)
  displayName: String

  @Field(() => String, {nullable: true})
  avatar: String

  @Field(() => String, {nullable: true})
  bio: String

  @Field(() => Date)
  createdAt: Date

  @Field(() => Date)
  updatedAt: Date
}