import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'tasks'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()

      table.string('titulo').notNullable()
      table.boolean('concluida').notNullable().defaultTo(false)

      table
        .integer('user_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('users')
        .onUpdate('CASCADE')
        .onDelete('CASCADE')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}

//“Essa migration criou a tabela tasks. O titulo é obrigatório e o campo concluido é booleano e começa como false. O user_id é a chave estrangeira que liga a tarefa ao usuário.”
