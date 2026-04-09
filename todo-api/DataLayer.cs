namespace todo_api;

using System.Collections.Generic;

public record TodoItem(int Id, string Title, bool Completed);

public interface ITodoRepository
{
  IEnumerable<TodoItem> GetAll();
  void Add(TodoItem item);
}

public class TodoRepository : ITodoRepository
{
  private readonly List<TodoItem> _items = new();

  public IEnumerable<TodoItem> GetAll() => _items;

  public void Add(TodoItem item) => _items.Add(item);
}
