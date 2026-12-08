interface User {
    id: number,
    name: string,
    email: string
}

function safeJsonParse<T>(
    jsonString: string,
    validator: (data: unknown) => data is T): T | null {

    try {
        const data: unknown = JSON.parse(jsonString);

        if (!validator(data)) {
            return null;
        }

        return data;
    } catch {
        return null;
    }
}

function isUser(data: unknown): data is User {
    if (typeof data !== "object" || data === null) {
        return false;
    }

    const user = data as Record<string, unknown>;

    return (
        typeof user.id === "number" &&
        typeof user.name === "string" &&
        typeof user.email === "string"
    )
}

const validJSON = `{
    "id" : 1,
    "name" : "Rajan",
    "email" : "rajan@mail.com"
}`;

const InvalidJSON = `{
    "id" : "1",
    "name" : "Rajan",
    "email" : "rajan@mail.com"
}`;

const User = safeJsonParse<User>(validJSON, isUser);

console.log(User);

const InvalidUser = safeJsonParse<User>(InvalidJSON, isUser);

console.log(InvalidUser);