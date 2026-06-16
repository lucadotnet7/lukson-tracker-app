namespace LuksonTracker.Model.Entities;

public class Budget
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Name { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public ECurrency Currency { get; set; } = ECurrency.ARS;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public ICollection<Expense> Expenses { get; set; } = [];
}
