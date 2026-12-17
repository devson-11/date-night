// =========================================
// A NIGHT OUT - AI DATING MATCHMAKER
// Cloudflare Pages Function
// =========================================

// =========================================
// EXISTING LOGGED-IN DEMO PROFILE
// Replace with authenticated profile later.
// =========================================

const currentUser = {

    id: "USR007",
    name: "Demo User",
    age: 53,
    gender: "woman",
    seeking: ["man"],

    age_min: 45,
    age_max: 60,

    default_location: "Windsor",
    default_radius: 15,

    relationship: "Open to possibilities"
};

// =========================================
// SUPPORTED OUTING LOCATIONS
// =========================================

const locations = {

    Windsor: [51.4817, -0.6136],
    Slough: [51.5105, -0.5950],
    Marlow: [51.5719, -0.7760],
    Maidenhead: [51.5220, -0.7190],
    Reading: [51.4543, -0.9781],
    London: [51.5074, -0.1278],
    Ascot: [51.4108, -0.6748],
    Uxbridge: [51.5460, -0.4790],
    Henley: [51.5350, -0.9020],
    Beaconsfield: [51.6110, -0.6440],
    GerrardsCross: [51.5860, -0.5550]
};

// =========================================
// SUPPORTED INTEREST CATEGORIES
// =========================================

const interestCategories = [

    "Fine dining",
    "Casual dining",
    "Cocktails",
    "Country pubs",
    "Live music",
    "Jazz",
    "Theatre",
    "Cinema",
    "Comedy",
    "Dancing",
    "Travel",
    "Chess",
    "Art",
    "Culture",
    "Walking",
    "Fitness",
    "Coffee",
    "Cooking",
    "Wine tasting",
    "Intellectual conversation"
];

const personalityCategories = [

    "Witty",
    "Intellectual",
    "Adventurous",
    "Relaxed",
    "Confident",
    "Outgoing",
    "Romantic",
    "Curious",
    "Ambitious",
    "Thoughtful"
];

const atmosphereCategories = [

    "Quiet",
    "Relaxed",
    "Sophisticated",
    "Lively",
    "Romantic",
    "Casual"
];

const relationshipCategories = [

    "Long-term",
    "Casual dating",
    "Open to possibilities"
];

// =========================================
// UK DATE HELPER
// =========================================

function dateAfter(days) {

    const today = new Intl.DateTimeFormat(
        "en-CA",
        {
            timeZone: "Europe/London",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }
    ).formatToParts(new Date());

    const get = type =>
        today.find(part => part.type === type).value;

    const date = new Date(Date.UTC(
        Number(get("year")),
        Number(get("month")) - 1,
        Number(get("day")) + days
    ));

    return date.toISOString().slice(0, 10);
}

// =========================================
// FICTIONAL DATING PROFILES
// =========================================

function getProfiles() {

    return [

        {
            id: "USR001",
            name: "James",
            age: 52,
            gender: "man",
            seeking: ["woman"],
            age_min: 45,
            age_max: 60,

            location: "Windsor",
            radius: 20,

            from: dateAfter(0),
            to: dateAfter(14),

            relationship: "Long-term",

            interests: [
                "Fine dining",
                "Cocktails",
                "Jazz",
                "Live music",
                "Travel",
                "Intellectual conversation"
            ],

            personality: [
                "Witty",
                "Intellectual",
                "Confident"
            ],

            atmosphere: [
                "Quiet",
                "Sophisticated",
                "Romantic"
            ],

            bio:
                "Enjoys discovering great restaurants, " +
                "travelling and conversations that " +
                "last well into the evening."
        },

        {
            id: "USR002",
            name: "Sarah",
            age: 49,
            gender: "woman",
            seeking: ["man"],
            age_min: 45,
            age_max: 60,

            location: "Marlow",
            radius: 15,

            from: dateAfter(0),
            to: dateAfter(10),

            relationship: "Long-term",

            interests: [
                "Cocktails",
                "Theatre",
                "Travel",
                "Live music"
            ],

            personality: [
                "Outgoing",
                "Witty",
                "Adventurous"
            ],

            atmosphere: [
                "Lively",
                "Sophisticated"
            ],

            bio:
                "Loves theatre, discovering new places " +
                "and spontaneous weekends away."
        },

        {
            id: "USR003",
            name: "David",
            age: 54,
            gender: "man",
            seeking: ["woman"],
            age_min: 45,
            age_max: 62,

            location: "Maidenhead",
            radius: 20,

            from: dateAfter(0),
            to: dateAfter(14),

            relationship: "Long-term",

            interests: [
                "Chess",
                "Fine dining",
                "Travel",
                "Art",
                "Culture",
                "Intellectual conversation"
            ],

            personality: [
                "Intellectual",
                "Witty",
                "Curious",
                "Thoughtful"
            ],

            atmosphere: [
                "Quiet",
                "Relaxed",
                "Sophisticated"
            ],

            bio:
                "A chess enthusiast who appreciates " +
                "art, intelligent conversation and " +
                "a relaxed evening over dinner."
        },

        {
            id: "USR004",
            name: "Michael",
            age: 56,
            gender: "man",
            seeking: ["woman"],
            age_min: 45,
            age_max: 65,

            location: "London",
            radius: 15,

            from: dateAfter(0),
            to: dateAfter(14),

            relationship: "Open to possibilities",

            interests: [
                "Theatre",
                "Fine dining",
                "Art",
                "Culture",
                "Wine tasting"
            ],

            personality: [
                "Romantic",
                "Confident",
                "Thoughtful"
            ],

            atmosphere: [
                "Sophisticated",
                "Romantic"
            ],

            bio:
                "Enjoys London's theatre scene, " +
                "art galleries and discovering " +
                "exceptional restaurants."
        },

        {
            id: "USR005",
            name: "Alex",
            age: 47,
            gender: "man",
            seeking: ["woman"],
            age_min: 40,
            age_max: 58,

            location: "Reading",
            radius: 25,

            from: dateAfter(0),
            to: dateAfter(14),

            relationship: "Casual dating",

            interests: [
                "Comedy",
                "Cinema",
                "Casual dining",
                "Fitness",
                "Live music"
            ],

            personality: [
                "Outgoing",
                "Witty",
                "Adventurous"
            ],

            atmosphere: [
                "Lively",
                "Casual"
            ],

            bio:
                "Enjoys comedy nights, keeping fit " +
                "and finding somewhere new to eat."
        },

        {
            id: "USR006",
            name: "Richard",
            age: 58,
            gender: "man",
            seeking: ["woman"],
            age_min: 48,
            age_max: 65,

            location: "Ascot",
            radius: 15,

            from: dateAfter(0),
            to: dateAfter(14),

            relationship: "Long-term",

            interests: [
                "Country pubs",
                "Walking",
                "Fine dining",
                "Coffee",
                "Travel"
            ],

            personality: [
                "Relaxed",
                "Thoughtful",
                "Romantic"
            ],

            atmosphere: [
                "Quiet",
                "Relaxed",
                "Casual"
            ],

            bio:
                "Prefers countryside walks, cosy pubs " +
                "and getting to know someone naturally."
        }
    ];
}

// =========================================
// DEFAULT SEARCH CRITERIA
// =========================================

function defaultCriteria() {

    return {

        location: currentUser.default_location,

        radius_miles: currentUser.default_radius,

        date_from: null,
        date_to: null,

        age_min: currentUser.age_min,
        age_max: currentUser.age_max,

        relationship: currentUser.relationship,

        interests: [],
        personality: [],
        atmosphere: [],
        excluded_interests: [],

        required_interests: [],
        required_personality: [],
        required_atmosphere: []
    };
}

// =========================================
// STRUCTURED AI RESPONSE SCHEMA
// =========================================

const nullableString = {
    type: ["string", "null"]
};

const stringArray = {
    type: "array",
    items: { type: "string" }
};

const criteriaProperties = {

    location: nullableString,

    radius_miles: {
        type: ["number", "null"]
    },

    date_from: nullableString,
    date_to: nullableString,

    age_min: {
        type: "integer"
    },

    age_max: {
        type: "integer"
    },

    relationship: nullableString,

    interests: stringArray,
    personality: stringArray,
    atmosphere: stringArray,
    excluded_interests: stringArray,

    required_interests: stringArray,
    required_personality: stringArray,
    required_atmosphere: stringArray
};

const responseSchema = {

    type: "object",

    additionalProperties: false,

    properties: {

        reply: {
            type: "string"
        },

        action: {
            type: "string",
            enum: ["clarify", "search"]
        },

        criteria: {

            type: "object",

            additionalProperties: false,

            properties: criteriaProperties,

            required: Object.keys(criteriaProperties)
        }
    },

    required: [
        "reply",
        "action",
        "criteria"
    ]
};

// =========================================
// AI SYSTEM PROMPT
// =========================================

function systemPrompt(criteria) {

    return `
You are the personal AI matchmaker for A Night Out.

Our brand is:
"Find your kind of date."

This is an adult dating platform, not a general
social networking or event planning platform.

Your objective is to help the user find a suitable
dating partner based on shared interests, location,
availability and existing dating preferences.

The user already has a dating profile.
Do not ask them to register or create another profile.

CURRENT UK DATE:
${dateAfter(0)}

EXISTING DEMO PROFILE:
${JSON.stringify(currentUser)}

CURRENT SEARCH CRITERIA:
${JSON.stringify(criteria)}

SUPPORTED LOCATIONS:
${Object.keys(locations).join(", ")}

SUPPORTED INTERESTS:
${interestCategories.join(", ")}

SUPPORTED PERSONALITY TRAITS:
${personalityCategories.join(", ")}

SUPPORTED ATMOSPHERES:
${atmosphereCategories.join(", ")}

SUPPORTED RELATIONSHIP INTENTIONS:
${relationshipCategories.join(", ")}

CONVERSATION RULES:

1. Be warm, sophisticated, concise and engaging.

2. Speak naturally, like a thoughtful matchmaker.
   Do not sound like a questionnaire.

3. Understand the user's natural language and
   translate it into supported search categories.

4. Retain previous search criteria unless the
   user explicitly requests a change.

5. Use the existing profile defaults for age,
   location, radius and relationship preferences.

6. Ask a follow-up question only when important
   information is missing or ambiguous.

7. Search immediately when sufficient information
   is available.

8. Dates are optional unless the user requests
   a specific date or period.

9. Interpret relative dates using the current UK date.
   Return dates in YYYY-MM-DD format.

10. Do not invent an availability date.

11. Map similar language into supported categories.
    Examples:
    - classy restaurant = Fine dining
    - good debate = Intellectual conversation
    - funny = Witty
    - sophisticated drinks = Cocktails
    - cosy pub = Country pubs
    - cultured = Culture, Art or Theatre,
      depending on context

12. If the user changes one search criterion,
    retain all other criteria.

13. Do not invent profiles, results, photographs,
    personal attributes or compatibility scores.

14. Do not claim to have searched yet.
    The backend performs the actual search.

15. If the user explicitly says a preference
    is essential, mandatory or a deal-breaker,
    include it in the relevant required array.

16. Do not silently remove mandatory requirements.

17. If the location is unsupported, preserve the
    requested location and ask the user to choose
    a supported nearby town.

18. Do not infer sensitive personal attributes.

19. Only support adult dating.

20. If a user asks for an unsupported preference,
    explain the limitation and clarify rather than
    silently ignoring it.

21. If there are no requested interests, personality
    traits or atmosphere preferences, ask what kind
    of date the user would enjoy.

22. When ready to search, return action "search".
    The reply should briefly acknowledge the request
    without inventing or predicting results.

23. Otherwise return action "clarify" with one
    helpful follow-up question.

24. Return the complete updated search criteria,
    not just the fields that have changed.
`;
}

// =========================================
// VALIDATE SEARCH CRITERIA
// =========================================

function validateCriteria(input) {

    const defaults = defaultCriteria();

    const data = input || {};

    const cleanArray = (values, allowed) => {

        if (!Array.isArray(values)) {
            return [];
        }

        return [...new Set(
            values.filter(value => allowed.includes(value))
        )];
    };

    const validDate = value => {

        if (
            typeof value !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(value)
        ) {
            return null;
        }

        const date = new Date(`${value}T00:00:00Z`);

        if (Number.isNaN(date.getTime())) {
            return null;
        }

        return date.toISOString().slice(0, 10) === value
            ? value
            : null;
    };

    const numberOrDefault = (value, fallback) =>
        typeof value === "number" && Number.isFinite(value)
            ? value
            : fallback;

    const result = {

        location: typeof data.location === "string"
            ? data.location.slice(0, 100)
            : defaults.location,

        radius_miles: Math.max(
            1,
            Math.min(
                100,
                numberOrDefault(
                    data.radius_miles,
                    defaults.radius_miles
                )
            )
        ),

        date_from: validDate(data.date_from),
        date_to: validDate(data.date_to),

        age_min: Math.max(
            18,
            Math.min(
                100,
                Math.round(numberOrDefault(
                    data.age_min,
                    defaults.age_min
                ))
            )
        ),

        age_max: Math.max(
            18,
            Math.min(
                100,
                Math.round(numberOrDefault(
                    data.age_max,
                    defaults.age_max
                ))
            )
        ),

        relationship: relationshipCategories.includes(
            data.relationship
        )
            ? data.relationship
            : defaults.relationship,

        interests: cleanArray(
            data.interests,
            interestCategories
        ),

        personality: cleanArray(
            data.personality,
            personalityCategories
        ),

        atmosphere: cleanArray(
            data.atmosphere,
            atmosphereCategories
        ),

        excluded_interests: cleanArray(
            data.excluded_interests,
            interestCategories
        ),

        required_interests: cleanArray(
            data.required_interests,
            interestCategories
        ),

        required_personality: cleanArray(
            data.required_personality,
            personalityCategories
        ),

        required_atmosphere: cleanArray(
            data.required_atmosphere,
            atmosphereCategories
        )
    };

    return result;
}

// =========================================
// GEOGRAPHICAL DISTANCE
// HAVERSINE FORMULA
// =========================================

function distanceMiles(a, b) {

    const rad = x => x * Math.PI / 180;

    const [lat1, lon1] = a;
    const [lat2, lon2] = b;

    const h =
        Math.sin(rad(lat2 - lat1) / 2) ** 2 +
        Math.cos(rad(lat1)) *
        Math.cos(rad(lat2)) *
        Math.sin(rad(lon2 - lon1) / 2) ** 2;

    return 3958.76 * 2 *
        Math.asin(Math.sqrt(Math.min(1, h)));
}

// =========================================
// MATCHING ENGINE
// =========================================

function findMatches(criteria) {

    const origin = locations[criteria.location];

    if (!origin) {
        return [];
    }

    const results = [];

    for (const profile of getProfiles()) {

        // Exclude own profile.

        if (profile.id === currentUser.id) {
            continue;
        }

        // Adults only.

        if (
            currentUser.age < 18 ||
            profile.age < 18
        ) {
            continue;
        }

        // Mutual dating preferences.

        if (
            !currentUser.seeking.includes(profile.gender) ||
            !profile.seeking.includes(currentUser.gender)
        ) {
            continue;
        }

        // Requested age range.

        if (
            profile.age < criteria.age_min ||
            profile.age > criteria.age_max
        ) {
            continue;
        }

        // Candidate's preferred age range.

        if (
            currentUser.age < profile.age_min ||
            currentUser.age > profile.age_max
        ) {
            continue;
        }

        // Geographical distance.

        const distance = distanceMiles(
            origin,
            locations[profile.location]
        );

        if (
            distance > criteria.radius_miles ||
            distance > profile.radius
        ) {
            continue;
        }

        // Availability overlap.

        if (
            criteria.date_from &&
            profile.to < criteria.date_from
        ) {
            continue;
        }

        if (
            criteria.date_to &&
            profile.from > criteria.date_to
        ) {
            continue;
        }

        // Relationship intention.

        if (
            criteria.relationship !==
                "Open to possibilities" &&

            profile.relationship !==
                "Open to possibilities" &&

            profile.relationship !==
                criteria.relationship
        ) {
            continue;
        }

        // Excluded interests.

        if (
            criteria.excluded_interests.some(
                interest =>
                    profile.interests.includes(interest)
            )
        ) {
            continue;
        }

        // Mandatory requirements.

        if (
            !criteria.required_interests.every(
                value => profile.interests.includes(value)
            ) ||

            !criteria.required_personality.every(
                value => profile.personality.includes(value)
            ) ||

            !criteria.required_atmosphere.every(
                value => profile.atmosphere.includes(value)
            )
        ) {
            continue;
        }

        // Shared interests.

        const sharedInterests = [
            ...new Set([
                ...criteria.interests,
                ...criteria.required_interests
            ])
        ].filter(
            value => profile.interests.includes(value)
        );

        // Personality preferences.

        const sharedPersonality = [
            ...new Set([
                ...criteria.personality,
                ...criteria.required_personality
            ])
        ].filter(
            value => profile.personality.includes(value)
        );

        // Date atmosphere.

        const sharedAtmosphere = [
            ...new Set([
                ...criteria.atmosphere,
                ...criteria.required_atmosphere
            ])
        ].filter(
            value => profile.atmosphere.includes(value)
        );

        // Require at least one relevant preference.

        if (
            sharedInterests.length === 0 &&
            sharedPersonality.length === 0 &&
            sharedAtmosphere.length === 0
        ) {
            continue;
        }

        // Internal ranking only.
        // Not displayed as romantic compatibility.

        const score =
            sharedInterests.length * 5 +
            sharedPersonality.length * 3 +
            sharedAtmosphere.length * 2;

        // Build explanation from actual profile data.

        const reasons = [];

        if (sharedInterests.length) {

            reasons.push(
                "Shares your interest in " +
                sharedInterests.join(", ")
            );
        }

        if (sharedPersonality.length) {

            reasons.push(
                "Profile describes them as " +
                sharedPersonality.join(", ")
            );
        }

        if (sharedAtmosphere.length) {

            reasons.push(
                "Enjoys a " +
                sharedAtmosphere.join(", ") +
                " atmosphere"
            );
        }

        results.push({

            id: profile.id,
            name: profile.name,
            age: profile.age,

            location: profile.location,

            distance: Number(distance.toFixed(1)),

            relationship: profile.relationship,

            interests: profile.interests,

            bio: profile.bio,

            reason: reasons.join(". ") + ".",

            score
        });
    }

    return results

        .sort(
            (a, b) =>
                b.score - a.score ||
                a.distance - b.distance
        )

        .slice(0, 10)

        .map(({ score, ...profile }) => profile);
}

// =========================================
// OPENAI API REQUEST
// =========================================

async function interpretMessage(
    message,
    history,
    criteria,
    env
) {

    const response = await fetch(

        "https://api.openai.com/v1/chat/completions",

        {
            method: "POST",

            headers: {

                "Content-Type": "application/json",

                "Authorization":
                    `Bearer ${env.OPENAI_API_KEY}`
            },

            body: JSON.stringify({

                model:
                    env.OPENAI_MODEL || "gpt-5-mini",

                store: false,

                max_completion_tokens: 3000,

                messages: [

                    {
                        role: "system",
                        content: systemPrompt(criteria)
                    },

                    ...history,

                    {
                        role: "user",
                        content: message
                    }
                ],

                response_format: {

                    type: "json_schema",

                    json_schema: {

                        name: "dating_search",

                        strict: true,

                        schema: responseSchema
                    }
                }
            }),

            signal: AbortSignal.timeout(45000)
        }
    );

    if (!response.ok) {

        console.error(
            "OpenAI API status:",
            response.status
        );

        throw new Error("AI service unavailable.");
    }

    const data = await response.json();

    const choice = data.choices?.[0];

    if (
        !choice ||
        choice.finish_reason !== "stop" ||
        choice.message?.refusal ||
        !choice.message?.content
    ) {
        throw new Error("AI response was incomplete.");
    }

    return JSON.parse(choice.message.content);
}

// =========================================
// JSON RESPONSE HELPER
// =========================================

function json(data, status = 200) {

    return new Response(

        JSON.stringify(data),

        {
            status,

            headers: {

                "Content-Type": "application/json",

                "Cache-Control": "no-store"
            }
        }
    );
}

// =========================================
// API ENDPOINT
// POST /api/chat
// =========================================

export async function onRequestPost(context) {

    try {

        const { request, env } = context;

        // Verify server configuration.

        if (!env.OPENAI_API_KEY) {

            return json({

                error:
                    "OpenAI API key has not been configured."

            }, 500);
        }

        // Read and limit request body.

        const raw = await request.text();

        if (raw.length > 30000) {

            return json({
                error: "Request is too large."
            }, 413);
        }

        let body;

        try {

            body = JSON.parse(raw);

        } catch {

            return json({
                error: "Invalid JSON request."
            }, 400);
        }

        if (!body || typeof body !== "object") {

            return json({
                error: "Invalid request."
            }, 400);
        }

        const message =
            typeof body.message === "string"
                ? body.message.trim()
                : "";

        if (!message || message.length > 1500) {

            return json({

                error:
                    "Please enter a valid message."

            }, 400);
        }

        // Retain recent conversation messages.

        const history = Array.isArray(body.history)

            ? body.history

                .filter(item =>
                    item &&
                    ["user", "assistant"].includes(
                        item.role
                    ) &&
                    typeof item.content === "string"
                )

                .slice(-12)

                .map(item => ({
                    role: item.role,
                    content: item.content.slice(0, 1500)
                }))

            : [];

        // Retrieve previous search preferences.

        const previousCriteria = validateCriteria(
            body.criteria
        );

        // Ask AI to interpret the user's request.

        const ai = await interpretMessage(
            message,
            history,
            previousCriteria,
            env
        );

        // Validate AI-generated criteria.

        const criteria = validateCriteria(
            ai.criteria
        );

        // Unsupported location.

        if (
            !Object.hasOwn(
                locations,
                criteria.location
            )
        ) {

            return json({

                reply:
                    "I don't cover that location yet. " +
                    "Would you like to search around " +
                    "Windsor, Maidenhead, Reading, " +
                    "London or another supported town?",

                criteria,

                matches: []
            });
        }

        // Validate date range.

        if (
            criteria.date_from &&
            criteria.date_to &&
            criteria.date_from > criteria.date_to
        ) {

            return json({

                reply:
                    "Could you confirm your preferred " +
                    "dates? The start date is after " +
                    "the end date.",

                criteria,

                matches: []
            });
        }

        if (
            (criteria.date_from &&
                criteria.date_from < dateAfter(0)) ||

            (criteria.date_to &&
                criteria.date_to < dateAfter(0))
        ) {

            return json({

                reply:
                    "Those dates are in the past. " +
                    "When would you like to go out?",

                criteria,

                matches: []
            });
        }

        // Validate age range.

        if (criteria.age_min > criteria.age_max) {

            return json({

                reply:
                    "Could you clarify your preferred " +
                    "age range?",

                criteria,

                matches: []
            });
        }

        // AI needs further information.

        if (ai.action === "clarify") {

            return json({

                reply: ai.reply,

                criteria,

                matches: []
            });
        }

        // Require at least one positive preference.

        const preferences = [

            ...criteria.interests,
            ...criteria.personality,
            ...criteria.atmosphere,

            ...criteria.required_interests,
            ...criteria.required_personality,
            ...criteria.required_atmosphere
        ];

        if (!preferences.length) {

            return json({

                reply:
                    "What would your ideal date look " +
                    "like? Dinner, live music, theatre, " +
                    "a country pub or something else?",

                criteria,

                matches: []
            });
        }

        // Execute actual matching engine.

        const matches = findMatches(criteria);

        // No matches.

        if (!matches.length) {

            return json({

                reply:
                    "I couldn't find anyone matching " +
                    "all your current requirements. " +
                    "Would you like to widen the area, " +
                    "try different dates or adjust " +
                    "one of your preferences?",

                criteria,

                matches: []
            });
        }

        // Return real results from mock dataset.

        const count = matches.length;

        let reply =
            `I've found ${count} potential ` +
            `${count === 1 ? "date" : "dates"} ` +
            `around ${criteria.location} ` +
            `within your ${criteria.radius_miles}-mile ` +
            `search radius.`;

        if (count > 1) {

            reply +=
                "\n\nHere are the people whose profiles " +
                "best reflect what you're looking for. " +
                "Would you like to narrow the results " +
                "by interests, personality or the " +
                "kind of evening you fancy?";

        } else {

            reply +=
                "\n\nHere's someone who may be worth " +
                "getting to know. Would you like to " +
                "explore other preferences or widen " +
                "your search?";
        }

        return json({

            reply,

            criteria,

            matches
        });

    } catch (error) {

        console.error(
            "Chat request failed:",
            error.message
        );

        return json({

            error:
                "The AI matchmaker is temporarily " +
                "unavailable. Please try again."

        }, 500);
    }
}

// =========================================
// API HEALTH CHECK
// GET /api/chat
// =========================================

export function onRequestGet(context) {

    return json({

        service: "A Night Out AI Matchmaker",

        status: "running",

        api_key_configured:
            Boolean(context.env.OPENAI_API_KEY)
    });
}
    
export default {

    async fetch(request, env) {

        const url = new URL(request.url);

        if (url.pathname === "/api/chat") {

            if (request.method === "POST") {

                return onRequestPost({
                    request,
                    env
                });
            }

            if (request.method === "GET") {

                return onRequestGet({
                    request,
                    env
                });
            }

            return new Response(
                "Method not allowed",
                { status: 405 }
            );
        }

        return env.ASSETS.fetch(request);
    }
};
