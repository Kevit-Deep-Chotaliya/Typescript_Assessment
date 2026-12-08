type Listener<T> = (payload: T) => void;

export class EventEmitter<TEvents extends object> {
    private listeners: { [K in keyof TEvents]?: Listener<TEvents[K]>[] } = {};

    on<K extends keyof TEvents>(event: K, listener: Listener<TEvents[K]>): void {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(listener);
    }

    off<K extends keyof TEvents>(event: K, listener: Listener<TEvents[K]>): void {
        const list = this.listeners[event];
        if (!list) return;

        this.listeners[event] = list.filter((fn) => fn !== listener);
    }

    emit<K extends keyof TEvents>(event: K, payload: TEvents[K]): void {
        const list = this.listeners[event];
        if (!list) return;

        for (const listener of list) {
            listener(payload);
        }
    }
}


    interface AppEvents {
        "user:login": { userId: string; role: "admin" | "Employee" };
        "order:total": number;
        "notice": string;
    }

    const emitter = new EventEmitter<AppEvents>();

    const onLogin = (payload: AppEvents["user:login"]) => {
        console.log(`Logged in: ${payload.userId} (${payload.role})`);
    };

    emitter.on("user:login", onLogin);
    emitter.on("order:total", (amount) => {
        console.log(`Order total: $${amount.toFixed(2)}`);
    });
    emitter.on("notice", (message) => {
        console.log(`Notice: ${message}`);
    });

    emitter.emit("user:login", { userId: "42", role: "admin" });
    emitter.emit("order:total", 180);
    emitter.emit("notice", "Maintenance at midnight");

    emitter.off("user:login", onLogin);
    emitter.emit("user:login", { userId: "99", role: "Employee" });


