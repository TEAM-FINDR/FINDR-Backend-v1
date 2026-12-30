import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { UsersController } from './users.controller';
import { ProfilesModule } from '../profiles/profiles.module';

@Module({ imports: [AuthModule, ProfilesModule], controllers: [UsersController] })
export class UsersModule {}
