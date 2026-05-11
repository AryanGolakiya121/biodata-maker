import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Payment extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true })
  currency: string;

  @Prop({ required: true, enum: ['stripe', 'razorpay'] })
  gateway: string;

  @Prop({ required: true })
  gatewayTransactionId: string;

  @Prop({ default: 'pending', enum: ['pending', 'completed', 'failed', 'refunded'] })
  status: string;

  @Prop({ type: Object })
  metadata?: any;
}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
PaymentSchema.index({ gatewayTransactionId: 1 });
