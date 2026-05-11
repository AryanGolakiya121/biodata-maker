import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ select: false })
  password?: string;

  @Prop({ required: true })
  fullName: string;

  @Prop({ default: 'USER', enum: ['SUPER_ADMIN', 'ADMIN', 'MODERATOR', 'USER', 'PREMIUM_USER'] })
  role: string;

  @Prop({ default: false })
  isEmailVerified: boolean;

  @Prop()
  googleId?: string;

  @Prop()
  avatarUrl?: string;

  @Prop({ default: null })
  deletedAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index({ email: 1 });
