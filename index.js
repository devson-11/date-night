// =========================================
// A NIGHT OUT - FRONTEND
// =========================================

const $ = id => document.getElementById(id);

let history = [];
let criteria = {};
let busy = false;

const welcomeMessage =
    "Hello! ♡ What kind of date do you fancy? " +
    "Tell me about the person you'd love to meet, " +
    "what you'd enjoy doing together, or where " +
    "you'd like to go.";

// =========================================
// DISPLAY CHAT MESSAGE
// =========================================

function addMessage(role, content) {

    const message = document.createElement("div");

    message.className = `message ${role}`;
    message.textContent = content;

    $("messages").appendChild(message);

    scrollToBottom();

    return message;
}

function scrollToBottom() {

    const messages = $("messages");

    messages.scrollTop = messages.scrollHeight;
}

// =========================================
// DISPLAY SEARCH CRITERIA
// =========================================

function renderCriteria(data) {

    const container = $("criteria");

    container.replaceChildren();

    const tags = [];

    if (data.location) {
        tags.push(`📍 ${data.location}`);
    }

    if (data.radius_miles) {
        tags.push(`🌍 ${data.radius_miles} miles`);
    }

    if (data.date_from && data.date_to) {

        const dates = data.date_from === data.date_to
            ? data.date_from
            : `${data.date_from} to ${data.date_to}`;

        tags.push(`📅 ${dates}`);
    }

    if (data.age_min && data.age_max) {
        tags.push(`Age ${data.age_min}–${data.age_max}`);
    }

    if (data.relationship) {
        tags.push(data.relationship);
    }

    if (data.interests) {
        tags.push(...data.interests);
    }

    if (data.personality) {
        tags.push(...data.personality);
    }

    if (data.atmosphere) {
        tags.push(...data.atmosphere);
    }

    if (data.excluded_interests) {

        tags.push(
            ...data.excluded_interests.map(
                interest => `Exclude: ${interest}`
            )
        );
    }

    if (!tags.length) {

        container.textContent =
            "Your search preferences will appear here.";

        return;
    }

    for (const tag of tags) {

        const element = document.createElement("span");

        element.className = "tag";
        element.textContent = tag;

        container.appendChild(element);
    }
}

// =========================================
// SAFE HTML ELEMENT HELPER
// =========================================

function element(tag, className, text) {

    const node = document.createElement(tag);

    if (className) {
        node.className = className;
    }

    if (text !== undefined) {
        node.textContent = text;
    }

    return node;
}

// =========================================
// DISPLAY MATCHING DATING PROFILES
// =========================================

function renderMatches(matches) {

    if (!Array.isArray(matches) || !matches.length) {
        return;
    }

    const wrapper = element("div", "matches");

    for (const match of matches) {

        const card = element("article", "match-card");

        const top = element("div", "match-top");

        const avatar = element(
            "div",
            "match-avatar",
            match.name.charAt(0)
        );

        const details = element("div");

        details.append(
            element(
                "h3",
                "",
                `${match.name}, ${match.age}`
            ),

            element(
                "div",
                "match-location",
                `${match.location} · ${match.distance} miles`
            )
        );

        top.append(avatar, details);

        card.appendChild(top);

        card.appendChild(
            element("p", "", match.bio)
        );

        const interests = element(
            "div",
            "match-interests"
        );

        for (const interest of match.interests) {

            interests.appendChild(
                element("span", "tag", interest)
            );
        }

        card.appendChild(interests);

        card.appendChild(
            element(
                "p",
                "",
                `Looking for: ${match.relationship}`
            )
        );

        card.appendChild(
            element(
                "div",
                "match-reason",
                `✨ Why you matched: ${match.reason}`
            )
        );

        wrapper.appendChild(card);
    }

    $("messages").appendChild(wrapper);

    scrollToBottom();
}

// =========================================
// SEND MESSAGE TO BACKEND
// =========================================

async function sendMessage(text) {

    text = text.trim();

    if (!text || busy || text.length > 1500) {
        return;
    }

    busy = true;

    $("sendButton").disabled = true;
    $("resetButton").disabled = true;
    $("messageInput").value = "";

    $("examples").hidden = true;

    addMessage("user", text);

    const loading = addMessage(
        "assistant loading",
        "Finding your kind of date..."
    );

    try {

        const response = await fetch("/api/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                message: text,

                history: history.slice(-12),

                criteria
            })
        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.error || "Unable to complete search."
            );
        }

        loading.remove();

        criteria = data.criteria || criteria;

        history.push({
            role: "user",
            content: text
        });

        history.push({
            role: "assistant",
            content: data.reply
        });

        addMessage("assistant", data.reply);

        renderCriteria(criteria);

        renderMatches(data.matches);

    } catch (error) {

        loading.remove();

        addMessage(
            "assistant",
            "Sorry, I couldn't complete that search. " +
            error.message +
            " Please try again."
        );

        $("messageInput").value = text;

    } finally {

        busy = false;

        $("sendButton").disabled = false;
        $("resetButton").disabled = false;

        $("messageInput").focus();
    }
}

// =========================================
// FORM SUBMISSION
// =========================================

$("chatForm").addEventListener("submit", event => {

    event.preventDefault();

    sendMessage($("messageInput").value);
});

// =========================================
// ENTER TO SEND
// SHIFT + ENTER FOR NEW LINE
// =========================================

$("messageInput").addEventListener("keydown", event => {

    if (
        event.key === "Enter" &&
        !event.shiftKey &&
        !event.isComposing
    ) {

        event.preventDefault();

        sendMessage($("messageInput").value);
    }
});

// =========================================
// SUGGESTED CONVERSATION STARTERS
// =========================================

document.querySelectorAll(".example").forEach(button => {

    button.addEventListener("click", () => {

        sendMessage(button.textContent);
    });
});

// =========================================
// RESET CONVERSATION
// =========================================

function resetConversation() {

    if (busy) {
        return;
    }

    history = [];
    criteria = {};

    $("messages").replaceChildren();
    $("messageInput").value = "";
    $("examples").hidden = false;

    renderCriteria(criteria);

    addMessage("assistant", welcomeMessage);
}

$("resetButton").addEventListener(
    "click",
    resetConversation
);

// =========================================
// INITIALISE
// =========================================

resetConversation();
