//creative program to validate mobile numbers and throw an exception if the number is not exactly 10 digits 
class InvalidMobileNumberError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidMobileNumberError";
    }
}

function validateMobileNumber(mobileNumber) {
    const mobileNumberPattern = /^\d{10}$/;
    if (!mobileNumberPattern.test(mobileNumber)) {
        throw new InvalidMobileNumberError("Mobile number must be exactly 10 digits");
    }
    return true;
}

// Example usage:
try {
    let userMobileNumber = "123456789"; // Invalid mobile number
    validateMobileNumber(userMobileNumber);
} catch (error) {
    if (error instanceof InvalidMobileNumberError) {
        console.error(error.message);
    } else {
        throw error;
    }
}