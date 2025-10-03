import { Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto/create-project.dto';

@Controller('projects')
export class ProjectsController {
    @Inject()
    projectService: ProjectsService;

    @Get()
    findAll() {
        return this.projectService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.projectService.findOne(id);
    }

    @Post()
    create(@Body() project: CreateProjectDto){
        return this.projectService.create(project);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.projectService.remove(id);
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() project: CreateProjectDto) {
        return this.projectService.update(id, project);
    }


}
