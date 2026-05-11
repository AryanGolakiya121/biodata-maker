import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class AILog extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  prompt: string;

  @Prop({ required: true })
  response: string;

  @Prop({ required: true })
  type: string; // e.g., 'profile_description', 'partner_preference'

  @Prop({ default: 0 })
  tokensUsed: number;
}

export const AILogSchema = SchemaFactory.createForClass(AILog);
