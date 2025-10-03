import { Project } from "src/infrastructure/entities/project.entity";
import { ProjectRepository } from "src/infrastructure/adapter/project.repository";
import { Injectable } from "@nestjs/common";

@Injectable()
export class GetProjectUseCase {
    constructor(private projectRepository: ProjectRepository) {}

    async execute(projectId: number): Promise<Project | null> {
        return this.projectRepository.findOneBy({ id: projectId });
    }
}