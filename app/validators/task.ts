import vine from '@vinejs/vine'

export const createTaskValidator = vine.create({
  titulo: vine.string(),
  concluida: vine.boolean().optional(),
})

export const updateTaskValidator = vine.create({
  titulo: vine.string().optional(),
  concluida: vine.boolean().optional(),
})
