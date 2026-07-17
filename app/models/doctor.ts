import { DoctorSchema } from '#database/schema'

import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Department from './department.ts'

export default class Doctor extends DoctorSchema {
    @belongsTo(() => Department)
    declare department: BelongsTo<typeof Department>
}