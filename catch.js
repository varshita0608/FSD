//write a javascript program that creates a custom error class named insufficient balance error and uses exception handling to prevent withdrawal of an amount greater than the available account balance
class InsufficientBalanceError extends Error {
    constructor(message) {
        super(message);
        this.name = "InsufficientBalanceError";
    }
}

function withdraw(account, amount) {
    if (amount > account.balance) {
        throw new InsufficientBalanceError("Withdrawal amount exceeds available balance");
    }
    account.balance -= amount;
}

// Example usage:
let account = { balance: 1000 };
try {
    withdraw(account, 1500);
} catch (error) {
    if (error instanceof InsufficientBalanceError) {
        console.error(error.message);
    } else {
        throw error;
    }
}