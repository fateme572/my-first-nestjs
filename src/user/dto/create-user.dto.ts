import { IsString, IsEmail, IsNotEmpty, MinLength, IsOptional, IsPhoneNumber } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty({message: 'نام فروشنده الزامی است.'})
    @MinLength(3, {message: 'نام فروشنده باید حداقل سه کارکتر باشد.'})
    name!: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(3, {message: 'فامیل فروشنده باید حداقل سه کارکتر باشد.'})
    family!: string;

    @IsNotEmpty()
    @IsPhoneNumber()
    mobile!: string;

    @IsNotEmpty()
    password!: string;
}
