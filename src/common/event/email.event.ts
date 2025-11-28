import EventEmitter from 'node:events';
import { sendMail } from '../helpers';

export const emailEvent = new EventEmitter();

emailEvent.on('confirmEmail', (data) => {
  data.subject = 'confirmEmail';
  data.html = `<h1>Your OTP is ${data.otp}</h1>`;
  sendMail(data);
});
