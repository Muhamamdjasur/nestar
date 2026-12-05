/**
 * ════════════════════════════════════════════════════════════════════
 *  🧠 MEMBER SERVICE — biznes logika ("miya")
 * ════════════════════════════════════════════════════════════════════
 *
 *  Resolver  → "NIMA qilish kerak"ni aytadi
 *  Service   → "QANDAY qilish"ni biladi va bajaradi
 *  Bazaga (MongoDB) faqat Service murojaat qiladi — Resolver hech qachon!
 *
 *  📍 Hozirgi holat: metodlar vaqtincha "stub" — faqat matn qaytaradi.
 *     Maqsad: Client → Resolver → Service zanjiri ishlayotganini tekshirish.
 *  🔜 Keyingi qadam: memberModel orqali haqiqiy bazaga yozish / o'qish.
 */

import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Member } from '../../libs/dto/member/member';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input';
import { Message } from '../../libs/enums/common.enum';
import { MemberStatus } from '../../libs/enums/member.enum';

// @Injectable() → "bu klassni boshqa joyga inject qilsa bo'ladi" degan belgi.
//                 Shu tufayli Resolver constructor'da uni qabul qila oladi.
@Injectable()
export class MemberService {
  // 🗄  @InjectModel('Member') → MemberModule'dagi forFeature'da
  //     ro'yxatdan o'tgan 'Member' modelini shu yerga olib keladi.
  //     memberModel orqali keyin: .create()  .findOne()  .findByIdAndUpdate() ...
  //     Model<null> → hozircha vaqtincha tip; keyin Member tipi bilan almashtiriladi.
 constructor(@InjectModel('Member') private readonly memberModel: Model<Member>) {}



  // ✍️  SIGNUP       → 🔜 yangi a'zoni bazaga saqlaydi
  public async signup(input: MemberInput): Promise<Member> {
    // TODO: Hash Password
    
    
    try {
        const result = await this.memberModel.create(input);
        // TODO: Authentication via TOKEN
        return result
    } catch (err) {
        console.log('Error, Service.model:', err);
        throw new BadRequestException(err);
    }
    
  }

  // 🔑  LOGIN        → 🔜 a'zoni topib, parolini tekshiradi
  public async login(input: LoginInput): Promise<Member> {
    const { memberNick, memberPassword } = input;
    const response = await this.memberModel
    .findOne({ memberNick: memberNick })
    .select('+memberPassword')
    .exec();
    if (!response || response.memberStatus === MemberStatus.DELETE) { 
        throw new InternalServerErrorException(Message.NO_MEMBER_NICK);
    } else if(response.memberStatus === MemberStatus.BLOCK) {
        throw new InternalServerErrorException(Message.BLOCK_MEMBER);
    }


    // TODO Compare Passwords
    const isMatch = memberPassword === response.memberPassword;
    if(!isMatch) throw new InternalServerErrorException(Message.WRONG_PASSWORD);
    return response;
  }

  // 🛠  UPDATE       → 🔜 a'zo ma'lumotlarini bazada yangilaydi
  public async updateMember(): Promise<string> {
    return 'updateMember executed!';
  }

  // 🔍  GET MEMBER   → 🔜 a'zoni bazadan topib qaytaradi
  public async getMember(): Promise<string> {
    return 'getMember executed!';
  }
}