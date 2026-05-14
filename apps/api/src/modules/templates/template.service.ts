import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Template } from '../../schemas/template.schema';

@Injectable()
export class TemplateService implements OnModuleInit {
  constructor(@InjectModel(Template.name) private templateModel: Model<Template>) {}

  async onModuleInit() {
    const count = await this.templateModel.countDocuments();
    if (count === 0) {
      await this.templateModel.create([
        {
          name: 'Modern Minimal',
          thumbnailUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500',
          config: { theme: 'minimal' },
          type: 'free',
          categories: ['modern', 'minimal'],
        },
        {
          name: 'Traditional Royal',
          thumbnailUrl: 'https://images.unsplash.com/photo-1511317551248-00ad68832160?w=500',
          config: { theme: 'traditional' },
          type: 'premium',
          price: 499,
          categories: ['traditional', 'luxury'],
        }
      ]);
      console.log('Templates seeded successfully');
    }
  }

  async findAll() {
    return this.templateModel.find({ isActive: true }).exec();
  }
}
