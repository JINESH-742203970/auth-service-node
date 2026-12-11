 
// import { AppDataSource } from "../data-source.js";
import { User } from '../entities/User.js'
import { Repository } from 'typeorm'
import type { UserData } from '../types/index.js'

export class UserService {
    constructor(private userRepository: Repository<User>) {}
    async create({ firstName, lastName, age, email, password }: UserData) {
        // const userRepository=AppDataSource.getRepository(User);
        await this.userRepository.save({
            firstName,
            lastName,
            age,
            email,
            password,
        })
    }
}
