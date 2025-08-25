import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ScrollView,
} from 'react-native';
import { sendToGemini } from '../hooks/gemini';
import api from 'lib/axios';
import {nanoid} from "nanoid"

interface Message {
  id: string;
  text: string;
  isUser: boolean;
}

const stripMarkdown = (text: string): string => {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/_(.*?)_/g, '$1');
};

const suggestions = [
  'How do I improve my English speaking?',
  'Give me 5 daily vocabulary words.',
  'Correct this sentence: "She go to market"',
  'What is the difference between "have been" and "has been"?',
  'Tell me a short English story.',
];

export default function GeminiChatBot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

const sendMessage = async (query: string) => {
  const userMessage: Message = {
    id: nanoid(10),
    text: query,
    isUser: true,
  };

  // Use functional update so you always get the latest messages
  setMessages((prevMessages) => {
    const updatedMessages = [...prevMessages, userMessage];

    // Build context from updated messages
    const contextMessages = updatedMessages.map((msg) => ({
      role: msg.isUser ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

    // Async call inside setTimeout to delay execution until after state update
    setTimeout(async () => {
      setIsTyping(true);
      Keyboard.dismiss();

      try {
        const response = await api.post('/get-query-bot', { contextMessages });
        const botReply = response.data;

        const botMessage: Message = {
          id: nanoid(10),
          text: botReply,
          isUser: false,
        };

        setMessages((prev) => [...prev, botMessage]);
      } catch (err) {
        console.error('Bot Error:', err);
        setMessages((prev) => [
          ...prev,
          {
            id: nanoid(10),
            text: 'Sorry, something went wrong. Please try again later.',
            isUser: false,
          },
        ]);
      } finally {
        setIsTyping(false);
      }
    }, 0);

    return updatedMessages;
  });

  setInput('');
};




// setMessages((prev) => [...prev, botMessage]);
// setIsTyping(false);

const handleSend = () => {
  sendMessage(input.trim());
  sendMessage(messages); 
};

useEffect(() => {
  flatListRef.current?.scrollToEnd({ animated: true });
}, [messages]);

const renderItem = ({ item }: { item: Message }) => (
  <View
    style={[
      styles.messageBubble,
      item.isUser ? styles.userBubble : styles.botBubble,
    ]}
  >
    {!item.isUser && <Image source={require("./assets/logo.png")} style={styles.avatar} />}
    <Text style={item.isUser ? styles.userText : styles.botText}>
      {stripMarkdown(item.text)}
    </Text>
  </View>
);

return (
  <SafeAreaView style={styles.safeArea}>
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
      keyboardVerticalOffset={80}
    >
      {/* Header */}
      <View style={styles.header}>
        <Image source={require("./assets/logo.png")} style={styles.headerAvatar} />
        <Text style={styles.headerTitle}>StepUp Bot</Text>
      </View>

      {/* Suggested Prompts */}
      {messages.length === 0 && (
        <View style={styles.suggestionContainer}>
          <Text style={styles.suggestionTitle}>Try asking:</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestionScroll}
          >
            {suggestions.map((suggestion, index) => (
              <TouchableOpacity
                key={index}
                style={styles.suggestionBubble}
                onPress={() => sendMessage(suggestion)}
              >
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Chat */}
      {messages.length === 0 ? (
        <View style={styles.emptyPrompt}>
          <Text style={styles.emptyPromptText}>
            Ask something to StepUp Bot…
          </Text>
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.chatContainer}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />
      )}

      {/* Typing Indicator */}
      {isTyping && (
        <View style={styles.typingIndicator}>
          <ActivityIndicator size="small" color="#007AFF" />
          <Text style={styles.typingText}>StepUp Bot is typing...</Text>
        </View>
      )}

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          placeholder="Type your question..."
          placeholderTextColor="#888"
          onChangeText={setInput}
          multiline
        />
        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
          <Text style={styles.sendButtonText}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  </SafeAreaView>
);
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    marginTop: 30
  },
  header: {
    flexDirection: 'row',
    padding: 14,
    alignItems: 'center',
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
    backgroundColor: '#f9f9f9',
  },
  headerAvatar: {
    width: 30,
    height: 30,
    marginRight: 10,
    borderRadius: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  suggestionContainer: {
    padding: 10,
    backgroundColor: '#f1f1f1',
  },
  suggestionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  suggestionScroll: {
    flexDirection: 'row',
    gap: 10,
  },
  suggestionBubble: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  suggestionText: {
    color: '#fff',
    fontSize: 14,
  },
  chatContainer: {
    padding: 12,
    paddingBottom: 120,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 18,
    marginVertical: 6,
    maxWidth: '80%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF',
    borderTopRightRadius: 0,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#F0F0F0',
    borderTopLeftRadius: 0,
  },
  userText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 20,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  botText: {
    color: '#000',
    fontSize: 16,
    lineHeight: 20,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    marginTop: 4,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  typingText: {
    marginLeft: 6,
    fontStyle: 'italic',
    color: '#666',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#f9f9f9',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 24,
    fontSize: 16,
    borderColor: '#ccc',
    borderWidth: 1,
    marginRight: 8,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    margin: 5,
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  emptyPrompt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyPromptText: {
    fontSize: 18,
    fontStyle: 'italic',
    color: '#999',
    textAlign: 'center',
  },
});
