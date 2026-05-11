import { Controller, Post, Body, Get, Param, UseGuards, Request } from '@nestjs/common';
import { BiodataRepository } from '../../repositories/biodata.repository';
import { CreateBiodataDto } from './dto/create-biodata.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('biodata')
export class BiodataController {
  constructor(private readonly biodataRepository: BiodataRepository) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() createBiodataDto: CreateBiodataDto, @Request() req) {
    return this.biodataRepository.create({
      ...createBiodataDto,
      userId: req.user.userId,
    });
  }

  @Get(':slug')
  async findBySlug(@Param('slug') slug: string) {
    return this.biodataRepository.findOne({ slug });
  }
}
