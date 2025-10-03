import { Injectable } from '@nestjs/common';
import { Project } from './entities/project.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProjectsService {

    constructor(@InjectRepository(Project) private projectRepository: Repository<Project>) {}
   
    async findAll(): Promise<Project[]> {
        return this.projectRepository.find();
    }

    async findOne(id: number): Promise<Project | null> {
        return this.projectRepository.findOneBy({ id });
    }

    async create(project: Partial<Project>): Promise<Project> {
        const newProject = this.projectRepository.create(project);
        return this.projectRepository.save(newProject);
    }

    async update(id: number, project: Partial<Project>): Promise<Project | null> {
        await this.projectRepository.update(id, project);
        return this.findOne(id);
    }

    async remove(id: number): Promise<void> {
        await this.projectRepository.softDelete(id);
    }

}
