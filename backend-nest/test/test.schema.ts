import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Test extends Document {
  @Prop()
  name: string;
}

export const TestSchema = SchemaFactory.createForClass(Test);
