import { Body, Controller, Get, Param, ParseIntPipe } from "@nestjs/common";
import { CreateProjectDTO } from "src/application/dto/create-project.dto";
import { CreateProjectUseCase } from "src/application/usecases/create-project.usecase";
import { GetProjectUseCase } from "src/application/usecases/get-project.usecase";


@Controller("projects")
export class ProjectsController {
    constructor(
        private createProjectUseCase: CreateProjectUseCase,
        private getProjectUseCase: GetProjectUseCase
    ) {}

    @Get("/:id")
    async getProject(@Param("id", ParseIntPipe) id: number) {
        return this.getProjectUseCase.execute(id);
    }

    @Get("/create")
    async createProject(
        @Body() createProjectBody: CreateProjectDTO
    ) {
        return this.createProjectUseCase.execute(createProjectBody.name, createProjectBody.description);
    }
}