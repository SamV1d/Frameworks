import { PartialType } from '@nestjs/mapped-types';
import { CreateLogInDto } from './create-log-in.dto';

export class UpdateLogInDto extends PartialType(CreateLogInDto) {}
