import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true, collection: 'wildlife_users' })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({
    required: [true, 'Please add an email'],
    unique: true,
    trim: true,
    lowercase: true,
  })
  email: string;

  @Prop({
    required: [true, 'Please add a password'],
    minlength: 6,
    select: false,
  })
  password: string;

  @Prop({ required: true, trim: true })
  phoneNumber: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);