import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(
        private usersService: UsersService
    ){}

    @Get()
    getUsersByRole(){
        return this.usersService.getUsers();
    }

    @Post()
    createUser(@Body() newUser: any){
        return this.usersService.createUser(newUser.name, newUser.role);
    }

    @Put(':id')
    updateUser(@Param('id') id: string, @Body() newUser: any){
        return this.usersService.updateUser(Number(id), newUser.name, newUser.role);
    }

    @Delete(':id')
    deleteUser(@Param('id') id: string){
        return this.usersService.deleteUser(Number(id));
    }
}
