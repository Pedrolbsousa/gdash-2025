import { Controller, Get } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Test } from './test.schema';

@Controller('test')
export class TestController {
  constructor(
    @InjectModel(Test.name) private testModel: Model<Test>,
  ) {}

  @Get()
  async test() {
    const doc = await this.testModel.create({ name: 'ok' });
    return doc;
  }
}
