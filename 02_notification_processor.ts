type =Notification<T> = (payload: T) => string;

interface notification {
    id: number,
    text: string
    user: string
}

