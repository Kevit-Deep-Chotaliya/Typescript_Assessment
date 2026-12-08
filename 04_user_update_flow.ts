export interface User {
    readonly id: number;
    readonly uuid: string;
    name: string;
    email: string;
    role: "admin" | "member" | "guest";
    isActive: boolean;
}

export type ImmutableUserKeys = "id" | "uuid";

export type MutableUserFields = Omit<User, ImmutableUserKeys>;

export type UserUpdatePayload = Partial<MutableUserFields> & {
    [K in ImmutableUserKeys]?: never;
};

export type UserSummary = Pick<User, "id" | "name" | "email" | "role">;

const users: User[] = [
    {
        id: 1,
        uuid: "user-001",
        name: "Abhay",
        email: "abhay@example.com",
        role: "admin",
        isActive: true,
    },
    {
        id: 2,
        uuid: "user-002",
        name: "Danish",
        email: "danish@example.com",
        role: "member",
        isActive: true,
    },
];

export function getUserById(id: number): Readonly<User> | undefined {
    return users.find((user) => user.id === id);
}

export function getUserSummary(user: Readonly<User>): UserSummary {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };
}

export function updateUser(
    id: number,
    updates: UserUpdatePayload
): Readonly<User> {
    const index = users.findIndex((user) => user.id === id);
    const current = index === -1 ? undefined : users[index];
    if (!current) {
        throw new Error(`User with ID ${id} was not found.`);
    }

    if (updates.name !== undefined && !updates.name.trim()) {
        throw new Error("Name cannot be empty.");
    }

    if (updates.email !== undefined && !updates.email.includes("@")) {
        throw new Error("Email must be valid.");
    }

    const updatedUser: User = {
        ...current,
        ...(updates.name !== undefined ? { name: updates.name.trim() } : {}),
        ...(updates.email !== undefined ? { email: updates.email.trim() } : {}),
        ...(updates.role !== undefined ? { role: updates.role } : {}),
        ...(updates.isActive !== undefined ? { isActive: updates.isActive } : {}),
        id: current.id,
        uuid: current.uuid,
    };

    users[index] = updatedUser;
    return updatedUser;
}


const updatedAbhay = updateUser(1, {
    name: "Abhay Shah",
    role: "member",
});
console.log("Updated user:", getUserSummary(updatedAbhay));

const deactivatedDanish = updateUser(2, {
    isActive: false,
});
console.log("Deactivated user:", deactivatedDanish);

try {
    updateUser(99, { name: "Ghost" });
} catch (error) {
    console.log("Expected error:", (error as Error).message);
}

// Compile-time protection (uncommenting either line produces a TypeScript error):
// updateUser(1, { id: 999, name: "Hacked" });
// const sneaky = { uuid: "usr-999-xxxx", email: "new@example.com" };
// updateUser(2, sneaky);
