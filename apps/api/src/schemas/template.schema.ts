import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Template extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  thumbnailUrl: string;

  @Prop({ required: true })
  config: MongooseSchema.Types.Mixed; // Layout config

  @Prop({ default: 'free', enum: ['free', 'premium'] })
  type: string;

  @Prop({ default: 0 })
  price: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ type: [String] })
  categories: string[];
}

export const TemplateSchema = SchemaFactory.createForClass(Template);
