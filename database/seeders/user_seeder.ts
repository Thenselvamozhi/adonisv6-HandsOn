import User from '#models/user'
import hash from '@adonisjs/core/services/hash'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    await User.createMany([
      {
        fullName: 'Admin',
        email: 'admin@test.com',
        password: await hash.make('admin123'),
      },
      {
        fullName: 'Doctor',
        email: 'doctor@test.com',
        password: await hash.make('doctor123'),
      },
    ])
  }
}