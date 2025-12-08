import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WeatherLog } from './schemas/weather-log.schema';
import { createObjectCsvStringifier } from 'csv-writer';
import * as ExcelJS from 'exceljs';
import { simpleInsights } from '../utils/insights';

@Injectable()
export class WeatherService {
  constructor(@InjectModel(WeatherLog.name) private model: Model<WeatherLog>) {}

  async create(dto: any) {
    const doc = await this.model.create({ ...dto, timestamp: new Date(dto.timestamp) });
    return { id: doc._id };
  }

  async findAll(limit = 100) {
    return this.model.find().sort({ createdAt: -1 }).limit(limit).lean();
  }
  async exportCsv(): Promise<string> {
    const docs = await this.model.find().limit(1000).lean().exec();
    if (!docs.length) return '';

    const keys = ['timestamp', 'temperature', 'humidity', 'wind_speed', 'condition'];
    const header = keys.join(',') + '\n';
    const rows = docs.map(d => keys.map(k => JSON.stringify(d[k] ?? '')).join(',')).join('\n');
    return header + rows;
  }

  async getInsights() {
    const rows = await this.model.find().sort({ createdAt: -1 }).limit(48).lean();
    return simpleInsights(rows);
  }
}
