/**
 * ════════════════════════════════════════════════════════════════════
 *  🚪 MEMBER RESOLVER — GraphQL so'rovlarini qabul qiluvchi "eshik"
 * ════════════════════════════════════════════════════════════════════
 *
 *  Resolver = REST'dagi Controller'ning GraphQL'dagi "egizagi".
 *  U so'rovni faqat QABUL qiladi va Service'ga UZATADI — logika yozmaydi.
 *
 *  🔄 Bitta so'rovning yo'li (boshidan oxirigacha):
 *
 *   1️⃣  Client ──▶ POST http://localhost:3000/graphql
 *                  mutation { signup }
 *   2️⃣  GraphQLModule (AppModule'da) → "signup" nomli metodni topadi
 *   3️⃣  MemberResolver.signup()      → console'ga log yozadi
 *   4️⃣  MemberService.signup()       → ishni bajaradi, natija qaytaradi
 *   5️⃣  Client ◀── { "data": { "signup": "signup executed!" } }
 *
 *  📖 Mutation vs Query:
 *     @Mutation → ma'lumotni O'ZGARTIRADI  (yaratish / yangilash / o'chirish)
 *     @Query    → ma'lumotni faqat O'QIYDI (olish)
 *
 *  🧪 Sinash: brauzerda http://localhost:3000/graphql → Playground ochiladi
 *     (port .env dagi PORT_API'dan olinadi, bo'lmasa 3000)
 */

import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { UsePipes, ValidationPipe } from '@nestjs/common';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input';

// @Resolver() → bu klassni GraphQL'ga "men so'rov qabul qilaman" deb tanitadi
@Resolver()
export class MemberResolver {
  // 💉 Dependency Injection: Nest MemberService obyektini O'ZI yaratib, shu yerga beradi.
  //    Biz hech qachon `new MemberService()` deb yozmaymiz!
  constructor(private readonly memberService: MemberService) {}

  // ─────────────────────────────────────────────────────────────────────
  //  ✍️  SIGNUP — ro'yxatdan o'tish           │  mutation { signup }
  // ─────────────────────────────────────────────────────────────────────
  //  () => String     → GraphQL uchun tip  (schema'da: signup: String!)
  //  Promise<string>  → TypeScript uchun tip (async bo'lgani uchun Promise)
  @Mutation(() => String)
  @UsePipes(ValidationPipe)
  public async signup(@Args("input") input: MemberInput): Promise<string> {
    console.log('Mutation: signup');
    console.log('input:', input);
    return this.memberService.signup();
  }

  // ─────────────────────────────────────────────────────────────────────
  //  🔑  LOGIN — tizimga kirish               │  mutation { login }
  // ─────────────────────────────────────────────────────────────────────
  @Mutation(() => String)
  public async login(@Args("input") input: LoginInput): Promise<string> {
    console.log('Mutation: login');
    return this.memberService.login();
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