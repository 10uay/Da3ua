import { validatePassword } from "./validatePassword";

type PasswordsProps = {
  password: string;
  conPassword: string;
};

export const validatePasswords = async ({
  password,
  conPassword,
}: PasswordsProps): Promise<{ success: boolean }> => {
  try {
    // Validate password strength first
    const isPasswordValid = validatePassword(password);
    if (!isPasswordValid) {
      return Promise.reject(new Error("Invalid password format"));
    }

    // Check if passwords match
    if (password !== conPassword) {
      return Promise.reject(new Error("The passwords you entered dose not match"));
    }

    return { success: true };
  } catch (err: any) {
    // Re-throw with a more descriptive error if needed
    throw new Error(err.message || "Password validation failed");
  }
};