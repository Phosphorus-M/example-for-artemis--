import { Project } from "src/infrastructure/entities/project.entity";
import { ProjectRepository } from "src/infrastructure/adapter/project.repository";
import { Injectable } from "@nestjs/common";

@Injectable()
export class CreateProjectUseCase {
    constructor(private projectRepository: ProjectRepository) {}

    async execute(name: string, description: string): Promise<Project> {
        const project = this.projectRepository.create({ name, description });
        return this.projectRepository.save(project);
    }


}