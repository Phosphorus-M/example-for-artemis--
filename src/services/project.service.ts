import { Injectable } from "@nestjs/common";
import { ProjectRepository } from "src/repositories/project.repository";


@Injectable()
export class ProjectService {

    constructor(private readonly projectRepository: ProjectRepository) {}

    async getAllProjects() {
        return this.projectRepository.find();
    }

    async getProjectById(id: number) {
        return this.projectRepository.findOneBy({ id });
    }

    async createProject(name: string, description: string) {
        const newProject = this.projectRepository.create({ name, description });
        return this.projectRepository.save(newProject);
    }

    async updateProject(id: number, name?: string, description?: string) {
        const project = await this.projectRepository.findOneBy({ id });
        if (!project) {
            throw new Error('Project not found');
        }
        if (name !== undefined) project.name = name;
        if (description !== undefined) project.description = description;
        return this.projectRepository.save(project);
    }

    async deleteProject(id: number) {
        const project = await this.projectRepository.findOneBy({ id });
        if (!project) {
            throw new Error('Project not found');
        }
        return this.projectRepository.softDelete(id);
    }

    async findProjectsBySpecialDescription() {
        return this.projectRepository.findBySpecialDescription();
    }


}