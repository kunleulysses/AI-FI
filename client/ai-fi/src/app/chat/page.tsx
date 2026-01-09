// Redirect /chat to /ai-fi-chat
import { redirect } from 'next/navigation';

export default function ChatPage() {
    redirect('/ai-fi-chat');
}
