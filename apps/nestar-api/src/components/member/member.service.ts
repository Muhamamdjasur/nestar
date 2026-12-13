/**
 * ════════════════════════════════════════════════════════════════════
 *  🧠 MEMBER SERVICE — biznes logika ("miya")
 * ════════════════════════════════════════════════════════════════════
 */

import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, ObjectId } from 'mongoose';
import { Member } from '../../libs/dto/member/member';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input';
import { Message } from '../../libs/enums/common.enum';
import { MemberStatus } from '../../libs/enums/member.enum';
import { AuthService } from '../auth/auth.service';
import { MemberUpdate } from '../../libs/dto/member/member.update';

// @Injectable() → "bu klassni boshqa joyga inject qilsa bo'ladi" degan belgi.
//                 Shu tufayli Resolver constructor'da uni qabul qila oladi.
@Injectable()
export class MemberService {
 constructor(@InjectModel('Member') private readonly memberModel: Model<Member>, 
 private authService: AuthService) {}



  // ─────────────────────────────────────────────────────────────────────
  //  ✍️  SIGNUP — yangi a'zoni bazaga yozish
  // ─────────────────────────────────────────────────────────────────────
  public async signup(input: MemberInput): Promise<Member> {
    input.memberPassword = await this.authService.hashPassword(input.memberPassword);


    try {
        const result = await this.memberModel.create(input);
        // TODO: Authentication via TOKEN
        result.accessToken = await this.authService.createToken(result);
        return result
    } catch (err) {
        console.log('Error, Service.model:', err instanceof Error ? err.message : err);
        throw new BadRequestException(Message.USED_MEMBER_NICK_OR_PHONE);
    }
    
  }

  // ─────────────────────────────────────────────────────────────────────
  //  🔑  LOGIN — tizimga kirish (3 bosqichli tekshiruv)
  // ─────────────────────────────────────────────────────────────────────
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


    // memberPassword DTO'da optional (GraphQL'ga chiqmaydi) → undefined bo'lsa, login rad etiladi
    if (!response.memberPassword) throw new InternalServerErrorException(Message.WRONG_PASSWORD);

    const isMatch = await this.authService.comparePasswords(input.memberPassword, response.memberPassword);
    if (!isMatch) throw new InternalServerErrorException(Message.WRONG_PASSWORD);
    response.accessToken = await this.authService.createToken(response);

    return response;
 }

  // 🛠  UPDATE       → 🔜 a'zo ma'lumotlarini bazada yangilaydi
  public async updateMember(memberId: ObjectId, input: MemberUpdate): Promise<Member> {
  const result: Member | null = await this.memberModel
    .findOneAndUpdate(
      {
        _id: memberId,
        memberStatus: MemberStatus.ACTIVE,
      },
      input,
      { new: true },
    )
    .exec();
  if (!result) throw new InternalServerErrorException(Message.UPLOAD_FAILED);

  result.accessToken = await this.authService.createToken(result);
  return result;
}

  // 🔍  GET MEMBER   → 🔜 a'zoni bazadan topib qaytaradi
  public async getMember(): Promise<string> {
    return 'getMember executed!';
  }

  public async getAllMembersByAdmin(): Promise<string> {
  return 'getAllMembersByAdmin executed!';
}

public async updateMemberByAdmin(): Promise<string> {
  return 'updateMemberByAdmin executed!';
}
}