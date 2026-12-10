//design a student Marks validation system using custom exceptions
class InvalidMarksError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidMarksError";
    }
}

function validateMarks(marks) {
    if (marks < 0 || marks > 100) {
        throw new InvalidMarksError("Marks must be between 0 and 100");
    }
    return true;
}

// Example usage:
try {
    let studentMarks = 105; // Invalid marks
    validateMarks(studentMarks);
} catch (error) {
    if (error instanceof InvalidMarksError) {
        console.error(error.message);
    } else {
        throw error;
    }
}   