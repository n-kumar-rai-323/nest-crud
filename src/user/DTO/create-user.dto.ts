export class CreateUserDTO{
    name : string;
    email: string;
    address:{
        street: string;
        city: string;
        country: string;
        zipCode: string;
    }
}