import { IsNotEmpty, Length } from "class-validator";

export class CreateProjectDto {
    @IsNotEmpty()
    @Length(3, 15)
    name: string

    @IsNotEmpty()
    @Length(10, 50)
    description: string
}
