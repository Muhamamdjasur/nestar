/**
 * ════════════════════════════════════════════════════════════════════
 *  🚪 MEMBER RESOLVER — GraphQL so'rovlarini qabul qiluvchi "eshik"
 * ════════════════════════════════════════════════════════════════════
 * */

import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input';
import { Member } from '../../libs/dto/member/member';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/guards/auth.guard';
import { AuthMember } from '../auth/decorators/authMember.decorator';
import { ObjectId } from 'mongoose';

// @Resolver() → bu klassni GraphQL'ga "men so'rov qabul qilaman" deb tanitadi
@Resolver()
export class MemberResolver {
  constructor(private readonly memberService: MemberService) {}

  // ─────────────────────────────────────────────────────────────────────
  //  ✍️  SIGNUP — ro'yxatdan o'tish           │  mutation { signup }
  // ─────────────────────────────────────────────────────────────────────
  @Mutation(() => Member)
  public async signup(@Args("input") input: MemberInput): Promise<Member> {
    console.log('Mutation: signup');
    console.log('input:', input);
    return await this.memberService.signup(input);
  }

  // ─────────────────────────────────────────────────────────────────────
  //  🔑  LOGIN — tizimga kirish               │  mutation { login }
  // ─────────────────────────────────────────────────────────────────────
  @Mutation(() => Member)
  public async login(@Args("input") input: LoginInput): Promise<Member> {
    console.log('Mutation: login');
    return await this.memberService.login(input);
  }

  // ─────────────────────────────────────────────────────────────────────
  //  🛠  UPDATE MEMBER — ma'lumotni yangilash │  mutation { updateMember }
  // ─────────────────────────────────────────────────────────────────────

  @UseGuards(AuthGuard)
  @Mutation(() => String)
  public async updateMember(@AuthMember('_id') memberId: ObjectId): Promise<string> {
    console.log('Mutation: updateMember');
    console.log(typeof memberId);
    console.log(memberId);
    return this.memberService.updateMember();
  }

  // ─────────────────────────────────────────────────────────────────────
  //  🔍  GET MEMBER — a'zoni olish (o'qish)   │  query { getMember }
  // ─────────────────────────────────────────────────────────────────────
  @Query(() => String)
  public async getMember(): Promise<string> {
    console.log('Query: getMember');
    return this.memberService.getMember();
  }

  /** ADMIN **/

// Authorization: ADMIN
@Mutation(() => String)
public async getAllMembersByAdmin(): Promise<string> {
  return this.memberService.getAllMembersByAdmin();
}

// Authorization: ADMIN
@Mutation(() => String)
public async updateMemberByAdmin(): Promise<string> {
  console.log('Mutation: updateMemberByAdmin');
  return this.memberService.updateMemberByAdmin();
  }
}