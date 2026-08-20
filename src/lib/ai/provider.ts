export interface AIToolDefinition {
  name: string;
  description: string;
  parameters: Record<string, any>;
}

export interface AIChatMessage {
  role: 'user' | 'assistant' | 'system' | 'tool';
  content: string;
  name?: string;
}

export interface AIChatOptions {
  messages: AIChatMessage[];
  userId?: string;
  userRole?: string;
}

export interface AIChatResponse {
  message: string;
  toolCalls?: Array<{
    toolName: string;
    arguments: Record<string, any>;
  }>;
  provider: string;
  model: string;
}

/**
 * Registry of tool definitions available to the YEVIA AI Assistant
 */
export const YEVIA_AI_TOOLS: AIToolDefinition[] = [
  {
    name: 'searchServices',
    description: 'Search available YEVIA services across Travel, Home, Food, and Lifestyle',
    parameters: { type: 'object', properties: { query: { type: 'string' }, category: { type: 'string' } } },
  },
  {
    name: 'comparePrices',
    description: 'Compare standard vs premium pricing for services',
    parameters: { type: 'object', properties: { categorySlug: { type: 'string' } } },
  },
  {
    name: 'checkAvailability',
    description: 'Check real-time provider availability in specified area',
    parameters: { type: 'object', properties: { serviceId: { type: 'string' }, location: { type: 'string' } } },
  },
  {
    name: 'createBooking',
    description: 'Initiate a service booking on behalf of the customer',
    parameters: { type: 'object', properties: { serviceId: { type: 'string' }, scheduledTime: { type: 'string' } } },
  },
  {
    name: 'scheduleBooking',
    description: 'Schedule a recurring or future service booking',
    parameters: { type: 'object', properties: { serviceId: { type: 'string' }, cronOrDate: { type: 'string' } } },
  },
  {
    name: 'cancelBooking',
    description: 'Cancel an existing active booking',
    parameters: { type: 'object', properties: { bookingId: { type: 'string' }, reason: { type: 'string' } } },
  },
  {
    name: 'checkWallet',
    description: 'Check user wallet cash balance and recent transactions',
    parameters: { type: 'object', properties: { userId: { type: 'string' } } },
  },
  {
    name: 'checkCoins',
    description: 'Check YEVIA rewards coin balance and eligible redemptions',
    parameters: { type: 'object', properties: { userId: { type: 'string' } } },
  },
  {
    name: 'trackBooking',
    description: 'Get live status and provider ETA for active booking',
    parameters: { type: 'object', properties: { bookingId: { type: 'string' } } },
  },
];

export class AIServiceAbstraction {
  private static provider = process.env.AI_PROVIDER || 'mock';
  private static model = process.env.AI_MODEL || 'yevia-assistant-v1';

  /**
   * Secure server-side execution of AI chat prompts
   */
  static async processPrompt(options: AIChatOptions): Promise<AIChatResponse> {
    const apiKey = process.env.AI_API_KEY;

    // Never leak API Key to logs or return values
    if (!apiKey) {
      console.warn('⚠️ AI_API_KEY is not set. Falling back to mock assistant mode.');
    }

    const lastMessage = options.messages[options.messages.length - 1]?.content || 'Hello';

    // Development/Mock Adapter response with realistic tool suggestion capabilities
    let assistantMessage = `Hello! I am your YEVIA Personal AI Assistant. I can help you find services, compare prices, book rides, schedule home maintenance, or manage your wallet.`;

    const lower = lastMessage.toLowerCase();
    if (lower.includes('cab') || lower.includes('ride') || lower.includes('travel')) {
      assistantMessage = `I can help you book a YEVIA Go Cab or private chauffeur! Premium members get 15% off and 2 free ride vouchers monthly. Would you like me to check availability?`;
    } else if (lower.includes('plumber') || lower.includes('clean') || lower.includes('home')) {
      assistantMessage = `I've found verified home specialists available in your area (30 min average arrival time). Electricians, Plumbers, and Deep Cleaning services are ready to accept bookings.`;
    } else if (lower.includes('wallet') || lower.includes('coin') || lower.includes('balance')) {
      assistantMessage = `I can check your YEVIA Wallet and reward coins. You can use YEVIA coins for instant discounts on all services!`;
    } else if (lower.includes('emergency') || lower.includes('sos')) {
      assistantMessage = `🚨 EMERGENCY DETECTED: Tap the red Emergency Assistance button or request SOS dispatch immediately to broadcast your GPS coordinates to our 24/7 priority response team.`;
    }

    return {
      message: assistantMessage,
      toolCalls: [],
      provider: this.provider,
      model: this.model,
    };
  }
}
