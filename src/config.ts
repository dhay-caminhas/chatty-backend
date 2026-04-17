import dotenv from 'dotenv';
import bunyan from 'bunyan';  
import { application } from 'express';

dotenv.config();

class Config {
  public DATABASE_URL: string | undefined;
  public JWT_SECRET: string | undefined;
  public NODE_ENV: string | undefined;
  public SECRET_KEY: string | undefined;
  public SECRET_KEY_ONE: string | undefined;
  public SECRET_KEY_TWO: string | undefined;
  public CLIENT_URL: string | undefined;
  public REDIS_HOST: string | undefined;
  public REDIS_PORT: string | undefined;

  private readonly DEFAULT_DATABASE_URL: string =
    'mongodb://localhost:27017/chattyapp-backend';

  private readonly DEFAULT_JWT_SECRET: string = '1234';

  constructor() {
    this.DATABASE_URL = process.env.DATABASE_URL || this.DEFAULT_DATABASE_URL;
    this.JWT_SECRET = process.env.JWT_SECRET || this.DEFAULT_JWT_SECRET;
    this.NODE_ENV = process.env.NODE_ENV || 'development';
    this.SECRET_KEY = process.env.SECRET_KEY || '';
    this.SECRET_KEY_ONE = process.env.SECRET_KEY_ONE || '';
    this.SECRET_KEY_TWO = process.env.SECRET_KEY_TWO || '';
    this.CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';

    this.validateConfig();
  }

  public createLogger(name: string): bunyan {
    return bunyan.createLogger({ name, level: 'debug' });
  }

  private validateConfig(): void {
    for (const [key, value] of Object.entries(this)) {
      if (value === undefined) {
        throw new Error(`Configuration for ${key} is underfined.`);
      }
    }
  }
}

export const config: Config = new Config();