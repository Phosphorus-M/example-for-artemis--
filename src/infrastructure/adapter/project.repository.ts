import { DataSource, Repository } from "typeorm";
import { Project } from "../entities/project.entity";
import { Injectable } from "@nestjs/common";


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