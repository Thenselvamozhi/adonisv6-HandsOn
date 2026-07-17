import Department from '#models/department'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    await Department.createMany([
      {
        name: 'Cardiology',
        description: 'Heart related treatments',
      },
      {
        name: 'Neurology',
        description: 'Brain and nervous system',
      },
      {
        name: 'Orthopedics',
        description: 'Bones and joints',
      },
      {
        name: 'Pediatrics',
        description: 'Child healthcare',
      },
      {
        name: 'Dermatology',
        description: 'Skin treatments',
      },
    ])
  }
}