import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Message {
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss']
})
export class ChatbotComponent {
  userInput = '';
  isTyping = false;

  messages: Message[] = [
    {
      text: "Hello! I'm DHRB Assistant. Ask me about your records, health tips, or system guidance.",
      sender: 'bot',
      time: this.getTime()
    }
  ];

  quickReplies = ['Summary', 'Fever', 'Upload help', 'Appointments', 'Access help'];

  private responses: { [key: string]: string } = {
    summary:      'Your health summary: You have 3 uploaded records. Last activity was 2 days ago.',
    fever:        'For fever, stay hydrated, rest well, and take paracetamol if above 38°C. Consult a doctor if it persists more than 3 days.',
    upload:       'To upload records, go to "My Records" from the sidebar and click the Upload button. Supported formats: PDF, JPG, PNG.',
    'upload help':'To upload records, go to "My Records" from the sidebar and click the Upload button. Supported formats: PDF, JPG, PNG.',
    appointment:  'You can book appointments by going to the Appointments section. Choose your doctor, date, and available time slot.',
    appointments: 'You can book appointments by going to the Appointments section. Choose your doctor, date, and available time slot.',
    access:       'Access requests allow doctors to view your records. You can approve or reject them from the "Access Requests" section.',
    'access help':'Access requests allow doctors to view your records. You can approve or reject them from the "Access Requests" section.',
    doctor:       'We have multiple specialist doctors available. Visit the Doctors section to browse by specialization.',
    medicine:     'You can view and order medicines from the Medicines section in the portal.',
    patient:      'Patient records are managed securely. Only authorized users can access them.',
    hello:        'Hello! How can I help you today? 😊',
    hi:           'Hi there! I am your DHRB health assistant. What do you need help with?',
    help:         'I can help you with: Summary, Fever tips, Uploading records, Booking Appointments, and Access requests. Just type or click a quick reply!',
    default:      "I'm not sure about that yet. Try asking about: Summary, Fever, Appointments, Medicines, or Doctors."
  };

  sendMessage(text?: string): void {
    const msg = (text || this.userInput).trim();
    if (!msg) return;

    this.messages.push({ text: msg, sender: 'user', time: this.getTime() });
    this.userInput = '';
    this.isTyping = true;

    setTimeout(() => {
      this.messages.push({
        text: this.getResponse(msg),
        sender: 'bot',
        time: this.getTime()
      });
      this.isTyping = false;
    }, 0);
  }

  private getResponse(input: string): string {
    const lower = input.toLowerCase();
    for (const key of Object.keys(this.responses)) {
      if (lower.includes(key)) return this.responses[key];
    }
    return this.responses['default'];
  }

  private getTime(): string {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  onEnter(event: KeyboardEvent): void {
    if (event.key === 'Enter') this.sendMessage();
  }
}