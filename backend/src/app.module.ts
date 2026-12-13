import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './shared/database/database.module';
import { UsersModule } from './users/users.module';
import { TrainsModule } from './trains/trains.module';
import { TicketsModule } from './tickets/tickets.module';

@Module({
  imports: [DatabaseModule, UsersModule, TrainsModule, TicketsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
