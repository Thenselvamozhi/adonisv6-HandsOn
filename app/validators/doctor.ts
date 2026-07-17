import vine from '@vinejs/vine'

export const createDoctorValidator = vine.compile(
    vine.object({
        firstName: vine.string().trim().minLength(3).maxLength(50),
        lastName: vine.string().trim().minLength(3).maxLength(50),
        email: vine.string().trim().email().unique({
            table: 'doctors', column: 'email'
        }).optional(),
        phone: vine.string().trim().regex(/^[6-9]\d{9}$/).optional(),
        consultationFee: vine.number().positive(),
        departmentId: vine.number().positive().exists({
            table: 'departments', column: 'id',
        }),
    })
)