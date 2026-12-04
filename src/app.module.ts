import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { PlayersModule } from './players/players.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PlayersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
