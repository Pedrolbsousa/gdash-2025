import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
   HealthModule,
    // outros módulos...
  ],
})
export class AppModule {}
