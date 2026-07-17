import vine from '@vinejs/vine'

export const updateDoctorValidator = vine.compile(
  vine.object({
    firstName: vine.string().trim().minLength(3).maxLength(50).optional(),

    lastName: vine.string().trim().minLength(3).maxLength(50).optional(),

    email: vine.string().trim().email().optional(),

    phone: vine.string().trim().regex(/^[6-9]\d{9}$/).optional(),

    consultationFee: vine.number().positive().optional(),

    departmentId: vine.number().positive().exists({
        table: 'departments',
        column: 'id',
      }).optional(),
  })
)