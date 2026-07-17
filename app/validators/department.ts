import vine from '@vinejs/vine'

export const createDepartmentvalidator = vine.compile(
    vine.object({
        name: vine.string().trim().minLength(3).maxLength(50),
        description: vine.string().trim().minLength(5).maxLength(250),
    })
)