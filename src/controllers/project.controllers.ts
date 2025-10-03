import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CreateProjectDTO } from "src/models/dtos/create-project.dto";
import { ProjectService } from "src/services/project.service";


@Controller('projects')
export class ProjectController {
    constructor(private readonly projectService: ProjectService) {}

    @Get()
    async getProjects() {
        return this.projectService.getAllProjects();
    }

    @Get('special')
    async getSpecialProjects() {
        return this.projectService.findProjectsBySpecialDescription();
    }

    @Get(':id')
    async getProjectById(@Param('id', ParseIntPipe) id: number) {
        return this.projectService.getProjectById(id);
    }

    @Post()
    async createProject(@Body() body: CreateProjectDTO) {
        return this.projectService.createProject(body.name, body.description);
    }

    @Put(':id')
    async updateProject(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: Partial<CreateProjectDTO>
    ) {
        return this.projectService.updateProject(id, body.name, body.description);
    }

    @Delete(':id')
    async deleteProject(@Param('id', ParseIntPipe) id: number) {
        return this.projectService.deleteProject(id);
    }

}