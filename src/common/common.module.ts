import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';

@Module({
  imports: [ConfigModule],
  controllers: [UsersController],
  providers: [UsersService]
})
export class CommonModule {}
