import { Module } from '@nestjs/common';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { ProjectRepository } from './infrastructure/adapter/project.repository';
import { GetProjectUseCase } from './application/usecases/get-project.usecase';
import { CreateProjectUseCase } from './application/usecases/create-project.usecase';
import { ProjectsController } from './infrastructure/controllers/projects.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [InfrastructureModule, TypeOrmModule.forFeature([ProjectRepository])],
  controllers: [ProjectsController],
  providers: [ProjectRepository, GetProjectUseCase, CreateProjectUseCase],
})
export class AppModule {}
