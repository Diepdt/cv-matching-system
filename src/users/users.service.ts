import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        {
            id : 1,
            name: "Nguyen Van A",
            role: "candidate"
        },
        {
            id : 2,
            name: "Nguyen Van B",
            role: "recruiter"
        },
        {
            id : 3,
            name: "Nguyen Van C",
            role: "admin"
        }
    ]

    getUsers() {
        return this.users;
    }

    getUserById(id: number) {
        const foundUser = this.users.find(i => i.id === id);
        return foundUser;
    }

    createUser(name: string, role: string) {
        const newUser = {
            id: this.users[this.users.length - 1].id + 1,
            name: name,
            role: role
        };
        this.users.push(newUser);
        return newUser;
    }
    
    updateUser(id: number, name: string, role: string) {
        const foundUser = this.users.find(i => i.id === id);
        if (foundUser) {
            foundUser.name = name;
            foundUser.role = role;
        }
        return foundUser;
    }

    deleteUser(id: number) {
        this.users = this.users.filter(i => i.id !== id);
        return {message: "Delete successfully!"};
    }
}
