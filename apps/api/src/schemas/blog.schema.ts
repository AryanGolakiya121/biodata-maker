import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Blog extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop({ required: true })
  content: string;

  @Prop()
  featuredImage?: string;

  @Prop({ type: [String] })
  tags: string[];

  @Prop({ default: 'draft', enum: ['draft', 'published'] })
  status: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
  authorId: MongooseSchema.Types.ObjectId;
}

export const BlogSchema = SchemaFactory.createForClass(Blog);
