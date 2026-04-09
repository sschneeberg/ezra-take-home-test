namespace todo_api;

using System.Collections.Generic;

public interface ITodoService
{
  IEnumerable<TodoItem> GetAll();
  void Create(TodoItem item);
}

public class TodoService : ITodoService
{

  public static async TodoList createTodoList(TodoList todoList)
  {
    // await database.AddAsync(todo);
    // await database.SaveChangesAsync();

    // return TypedResults.Created($"{todo.Id}", todo);
  }
  public static async List<TodoList> getAllTodoLists()
  {

  }
  public static async List<TodoItem> getAllTodosForList(int listId)
  {

  }

  public static async TodoItem createTodoForList(int listId)
  {

  }

  public static async TodoItem updateTodoForList(int listId, int todoId)
  {

  }


}
