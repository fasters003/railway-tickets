import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TrainsService } from './trains.service';

@Controller('trains')
export class TrainsController {
  constructor(private readonly trainsService: TrainsService) {}

  @Get()
  findAll() {
    return this.trainsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.trainsService.findOne(id);
  }

  @Post()
  create(@Body() createTrainDto: any) {
    return this.trainsService.create(createTrainDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateTrainDto: any) {
    return this.trainsService.update(id, updateTrainDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.trainsService.remove(id);
  }
}
