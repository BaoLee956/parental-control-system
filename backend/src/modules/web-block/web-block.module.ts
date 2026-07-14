import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WebBlockService } from './web-block.service';
import { WebBlockController } from './web-block.controller';
import { WebBlock, WebBlockSchema } from './entities/web-block.schema';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: WebBlock.name, schema: WebBlockSchema }]),
    forwardRef(() => UsersModule),
  ],
  controllers: [WebBlockController],
  providers: [WebBlockService],
})
export class WebBlockModule {}