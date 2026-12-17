// ==========================================
// A NIGHT OUT - index.js
// ==========================================

// UK outing locations: latitude and longitude.
// Replace with a geocoding API later.

const locations = {
    Windsor: [51.4817, -0.6136],
    Slough: [51.5105, -0.595],
    Marlow: [51.5719, -0.776],
    Maidenhead: [51.522, -0.719],
    Reading: [51.4543, -0.9781],
    London: [51.5074, -0.1278],
    Ascot: [51.4108, -0.6748],
    Uxbridge: [51.546, -0.479]
};

// ==========================================
// AVAILABLE INTERESTS
// ==========================================

const interests = [
    "Fine dining",
    "Cocktail bars",
    "Live music",
    "Country pubs",
    "Theatre",
    "Comedy",
    "Dancing",
    "Cinema",
    "Art & culture",
    "Casual dining"
];

const $ = id => document.getElementById(id);

// ==========================================
// DATE HELPER
// ==========================================

function dateAfter(days) {
    const d = new Date();

    d.setDate(d.getDate() + days);

    return `${d.getFullYear()}-${
        String(d.getMonth() + 1).padStart(2, "0")
    }-${
        String(d.getDate()).padStart(2, "0")
    }`;
}

// ==========================================
// MOCK USER PROFILES
// Replace with SQLite database later.
// ==========================================

const profiles = [
    {
        id: "USR001",
        name: "James",
        location: "Windsor",
        radius: 10,
        from: dateAfter(0),
        to: dateAfter(14),
        interests: [
            "Fine dining",
            "Cocktail bars",
            "Live music"
        ]
    },
    {
        id: "USR002",
        name: "Sarah",
        location: "Marlow",
        radius: 15,
        from: dateAfter(0),
        to: dateAfter(10),
        interests: [
            "Cocktail bars",
            "Live music",
            "Theatre"
        ]
    },
    {
        id: "USR003",
        name: "David",
        location: "Maidenhead",
        radius: 10,
        from: dateAfter(0),
        to: dateAfter(7),
        interests: [
            "Fine dining",
            "Country pubs",
            "Live music"
        ]
    },
    {
        id: "USR004",
        name: "Emma",
        location: "London",
        radius: 8,
        from: dateAfter(0),
        to: dateAfter(14),
        interests: [
            "Fine dining",
            "Theatre",
            "Dancing"
        ]
    },
    {
        id: "USR005",
        name: "Alex",
        location: "Reading",
        radius: 20,
        from: dateAfter(0),
        to: dateAfter(14),
        interests: [
            "Comedy",
            "Cinema",
            "Casual dining"
        ]
    },
    {
        id: "USR006",
        name: "Rachel",
        location: "Ascot",
        radius: 10,
        from: dateAfter(2),
        to: dateAfter(12),
        interests: [
            "Fine dining",
            "Country pubs",
            "Cocktail bars"
        ]
    }
];

// ==========================================
// GEOLOCATION DISTANCE CALCULATION
// Haversine formula - distance in miles.
// ==========================================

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

// ==========================================
// MATCHING ENGINE
// ==========================================

function findMatches(request) {

    return profiles

        // Exclude the requesting user's profile ID.

        .filter(p =>
            p.id.toLowerCase() !==
            request.profile.toLowerCase()
        )

        .map(p => {

            // Calculate geographical distance.

            const distance = distanceMiles(
                locations[request.location],
                locations[p.location]
            );

            // Calculate overlapping dates.

            const from = request.from > p.from
                ? request.from
                : p.from;

            const to = request.to < p.to
                ? request.to
                : p.to;

            // Identify shared interests.

            const shared = request.interests.filter(
                i => p.interests.includes(i)
            );

            // Calculate compatibility score.

            const score = Math.round(
                100 * shared.length /
                request.interests.length
            );

            return {
                ...p,
                distance,
                overlapFrom: from,
                overlapTo: to,
                shared,
                score
            };
        })

        // Apply mandatory matching criteria.
        // Respect both users' geographical radius.
        // Ensure dates overlap.
        // Ensure at least one shared interest.

        .filter(p =>
            p.distance <= Math.min(
                request.radius,
                p.radius
            ) &&
            p.overlapFrom <= p.overlapTo &&
            p.shared.length > 0
        )

        // Rank by compatibility, then distance.

        .sort((a, b) =>
            b.score - a.score ||
            a.distance - b.distance
        );
}

// ==========================================
// POPULATE LOCATION DROPDOWN
// ==========================================

Object.keys(locations).forEach(name => {

    const option = document.createElement("option");

    option.value = name;
    option.textContent = name;

    $("location").append(option);
});

// ==========================================
// POPULATE INTEREST SELECTION
// ==========================================

interests.forEach((name, i) => {

    const label = document.createElement("label");

    label.className = "chip";

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.name = "interest";
    checkbox.value = name;
    checkbox.checked = i < 3;

    const span = document.createElement("span");

    span.textContent = name;

    label.append(checkbox, span);

    $("interests").append(label);
});

// ==========================================
// DEFAULT DATE RANGE
// ==========================================

$("from").value = dateAfter(0);
$("to").value = dateAfter(7);

// ==========================================
// RADIUS SLIDER
// ==========================================

$("radius").addEventListener("input", () => {

    $("miles").value = $("radius").value;

});

// ==========================================
// HTML ELEMENT HELPER
// ==========================================

function add(parent, tag, text, cls) {

    const element = document.createElement(tag);

    element.textContent = text;

    if (cls) {
        element.className = cls;
    }

    parent.append(element);

    return element;
}

// ==========================================
// HANDLE USER MATCHING REQUEST
// ==========================================

$("outing").addEventListener("submit", e => {

    e.preventDefault();

    $("error").textContent = "";

    // Retrieve user input.

    const request = {
        profile: $("profile").value.trim(),
        location: $("location").value,
        radius: Number($("radius").value),
        from: $("from").value,
        to: $("to").value,

        interests: [
            ...document.querySelectorAll(
                "input[name=interest]:checked"
            )
        ].map(x => x.value)
    };

    // Validate request.

    if (
        !request.profile ||
        request.from > request.to ||
        !request.interests.length
    ) {
        $("error").textContent =
            "Enter your name or ID, a valid date range " +
            "and at least one interest.";

        return;
    }

    // Execute matching engine.

    const matches = findMatches(request);

    const result = $("results");

    result.replaceChildren();

    // Display matching summary.

    add(
        result,
        "p",
        `${matches.length} compatible ${
            matches.length === 1
                ? "person"
                : "people"
        } within ${request.radius} miles of ${
            request.location
        }.`
    );

    // Handle no matching profiles.

    if (!matches.length) {

        add(
            result,
            "p",
            "Try a wider radius, different dates " +
            "or more interests."
        );
    }

    // Display matching profiles.

    for (const p of matches) {

        const card = add(
            result,
            "article",
            "",
            "match"
        );

        // Profile name.

        add(card, "h3", p.name);

        // Location and distance.

        add(
            card,
            "p",
            `${p.location} · ${
                p.distance.toFixed(1)
            } miles between preferred outing locations`
        );

        // Overlapping availability.

        add(
            card,
            "p",
            `Shared availability: ${
                p.overlapFrom
            } to ${p.overlapTo}`
        );

        // Shared interests.

        add(
            card,
            "p",
            `Shared interests: ${p.shared.join(", ")}`
        );

        // Compatibility score.

        add(
            card,
            "p",
            `${p.score}% of your selected interests matched`,
            "score"
        );
    }
});
