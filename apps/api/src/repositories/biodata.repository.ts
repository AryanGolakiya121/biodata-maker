import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepository } from './base.repository';
import { Biodata } from '../schemas/biodata.schema';

@Injectable()
export class BiodataRepository extends BaseRepository<Biodata> {
  constructor(@InjectModel(Biodata.name) private biodataModel: Model<Biodata>) {
    super(biodataModel);
  }
}
