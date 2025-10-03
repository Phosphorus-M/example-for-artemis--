import { Injectable } from "@nestjs/common";
import { Project } from "src/models/entities/project.entity";
import { DataSource, Repository } from "typeorm";

@Injectable()
export class ProjectRepository extends Repository<Project> {

    constructor(private dataSource: DataSource)
    {
        super(Project, dataSource.createEntityManager());
    }

    // A custom method for the repository ✨
    // This method will find projects which contains ✨ in their description
    async findBySpecialDescription(): Promise<Project[]> {
        return this.createQueryBuilder("project")
            .where("project.description LIKE :description", { description: `%✨%` })
            .getMany();
    }
}