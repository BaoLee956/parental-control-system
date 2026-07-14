import { PartialType } from '@nestjs/mapped-types';
import { CreateWebBlockDto } from './create-web-block.dto';

export class UpdateWebBlockDto extends PartialType(CreateWebBlockDto) {}
