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

import { Field, ObjectType } from '@nestjs/graphql';
import type { ObjectId } from 'mongoose';
import { ViewGroup } from '../../enums/view.enum';

@ObjectType()
export class View {
  @Field(() => String)
  _id: ObjectId;

  @Field(() => ViewGroup)
  viewGroup: ViewGroup;

  @Field(() => String)
  viewRefId: ObjectId;

  @Field(() => String)
  memberId: ObjectId;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}