// Store the selected date
function handleDateSubmit() {
    const dateInput = document.getElementById("date-input");
    if (!dateInput.value) {
        alert("Please select a date!");
        return;
    }
    sessionStorage.setItem("valentine_date", dateInput.value);
    window.location.href = "food.html";
}

// Store selected foods
function handleFoodSubmit() {
    const checkedBoxes = document.querySelectorAll(
        'input[name="food"]:checked'
    );
    if (checkedBoxes.length === 0) {
        alert("Please select at least one food!");
        return;
    }
    const foods = Array.from(checkedBoxes).map((cb) => cb.value);
    sessionStorage.setItem("valentine_foods", JSON.stringify(foods));
    window.location.href = "dessert.html";
}

// Store selected desserts
function handleDessertSubmit() {
    const checkedBoxes = document.querySelectorAll(
        'input[name="dessert"]:checked'
    );
    if (checkedBoxes.length === 0) {
        alert("Please select at least one dessert!");
        return;
    }
    const desserts = Array.from(checkedBoxes).map((cb) => cb.value);
    sessionStorage.setItem("valentine_desserts", JSON.stringify(desserts));
    window.location.href = "activities.html";
}

// Store selected activities and submit everything
async function handleActivitiesSubmit() {
    const checkedBoxes = document.querySelectorAll(
        'input[name="activities"]:checked'
    );
    if (checkedBoxes.length === 0) {
        alert("Please select at least one activity!");
        return;
    }
    const activities = Array.from(checkedBoxes).map((cb) => cb.value);
    sessionStorage.setItem("valentine_activities", JSON.stringify(activities));

    // Gather all data
    const date = sessionStorage.getItem("valentine_date");
    const foods = JSON.parse(sessionStorage.getItem("valentine_foods"));
    const desserts = JSON.parse(sessionStorage.getItem("valentine_desserts"));

    const payload = {
        date: date,
        food: foods,
        dessert: desserts,
        activities: activities
    };

    console.log("Collected Data:", payload);

    // --- SUPABASE INTREGRATION ---
    // Replace these with your own project details from Supabase
    const SUPABASE_URL = "https://dhptgefrfqujmzlvabwm.supabase.co";
    const SUPABASE_KEY = "sb_publishable_S0fNs8PyHvY6WMO9UQkyvg_oDFWlSp5";

    // Check if Supabase is configured
    if (!SUPABASE_URL || SUPABASE_URL === "YOUR_SUPABASE_URL_HERE") {
        console.warn("Supabase not configured. Data not sent.");
        // Just redirect if not configured
        window.location.href = "lastpage.html";
        return;
    }

    try {
        const { createClient } = supabase;
        const client = createClient(SUPABASE_URL, SUPABASE_KEY);

        const { error } = await client
            .from('responses') // Ensure you create a table named 'responses'
            .insert([payload]);

        if (error) {
            console.error("Error sending data:", error);
            alert("Oops, something went wrong saving your choices. But I still love you!");
        } else {
            console.log("Data sent successfully!");
        }

        // Proceed to the last page regardless of success/fail to not block the flow
        window.location.href = "lastpage.html";

    } catch (err) {
        console.error("Unexpected error:", err);
        window.location.href = "lastpage.html";
    }
}
