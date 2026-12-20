/**
 * ════════════════════════════════════════════════════════════════════
 *  📤 MEMBER DTO — client'ga QAYTADIGAN ma'lumot shakli
 * ════════════════════════════════════════════════════════════════════
 *
 *  @ObjectType() → GraphQL'da `type Member { ... }` bo'lib chiqadi.
 *  signup va login shu tipni qaytaradi:  @Mutation(() => Member)
 *  Client faqat o'ziga kerakli maydonlarni so'raydi:  { _id memberNick memberType }
 *
 *  🧩 Tiplar:  String → matn  │  Int → butun son  │  Date → sana  │  Enum → tayin qiymatlar
 *  ❓ { nullable: true }  → bu maydon bo'sh (null) bo'lishi mumkin
 *  🔒 memberPassword'da @Field YO'Q → GraphQL uni client'ga HECH QACHON chiqarmaydi
 */

import { Field, Int, ObjectType } from '@nestjs/graphql';
import * as mongoose from 'mongoose';
import { MemberAuthType, MemberStatus, MemberType } from '../../enums/member.enum';
import { MeLiked } from '../like/like';
import { MeFollowed } from '../follow/follow';

@ObjectType()
export class Member {
  // 🆔 MongoDB ObjectId → GraphQL'ga String qilib beriladi
  @Field(() => String)
  _id: mongoose.ObjectId;

  // 🏷  Enum maydonlar — member.enum.ts dagi registerEnumType tufayli GraphQL ularni taniydi

  @Field(() => MemberType)
  memberType: MemberType;

  @Field(() => MemberStatus)
  memberStatus: MemberStatus;

  @Field(() => MemberAuthType)
  memberAuthType: MemberAuthType;

  // 👤 Asosiy ma'lumotlar
  @Field(() => String)
  memberPhone: string;

  @Field(() => String)
  memberNick: string;

  // 🔒 @Field yo'q → faqat backend ichida (login'da parolni solishtirish uchun)
  memberPassword?: string;

  @Field(() => String, { nullable: true })
  memberFullName?: string;

  @Field(() => String)
  memberImage: string;

  @Field(() => String, { nullable: true })
  memberAddress?: string;

  @Field(() => String, { nullable: true })
  memberDesc?: string;

  // 📊 Statistika hisoblagichlari (schema'da hammasi default: 0)
  @Field(() => Int)
  memberProperties: number;

  @Field(() => Int)
  memberArticles: number;

  @Field(() => Int)
  memberFollowers: number;

  @Field(() => Int)
  memberFollowings: number;

  @Field(() => Int)
  memberPoints: number;

  @Field(() => Int)
  memberLikes: number;

  @Field(() => Int)
  memberViews: number;

  @Field(() => Int)
  memberComments: number;

  @Field(() => Int)
  memberRank: number;

  @Field(() => Int)
  memberWarnings: number;

  @Field(() => Int)
  memberBlocks: number;

  // 🕒 Vaqt belgilari
  //    deletedAt              → o'chirilgan vaqti (o'chirilmagan bo'lsa — null)
  //    createdAt / updatedAt  → schema'dagi { timestamps: true } avtomatik yozadi
  @Field(() => Date, { nullable: true })
  deletedAt?: Date;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;


  @Field(() => String, { nullable: true })
  accessToken?: String;

  /** from aggregation **/

  @Field(() => [MeLiked], { nullable: true })
  meLiked?: MeLiked[];

  @Field(() => [MeFollowed], { nullable: true })
  meFollowed?: MeFollowed[];
}

@ObjectType()
export class TotalCounter {
  @Field(() => Int, { nullable: true })
  total: number;
}

@ObjectType()
export class Members {
  @Field(() => [Member])
  list: Member[];

  @Field(() => [TotalCounter], { nullable: true })
  metaCounter: TotalCounter[];
}