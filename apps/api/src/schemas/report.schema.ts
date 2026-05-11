import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Report extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  reporterId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Biodata' })
  targetBiodataId?: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
  targetUserId?: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  reason: string;

  @Prop()
  description?: string;

  @Prop({ default: 'pending', enum: ['pending', 'resolved', 'dismissed'] })
  status: string;
}

export const ReportSchema = SchemaFactory.createForClass(Report);
