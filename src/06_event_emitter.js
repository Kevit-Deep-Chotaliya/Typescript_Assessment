export class EventEmitter {
    listeners = {};
    on(event, listener) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(listener);
    }
    off(event, listener) {
        const list = this.listeners[event];
        if (!list)
            return;
        this.listeners[event] = list.filter((fn) => fn !== listener);
    }
    emit(event, payload) {
        const list = this.listeners[event];
        if (!list)
            return;
        for (const listener of list) {
            listener(payload);
        }
    }
}
const emitter = new EventEmitter();
const onLogin = (payload) => {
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
