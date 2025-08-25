import axios from 'axios';
import { useEffect } from 'react';

const GEMINI_API_KEY = 'AIzaSyBXHeNpeP6840AV-DC6QxjqH7KRsMIlOV4'; 

export const sendToGemini = async (
  contextMessages: { role: 'user' | 'model'; parts: { text: string }[] }[]
) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: contextMessages,
        }),
      }
    );

    const data = await response.json();
    console.log('🔍 Gemini API response:', JSON.stringify(data, null, 2));

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return reply || 'No response.';
  } catch (error) {
    console.error('Gemini API error:', error);
    return 'Something went wrong.';
  }
};