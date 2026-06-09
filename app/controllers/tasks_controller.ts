import type { HttpContext } from '@adonisjs/core/http'
import { createTaskValidator, updateTaskValidator } from '#validators/task'

export default class TasksController {
  async index({ auth }: HttpContext) {
    const user = auth.getUserOrFail()

    const tasks = await user.related('tasks').query()

    return tasks
  }

  async store({ request, auth }: HttpContext) {
    const user = auth.getUserOrFail()

    const data = await request.validateUsing(createTaskValidator)

    const task = await user.related('tasks').create({
      titulo: data.titulo,
      concluida: data.concluida ?? false,
    })

    return {
      message: 'Tarefa cadastrada com sucesso',
      task,
    }
  }

  async update({ params, request, auth, response }: HttpContext) {
    const user = auth.getUserOrFail()

    const task = await user.related('tasks').query().where('id', Number(params.id)).first()

    if (!task) {
      return response.status(404).json({
        error: 'Tarefa não encontrada',
      })
    }

    const data = await request.validateUsing(updateTaskValidator)

    task.merge({
      titulo: data.titulo,
      concluida: data.concluida,
    })

    await task.save()

    return {
      message: 'Tarefa atualizada com sucesso',
      task,
    }
  }

  async destroy({ params, auth, response }: HttpContext) {
    const user = auth.getUserOrFail()

    const task = await user.related('tasks').query().where('id', Number(params.id)).first()

    if (!task) {
      return response.status(404).json({
        error: 'Tarefa não encontrada',
      })
    }

    await task.delete()

    return response.status(204)
  }
}
