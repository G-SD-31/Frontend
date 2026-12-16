interface Deliverable {
  deliver(): void;
}

abstract class Message implements Deliverable {
  protected readonly recipient: string;

  constructor(recipient: string) {
    this.recipient = recipient;
  }

  log(): void {
    console.log('To:', this.recipient);
  }

  abstract send(): void;

  deliver(): void {
    this.log();
    this.send();
  }
}

class EmailMessage extends Message {
  subject?: string;

  constructor(recipient: string, subject?: string) {
    super(recipient);
    this.subject = subject;
  }

  override send(): void {
    console.log('Email To:', this.recipient, this.subject ?? 'No subject');
  }
}

class SmsMessage extends Message {
  override send(): void {
    console.log('SMS To:', this.recipient);
  }
}

function runAction(item: Deliverable): void {
  item.deliver();
}

const firstMessage = new EmailMessage('ada@example.com', 'Angemeldet');
const secondMessage = new SmsMessage('12345');

runAction(firstMessage);
runAction(secondMessage);

const preview = {
  deliver(): void {
    console.log('Preview: Your spot is confirmed!');
  },
};

runAction(preview);

// firstMessage.log();
// secondMessage.log();

// console.log(firstMessage instanceof Message);
