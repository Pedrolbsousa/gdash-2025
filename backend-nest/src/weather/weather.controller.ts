import { Controller, Post, Body, Get, Query, Header } from '@nestjs/common';
import { WeatherService } from './weather.service';

@Controller('weather')
export class WeatherController {
  constructor(private svc: WeatherService) {}

  @Post('logs')
  async create(@Body() dto: any) {
    return this.svc.create(dto);
  }

  @Get('logs')
  async list(@Query('limit') limit = '100') {
    return this.svc.findAll(parseInt(limit));
  }

  @Get('export.csv')
  @Header('Content-Type', 'text/csv')
  @Header('Content-Disposition', 'attachment; filename=weather.csv')
  async exportCsv() {
    const csv = await this.svc.exportCsv();
    return csv;
  }

  @Get('insights')
  async insights() {
    return this.svc.getInsights();
  }
}
