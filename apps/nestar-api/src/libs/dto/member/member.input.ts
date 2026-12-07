/**
 * ════════════════════════════════════════════════════════════════════
 *  📥 MEMBER INPUT DTO — client'dan KELADIGAN ma'lumot shakli
 * ════════════════════════════════════════════════════════════════════
 *
 *  DTO (Data Transfer Object) = "qanday ma'lumot qabul qilamiz" degan shartnoma.
 *  Har bir maydonda 2 xil dekorator ishlaydi:
 *
 *   @Field(...)              → GraphQL uchun: maydon schema'da ko'rinadi
 *   @IsNotEmpty / @Length    → class-validator uchun: ValidationPipe shu
 *                              qoidalar bo'yicha tekshiradi (xato → 400)
 *
 *  @InputType() → bu klass GraphQL'da faqat KIRISH (argument) sifatida ishlatiladi
 *
 *  ❓ Ixtiyoriy maydon 3 qatlamda belgilanadi:
 *     @IsOptional()  (validator)  +  { nullable: true }  (GraphQL)  +  ?  (TypeScript)
 */

import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, Length } from 'class-validator';
import { MemberAuthType, MemberType } from '../../enums/member.enum';

// ─────────────────────────────────────────────────────────────────────
//  ✍️  SIGNUP uchun  →  mutation { signup(input: MemberInput) }
// ─────────────────────────────────────────────────────────────────────
//   memberNick      majburiy   3–12 belgi
//   memberPassword  majburiy   5–12 belgi
//   memberPhone     majburiy
//   memberType      ixtiyoriy  (berilmasa → USER)
//   memberAuthType  ixtiyoriy  (berilmasa → PHONE)
@InputType()
export class MemberInput {
  @IsNotEmpty()
  @Length(3, 12)
  @Field(() => String)
  memberNick: string;

  @IsNotEmpty()
  @Length(5, 12)
  @Field(() => String)
  memberPassword: string;

  @IsNotEmpty()
  @Field(() => String)
  memberPhone: string;

  @IsOptional()
  @Field(() => MemberType, { nullable: true })
  memberType?: MemberType;

  @IsOptional()
  @Field(() => MemberAuthType, { nullable: true })
  memberAuthType?: MemberAuthType;
}

// ─────────────────────────────────────────────────────────────────────
//  🔑  LOGIN uchun  →  mutation { login(input: LoginInput) }
// ─────────────────────────────────────────────────────────────────────
//   Faqat 2 ta maydon yetarli: memberNick + memberPassword (qoidalar signup bilan bir xil)
@InputType()
export class LoginInput {
  @IsNotEmpty()
  @Length(3, 12)
  @Field(() => String)
  memberNick: string;

  @IsNotEmpty()
  @Length(5, 12)
  @Field(() => String)
  memberPassword: string;
}