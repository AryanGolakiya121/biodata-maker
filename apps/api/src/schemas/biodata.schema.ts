import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Biodata extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Template', required: true })
  templateId: MongooseSchema.Types.ObjectId;

  @Prop({ unique: true })
  slug: string;

  @Prop({ type: Object, required: true })
  personalDetails: any;

  @Prop({ type: Object })
  familyDetails?: any;

  @Prop({ type: Object })
  educationAndCareer?: any;

  @Prop({ type: Object })
  horoscopeDetails?: any;

  @Prop({ type: Object })
  partnerPreferences?: any;

  @Prop({ type: [String] })
  gallery?: string[];

  @Prop({ default: 'draft', enum: ['draft', 'published', 'private'] })
  status: string;

  @Prop({ default: false })
  isPremium: boolean;

  @Prop({ default: 0 })
  viewsCount: number;

  @Prop({ default: 0 })
  downloadsCount: number;

  @Prop({ default: null })
  deletedAt?: Date;
}

export const BiodataSchema = SchemaFactory.createForClass(Biodata);
BiodataSchema.index({ userId: 1 });
BiodataSchema.index({ slug: 1 });
