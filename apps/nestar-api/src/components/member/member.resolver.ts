/**
 * ════════════════════════════════════════════════════════════════════
 *  🚪 MEMBER RESOLVER — GraphQL so'rovlarini qabul qiluvchi "eshik"
 * ════════════════════════════════════════════════════════════════════
 * */

import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input';
import { Member } from '../../libs/dto/member/member';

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
  @Mutation(() => String)
  public async updateMember(): Promise<string> {
    console.log('Mutation: updateMember');
    return this.memberService.updateMember();
  }

  // ─────────────────────────────────────────────────────────────────────
  //  🔍  GET MEMBER — a'zoni olish (o'qish)   │  query { getMember }
  // ─────────────────────────────────────────────────────────────────────
  //  ☝️ Bu yagona @Query — chunki u hech narsani o'zgartirmaydi, faqat o'qiydi
  @Query(() => String)
  public async getMember(): Promise<string> {
    console.log('Query: getMember');
    return this.memberService.getMember();
  }
}