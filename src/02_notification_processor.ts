
interface BaseNotification {
    id: number;
    recipient: string;
}

interface EmailNotification extends BaseNotification {
    type: "email";
    subject: string;
    body: string;
}

interface SmsNotification extends BaseNotification {
    type: "sms";
    phoneNumber: string;
    message: string;
}

interface PushNotification extends BaseNotification {
    type: "push";
    deviceToken: string;
    title: string;
    body: string;
}

export type AppNotification =
    | EmailNotification
    | SmsNotification
    | PushNotification;

function assertNever(value: never): never {
    throw new Error(`Unhandled notification: ${JSON.stringify(value)}`);
}

export function processNotification(notification: AppNotification): string {
    switch (notification.type) {
        case "email":
            return `[Email #${notification.id}] To ${notification.recipient} | ${notification.subject}: ${notification.body}`;

        case "sms":
            return `[SMS #${notification.id}] To ${notification.phoneNumber} (${notification.recipient}): ${notification.message}`;

        case "push":
            return `[Push #${notification.id}] Device ${notification.deviceToken} (${notification.recipient}) | ${notification.title} - ${notification.body}`;

        default:
            return assertNever(notification);
    }
}

const notifications: AppNotification[] = [
    {
        id: 1,
        type: "email",
        recipient: "alice@example.com",
        subject: "Welcome!",
        body: "Thanks for signing up.",
    },
    {
        id: 2,
        type: "sms",
        recipient: "Bob",
        phoneNumber: "+1-555-0102",
        message: "Your verification code is 482910.",
    },
    {
        id: 3,
        type: "push",
        recipient: "Charlie",
        deviceToken: "dev-abc-123",
        title: "New Comment",
        body: "Someone replied to your post.",
    },
];

for (const notification of notifications) {
    console.log(processNotification(notification));
}
