import { Injectable } from '@nestjs/common';

export type User = any;

@Injectable()
export class UsersService {

    //hard-coded users for placeholder
    private readonly users = [
        {
            userId: 1,
            username: 'john',
            password: 'changeme',
        },
        {
            userId: 2,
            username: 'jane',
            password: 'guess',
        },
    ];

    async findOne(username: string): Promise<User | undefined>{
        return this.users.find(user => user.username === username);
    }

}

