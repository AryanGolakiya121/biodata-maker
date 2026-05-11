import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminService } from './admin.service';
import { User, UserSchema } from '../../schemas/user.schema';
import { Biodata, BiodataSchema } from '../../schemas/biodata.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Biodata.name, schema: BiodataSchema },
    ]),
  ],
  providers: [AdminService],
  exports: [AdminService],
})
export class AdminModule {}
