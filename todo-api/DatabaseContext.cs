namespace todo_api;

using Microsoft.EntityFrameworkCore;

public class DatabaseContext(DbContextOptions<DatabaseContext> options) : DbContext(options)
{
    public DbSet<TodoList> TodoLists { get; set; }
    public DbSet<TodoItem> TodoItems { get; set; }

    // TODO figure out how to seed the database, might have to add command to start up?
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TodoItem>(entity =>
        {
            entity.Property<int>("ListId");
            entity.HasOne<TodoList>()
                  .WithMany()
                  .HasForeignKey("ListId")
                  .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
