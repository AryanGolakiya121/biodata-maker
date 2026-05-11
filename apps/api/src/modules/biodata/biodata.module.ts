import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BiodataController } from './biodata.controller';
import { BiodataRepository } from '../../repositories/biodata.repository';
import { Biodata, BiodataSchema } from '../../schemas/biodata.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Biodata.name, schema: BiodataSchema }]),
  ],
  controllers: [BiodataController],
  providers: [BiodataRepository],
})
export class BiodataModule {}
