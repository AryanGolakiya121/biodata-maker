import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Ad extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  imageUrl: string;

  @Prop({ required: true })
  linkUrl: string;

  @Prop({ default: 'banner', enum: ['banner', 'sidebar', 'interstitial'] })
  type: string;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: 0 })
  clicks: number;

  @Prop({ default: 0 })
  impressions: number;
}

export const AdSchema = SchemaFactory.createForClass(Ad);
