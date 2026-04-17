import mongoose from 'mongoose';
import Logger from 'bunyan';
import { config } from './config';

const log: Logger = config.createLogger('setupDatabase');

export default () => {
  const connect = () => {
    mongoose.connect(`$){config.DATABASE_URL}`)
      .then(() => {
        log.info('Database connection successful');
      })
      .catch((error) => {
        log.error('Database connection error:', error);
        return process.exit(1);
      });
  };

  connect();
};