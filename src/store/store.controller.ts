import { Controller,
         Get,
         Post,
         Body, 
         Patch, 
         Param, 
         Delete, 
         UseInterceptors, 
         UploadedFiles, 
         ParseFilePipe, 
         BadRequestException } from '@nestjs/common';
import { StoreService } from './store.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import {Multer} from 'multer';
import { CustomMaxFileSizeValidator } from './validators/custom-max-file-size.validator';
import { CustomFileTypeValidator } from './validators/custom-file-type.validator';

@Controller('store')
export class StoreController {
  constructor(private readonly storeService: StoreService) {}

  @Post()
  @UseInterceptors(FilesInterceptor('images'))
  create(@Body() createStoreDto: CreateStoreDto,
  @UploadedFiles(
    new ParseFilePipe({
      validators: [
        new CustomMaxFileSizeValidator({maxSize: 1024 * 1024 * 2}),
        new CustomFileTypeValidator({fileType: '.(png|jpeg|jpg)'})
      ],
    })
  ) files: Express.Multer.File[]) {
    console.log('sss', files)
    return this.storeService.create(createStoreDto);
  }

  @Get()
  findAll() {
    return this.storeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.storeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStoreDto: UpdateStoreDto) {
    return this.storeService.update(+id, updateStoreDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.storeService.remove(+id);
  }
}
