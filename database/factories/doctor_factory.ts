import factory from '@adonisjs/lucid/factories'
import Doctor from '#models/doctor'
import Department from '#models/department'

let departmentIds: number[] = []

export const DoctorFactory = factory
  .define(Doctor, async ({ faker }) => {
    if (departmentIds.length === 0) {
      const departments = await Department.query().select('id')
      departmentIds = departments.map((department) => department.id)
    }

    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      phone: `9${faker.string.numeric(9)}`,
      consultationFee: faker.number.int({min: 300, max: 1000,}),
      departmentId: faker.helpers.arrayElement(departmentIds),
    }
  })
  .build()