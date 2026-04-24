import {
  Controller, Get, Post, Patch, Delete,
  Param, Body, UseGuards, ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { StaffCursosService } from './staff-cursos.service';
import { CreateStaffCursoDto } from './dto/create-staff-curso.dto';
import { UpdateStaffCursoDto } from './dto/update-staff-curso.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Staff / Cursos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('staff/:staffId/cursos')
export class StaffCursosController {
  constructor(private readonly service: StaffCursosService) {}

  @Get()
  findAll(@Param('staffId', ParseIntPipe) staffId: number) {
    return this.service.findByStaff(staffId);
  }

  @Post()
  create(
    @Param('staffId', ParseIntPipe) staffId: number,
    @Body() dto: CreateStaffCursoDto,
    @CurrentUser() user: any,
  ) {
    return this.service.create(staffId, dto, user.id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStaffCursoDto,
    @CurrentUser() user: any,
  ) {
    return this.service.update(id, dto, user.id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: any) {
    return this.service.remove(id, user.id);
  }
}
