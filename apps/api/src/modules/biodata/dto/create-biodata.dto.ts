import { IsString, IsNotEmpty, IsObject, IsOptional } from 'class-validator';

export class CreateBiodataDto {
  @IsString()
  @IsNotEmpty()
  templateId: string;

  @IsObject()
  @IsNotEmpty()
  personalDetails: any;

  @IsObject()
  @IsOptional()
  familyDetails?: any;

  @IsObject()
  @IsOptional()
  educationAndCareer?: any;
}
