import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ContentService } from './content.service.js';

@Controller('content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get()
  getAll() {
    return this.contentService.getAll();
  }

  @Get(':section')
  getSection(@Param('section') section: string) {
    return this.contentService.getSection(section);
  }

  @Put(':section')
  updateSection(
    @Param('section') section: string,
    @Body() payload: Record<string, unknown>,
  ) {
    return this.contentService.updateSection(section, payload);
  }

  @Post(':section/items')
  addItem(
    @Param('section') section: string,
    @Body() payload: Record<string, unknown>,
  ) {
    return this.contentService.addItem(section, payload);
  }

  @Put(':section/items/:id')
  updateItem(
    @Param('section') section: string,
    @Param('id') id: string,
    @Body() payload: Record<string, unknown>,
  ) {
    return this.contentService.updateItem(section, id, payload);
  }

  @Delete(':section/items/:id')
  removeItem(@Param('section') section: string, @Param('id') id: string) {
    return this.contentService.removeItem(section, id);
  }
}
