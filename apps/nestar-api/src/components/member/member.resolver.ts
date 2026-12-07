/**
 * ════════════════════════════════════════════════════════════════════
 *  🚪 MEMBER RESOLVER — GraphQL so'rovlarini qabul qiluvchi "eshik"
 * ════════════════════════════════════════════════════════════════════
 * } }
 *
 *  📖 Mutation vs Query:
 *     @Mutation → ma'lumotni O'ZGARTIRADI  (yaratish / yangilash / o'chirish)
 *     @Query    → ma'lumotni faqat O'QIYDI (olish)
 *
 *  🧪 Sinash: brauzerda http://localhost:3007/graphql → Playground ochiladi
 *     (port .env dagi PORT_API'dan olinadi, bo'lmasa 3007)
 */

import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { InternalServerErrorException, } from '@nestjs/common';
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
    try {
        console.log('Mutation: signup');
        console.log('input:', input);
        return await this.memberService.signup(input);
    } catch (err) {
        console.log('Error, signup:', err);
        throw new InternalServerErrorException(err);
    }
  }

  // ─────────────────────────────────────────────────────────────────────
  //  🔑  LOGIN — tizimga kirish               │  mutation { login }
  // ─────────────────────────────────────────────────────────────────────
  @Mutation(() => Member)
  public async login(@Args("input") input: LoginInput): Promise<Member> {
       try { 
        console.log('Mutation: login');
        return await this.memberService.login(input);
    } catch (err) {
        console.log('Error, login:', err);
        throw new InternalServerErrorException(err);
    }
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