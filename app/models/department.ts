import { DepartmentSchema } from '#database/schema'
import Doctor from '#models/doctor'

import {hasMany} from '@adonisjs/lucid/orm'
import type {HasMany} from '@adonisjs/lucid/types/relations'

export default class Department extends DepartmentSchema {
    @hasMany(() => Doctor)
    declare doctors: HasMany<typeof Doctor>
}