import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export class DatabaseConfig {
  static criar(config: ConfigService): TypeOrmModuleOptions {
    return {
      type: 'better-sqlite3',
      database: config.get<string>('DATABASE_PATH', 'data/database.sqlite'),
      autoLoadEntities: true,
      synchronize: true,
    };
  }
}
