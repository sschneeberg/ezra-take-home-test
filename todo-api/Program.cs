using todo_api;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/lists", TodoService.getAllTodoLists);
app.MapPost("/lists", TodoService.createTodoList);

app.MapGet("/lists/{listId}/tasks", TodoService.getAllTodosForList);
app.MapPost("/lists/{listId}/tasks", TodoService.createTodoForList);
app.MapPut("/lists/{listId}/tasks/{taskId}", TodoService.updateTodoForList);

app.Run("http://localhost:8000");
