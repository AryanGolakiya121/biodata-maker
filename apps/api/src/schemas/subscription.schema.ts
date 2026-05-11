import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Subscription extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true, enum: ['free', 'monthly', 'annual'] })
  planType: string;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ default: 'active', enum: ['active', 'expired', 'cancelled'] })
  status: string;

  @Prop()
  stripeSubscriptionId?: string;

  @Prop()
  razorpaySubscriptionId?: string;
}

export const SubscriptionSchema = SchemaFactory.createForClass(Subscription);
