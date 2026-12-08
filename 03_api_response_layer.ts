export interface SuccessResponse<T> {
    success: true;
    statusCode: number;
    data: T;
    message?: string;
}

export interface FailureResponse<E = string> {
    success: false;
    statusCode: number;
    error: E;
}

export type ApiResponse<T, E = string> =
    | SuccessResponse<T>
    | FailureResponse<E>;

export function createSuccess<T>(
    data: T,
    statusCode = 200,
    message?: string
): SuccessResponse<T> {
    if (message !== undefined) {
        return {
            success: true,
            statusCode,
            data,
            message,
        };
    }

    return {
        success: true,
        statusCode,
        data,
    };
}

export function createFailure<E = string>(
    error: E,
    statusCode = 400
): FailureResponse<E> {
    return {
        success: false,
        statusCode,
        error,
    };
}

export function isSuccess<T, E>(
    response: ApiResponse<T, E>
): response is SuccessResponse<T> {
    return response.success;
}

export function handleResponse<T, E>(response: ApiResponse<T, E>): string {
    if (response.success) {
        const msg = response.message ? ` (${response.message})` : "";
        return `[${response.statusCode}] Success${msg}: ${JSON.stringify(response.data)}`;
    }

    return `[${response.statusCode}] Failure: ${JSON.stringify(response.error)}`;
}


interface User {
    id: number;
    name: string;
    email: string;
}

const users: User[] = [
    { id: 1, name: "Axay", email: "axay@example.com" },
    { id: 2, name: "Raj", email: "raj@example.com" },
];

function getUserById(id: number): ApiResponse<User> {
    if (id <= 0) {
        return createFailure("User ID must be a positive number.", 400);
    }

    const user = users.find((u) => u.id === id);
    if (!user) {
        return createFailure(`User with ID ${id} was not found.`, 404);
    }

    return createSuccess(user, 200, "User fetched");
}

function createUser(name: string, email: string): ApiResponse<User> {
    if (!name.trim() || !email.includes("@")) {
        return createFailure("Valid name and email are required.", 422);
    }

    const newUser: User = {
        id: users.length + 1,
        name: name.trim(),
        email: email.trim(),
    };
    users.push(newUser);

    return createSuccess(newUser, 201, "User created");
}

const responses: ApiResponse<User>[] = [
    getUserById(1),
    getUserById(-5),
    getUserById(99),
    createUser("Kabir", "kabir@example.com"),
    createUser("", "invalid-email"),
];

for (const res of responses) {
    console.log(handleResponse(res));
}
