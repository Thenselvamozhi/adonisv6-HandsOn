import vine from '@vinejs/vine'

export const updateDepartmentValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(3).maxLength(50).optional(),

    description: vine.string().trim().minLength(5).maxLength(255).optional(),
  })
)