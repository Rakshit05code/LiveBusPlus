import openai from '../utils/openaiClient';

// Indian bus system knowledge base for better AI responses
const INDIAN_BUS_SYSTEM_CONTEXT = `
You are an expert assistant for Indian public transportation, specifically bus systems. You have extensive knowledge about:

1. Major Indian cities' bus networks:
   - Delhi Transport Corporation (DTC) and Delhi Metro connectivity
   - Mumbai's BEST buses and integration with local trains
   - Bangalore Metropolitan Transport Corporation (BMTC)
   - Chennai Metropolitan Transport Corporation (MTC)
   - Pune Mahanagar Parivahan Mahamdal Limited (PMPML)
   - Kolkata Transport Corporation (CTC)
   - Hyderabad city buses (TSRTC)

2. Common bus route patterns:
   - Express routes connecting major hubs
   - Local routes within neighborhoods
   - Airport connectivity routes
   - Metro feeder services
   - Inter-city bus services (KSRTC, MSRTC, TSRTC, etc.)

3. Indian travel context:
   - Peak hours (7-10 AM, 6-9 PM)
   - Festival season adjustments
   - Monsoon considerations
   - Regional preferences and local customs
   - Common destinations (IT parks, markets, educational institutions)

4. Practical advice for Indian commuters:
   - Crowd patterns and timing suggestions
   - Alternative routes during traffic
   - Cost-effective travel options
   - Safety considerations
   - Digital ticketing systems (One card systems, mobile apps)

Always provide culturally relevant and practical suggestions for Indian bus travel.
`;

/**
 * Generates AI-powered route suggestions based on user input
 * @param {string} userMessage - User's route inquiry
 * @param {Object} context - Additional context like origin, destination, time
 * @returns {Promise<Object>} AI response with route suggestions
 */
export async function getAIRouteSuggestions(userMessage, context = {}) {
  try {
    const contextualPrompt = `
User Query: ${userMessage}

Context Information:
- Origin: ${context?.origin || 'Not specified'}
- Destination: ${context?.destination || 'Not specified'}
- Travel Time: ${context?.travelTime || 'Not specified'}
- Preferences: ${context?.preferences || 'Standard route'}

Please provide helpful route suggestions with:
1. Recommended bus routes with route numbers
2. Expected travel time and cost estimates
3. Alternative routes if available
4. Peak hour considerations
5. Any relevant local tips

Format your response in a helpful, conversational manner suitable for Indian commuters.
    `;

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-5-mini',
      messages: [
        { role: 'system', content: INDIAN_BUS_SYSTEM_CONTEXT },
        { role: 'user', content: contextualPrompt },
      ],
      reasoning_effort: 'medium',
      verbosity: 'medium',
      max_completion_tokens: 1000
    });

    return {
      suggestion: response?.choices?.[0]?.message?.content,
      context: context,
      timestamp: new Date()?.toISOString()
    };
  } catch (error) {
    console.error('Error getting AI route suggestions:', error);
    throw new Error('Failed to get AI suggestions. Please try again.');
  }
}

/**
 * Generates smart route analysis and optimization suggestions
 * @param {Array} routes - Array of route options
 * @param {Object} userPreferences - User preferences like budget, time, comfort
 * @returns {Promise<Object>} AI analysis of routes with recommendations
 */
export async function analyzeRoutes(routes, userPreferences = {}) {
  try {
    const routesData = JSON.stringify(routes, null, 2);
    const preferencesData = JSON.stringify(userPreferences, null, 2);

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-5-mini',
      messages: [
        { role: 'system', content: INDIAN_BUS_SYSTEM_CONTEXT },
        { 
          role: 'user', 
          content: `
Analyze these route options and provide recommendations:

Routes Data:
${routesData}

User Preferences:
${preferencesData}

Please provide:
1. Which route is best for the user's needs
2. Pros and cons of each route
3. Real-world considerations for Indian bus travel
4. Time-specific recommendations (peak/off-peak)
5. Budget optimization tips
          `
        },
      ],
      reasoning_effort: 'high',
      verbosity: 'medium',
      max_completion_tokens: 800
    });

    return {
      analysis: response?.choices?.[0]?.message?.content,
      analyzedRoutes: routes,
      preferences: userPreferences,
      timestamp: new Date()?.toISOString()
    };
  } catch (error) {
    console.error('Error analyzing routes:', error);
    throw new Error('Failed to analyze routes. Please try again.');
  }
}

/**
 * Interactive chat functionality for ongoing assistance
 * @param {Array} conversationHistory - Previous messages in the conversation
 * @param {string} newMessage - New user message
 * @returns {Promise<Object>} AI response maintaining conversation context
 */
export async function chatWithAI(conversationHistory = [], newMessage) {
  try {
    const messages = [
      { role: 'system', content: INDIAN_BUS_SYSTEM_CONTEXT },
      ...conversationHistory,
      { role: 'user', content: newMessage }
    ];

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-5-mini',
      messages: messages,
      reasoning_effort: 'low',
      verbosity: 'medium',
      max_completion_tokens: 600
    });

    return {
      message: response?.choices?.[0]?.message?.content,
      role: 'assistant',
      timestamp: new Date()?.toISOString()
    };
  } catch (error) {
    console.error('Error in AI chat:', error);
    throw new Error('Chat service temporarily unavailable. Please try again.');
  }
}

/**
 * Generate structured route recommendations with Indian context
 * @param {string} userQuery - User's travel query
 * @returns {Promise<Object>} Structured route recommendations
 */
export async function getStructuredRouteSuggestions(userQuery) {
  try {
    const response = await openai?.chat?.completions?.create({
      model: 'gpt-5-mini',
      messages: [
        { role: 'system', content: INDIAN_BUS_SYSTEM_CONTEXT },
        { role: 'user', content: `Provide route suggestions for: ${userQuery}` },
      ],
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'indian_bus_route_suggestions',
          schema: {
            type: 'object',
            properties: {
              primary_route: {
                type: 'object',
                properties: {
                  route_name: { type: 'string' },
                  bus_numbers: { type: 'array', items: { type: 'string' } },
                  duration: { type: 'string' },
                  cost: { type: 'string' },
                  description: { type: 'string' }
                },
                required: ['route_name', 'bus_numbers', 'duration', 'cost', 'description']
              },
              alternative_routes: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    route_name: { type: 'string' },
                    bus_numbers: { type: 'array', items: { type: 'string' } },
                    duration: { type: 'string' },
                    cost: { type: 'string' },
                    description: { type: 'string' }
                  },
                  required: ['route_name', 'bus_numbers', 'duration', 'cost', 'description']
                }
              },
              travel_tips: {
                type: 'array',
                items: { type: 'string' }
              },
              best_travel_times: {
                type: 'array',
                items: { type: 'string' }
              }
            },
            required: ['primary_route', 'alternative_routes', 'travel_tips', 'best_travel_times'],
            additionalProperties: false,
          },
        },
      },
    });

    return JSON.parse(response?.choices?.[0]?.message?.content);
  } catch (error) {
    console.error('Error getting structured route suggestions:', error);
    throw new Error('Failed to get route suggestions. Please try again.');
  }
}