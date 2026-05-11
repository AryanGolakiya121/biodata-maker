import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../../schemas/user.schema';
import { Biodata } from '../../schemas/biodata.schema';

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Biodata.name) private biodataModel: Model<Biodata>,
  ) {}

  async getStats() {
    const totalUsers = await this.userModel.countDocuments();
    const totalBiodatas = await this.biodataModel.countDocuments();
    return { totalUsers, totalBiodatas };
  }
}
