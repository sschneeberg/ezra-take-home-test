namespace todo_api;

using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/lists/[Action]")]
public class TodoController(DatabaseContext context) : ControllerBase
{
  private readonly DatabaseContext _databaseContext = context;

  [HttpPost]
  public static async Task<TodoList> CreateTodoList(string title)
  {
    if (TodoController.CheckListExists(title))
    {
      throw new Exception("List already exists for title");
    }

    // TODO figure out hwo to use database and test database
    return _databaseContext.TodoLists.AddAsync({ title });

  }

  [HttpGet]
  public static async Task<List<TodoList>> GetAllTodoLists()
  {
    return _databaseContext.TodoLists.FindAllAsync();
  }

  [HttpGet("{listId}/tasks")]
  public static async Task<List<TodoItem>> GetAllTodosForList(int listId)
  {

    return _databaseContext.TodoItems.FindAllAsync({ listId });
  }

  [HttpPost("{listId}/tasks")]
  public static async Task<TodoItem> CreateTodoForList(int listId, string name)
  {
    return _databaseContext.TodoItems.AddAsync({ listId, name });
  }


  [HttpPut("{listId}/tasks/{taskId}")]
  public static async Task<TodoItem> UpdateTodoForList(int listId, int todoId, bool isCompleted)
  {
    return _databseContext.TodoItems.UpdateAsync(taskId, { isCompleted });
  }

  private static async Task<bool> CheckListExists(string title)
  {
    Task<TodoList> result = await _databasContext.FindAsync(title);
    return !!result;
  }
}
