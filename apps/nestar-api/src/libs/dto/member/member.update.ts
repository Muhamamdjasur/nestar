import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, Length } from 'class-validator';
import { MemberStatus, MemberType } from '../../enums/member.enum';
import type { ObjectId } from 'mongoose';

// ─────────────────────────────────────────────────────────────────────
//  ✏️  UPDATE uchun  →  mutation { updateMember(input: MemberUpdate) }
// ─────────────────────────────────────────────────────────────────────
//   _id majburiy (kimni yangilash kerakligini bilish uchun),
//   qolgan barcha maydonlar ixtiyoriy: faqat yuborilganlari yangilanadi
@InputType()
export class MemberUpdate {
  @IsNotEmpty()
  @Field(() => String)
  _id?: ObjectId;

  @IsOptional()
  @Field(() => MemberType, { nullable: true })
  memberType?: MemberType;

  @IsOptional()
  @Field(() => MemberStatus, { nullable: true })
  memberStatus?: MemberStatus;

  @IsOptional()
  @Field(() => String, { nullable: true })
  memberPhone?: string;

  @IsOptional()
  @Length(3, 12)
  @Field(() => String, { nullable: true })
  memberNick?: string;

  @IsOptional()
  @Length(5, 12)
  @Field(() => String, { nullable: true })
  memberPassword?: string;

  @IsOptional()
  @Length(3, 100)
  @Field(() => String, { nullable: true })
  memberFullName?: string;

  @IsOptional()
  @Field(() => String, { nullable: true })
  memberImage?: string;

  @IsOptional()
  @Field(() => String, { nullable: true })
  memberAddress?: string;

  @IsOptional()
  @Field(() => String, { nullable: true })
  memberDesc?: string;

  //   @Field yo'q: client yubora olmaydi, faqat service ichida o'rnatiladi
  //   (memberStatus = DELETE bo'lganda)
  deletedAt?: Date;
}