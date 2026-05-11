import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Razorpay from 'razorpay';

@Injectable()
export class RazorpayService {
  private razorpay: any;

  constructor(private configService: ConfigService) {
    this.razorpay = new Razorpay({
      key_id: this.configService.get('RAZORPAY_KEY_ID') || '',
      key_secret: this.configService.get('RAZORPAY_KEY_SECRET') || '',
    });
  }

  async createOrder(amount: number, currency: string = 'INR') {
    return this.razorpay.orders.create({
      amount: amount * 100, // in paise
      currency,
      receipt: `receipt_${Date.now()}`,
    });
  }
}
