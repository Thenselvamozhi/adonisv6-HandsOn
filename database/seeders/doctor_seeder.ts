import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { DoctorFactory } from '#database/factories/doctor_factory'

export default class extends BaseSeeder {
  async run() {
    await DoctorFactory.createMany(20)
    }
}