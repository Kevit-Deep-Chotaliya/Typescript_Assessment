
class Repository<T extends object> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getAll(): T[] {
        return this.items;
    }

    findBy<K extends keyof T>(key: K, value: T[K]): T | undefined {
        return this.items.find(item => item[key] === value);
    }

    deleteBy<K extends keyof T>(key: K, value: T[K]): void {
        this.items = this.items.filter(item => item[key] !== value);
    }
}

interface User {
    id: number;
    name: string;
    email: string;
}

const userRepository = new Repository<User>();


userRepository.add({
    id: 1,
    name: "Devansh",
    email: "devansh@gmail.com"
});

userRepository.add({
    id: 2,
    name: "Rahul",
    email: "rahul@gmail.com"
});

userRepository.add({
    id: 3,
    name: "Sahil",
    email: "sahil@gmail.com"
});

console.log(userRepository.getAll());

console.log(userRepository.findBy("id", 1));

console.log(userRepository.findBy("name", "Devansh"));

userRepository.deleteBy("id", 2);

console.log(userRepository.getAll());
