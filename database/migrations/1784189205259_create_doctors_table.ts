import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'doctors'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('first_name', 50).notNullable()
      table.string('last_name', 50).notNullable()

      table.string('phone', 10).notNullable().unique()
      table.string('email', 100).notNullable().unique()

      table.integer('consultation_fee').notNullable()

      table.integer('department_id').unsigned().notNullable().references('id').inTable('departments').onDelete('CASCADE')

      table.timestamps(true, true)
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}