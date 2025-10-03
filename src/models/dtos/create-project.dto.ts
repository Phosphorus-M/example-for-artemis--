import { IsNotEmpty, Length } from "class-validator";


export class CreateProjectDTO {

    @IsNotEmpty()
    name: string;
    
    @IsNotEmpty()
    description: string;

}