/* =========================================
   NOTIFICATION FEATURE
========================================= */

const notificationData = [
    {
        id: 1,
        type: "ipo",
        icon: "🚀",
        title: "नयाँ IPO application खुल्यो",
        text: "नयाँ IPO application उपलब्ध छ।",
        time: "अहिले",
        read: false
    },
    {
        id: 2,
        type: "price",
        icon: "📈",
        title: "NABIL Price Alert",
        text: "NABIL को price alert trigger भयो।",
        time: "5 मिनेट अघि",
        read: false
    },
    {
        id: 3,
        type: "payment",
        icon: "💳",
        title: "Payment Demo Transaction",
        text: "तपाईंको demo payment transaction सफल भयो।",
        time: "10 मिनेट अघि",
        read: true
    },
    {
        id: 4,
        type: "security",
        icon: "🔐",
        title: "Security Alert",
        text: "नयाँ login activity detect भयो।",
        time: "20 मिनेट अघि",
        read: false
    },
    {
        id: 5,
        type: "ipo",
        icon: "🚀",
        title: "IPO Reminder",
        text: "IPO application को अन्तिम मिति नजिकिँदैछ।",
        time: "1 घण्टा अघि",
        read: true
    },
    {
        id: 6,
        type: "price",
        icon: "📈",
        title: "NTC Price Alert",
        text: "NTC को price movement तपाईंको alert level मा पुगेको छ।",
        time: "2 घण्टा अघि",
        read: true
    }
];


/* =========================================
   OPEN NOTIFICATION PAGE
========================================= */

function openNotifications() {

    appArea.innerHTML = `

    <div class="panel">

        <h2>🔔 Notification Center</h2>

        <div class="cards">

            <div class="card">
                <small>Unread</small>
                <strong id="unreadCount">0</strong>
            </div>

            <div class="card">
                <small>Total</small>
                <strong id="totalCount">0</strong>
            </div>

            <div class="card">
                <small>IPO Alerts</small>
                <strong id="ipoCount">0</strong>
            </div>

            <div class="card">
                <small>Price Alerts</small>
                <strong id="priceCount">0</strong>
            </div>

        </div>


        <input
            id="notificationSearch"
            class="input"
            placeholder="🔎 Notification खोज्नुहोस्..."
            oninput="renderNotifications()"
        >


        <div style="margin:10px 0">

            <button
                class="btn secondary"
                onclick="filterNotifications('all')">
                सबै
            </button>

            <button
                class="btn secondary"
                onclick="filterNotifications('unread')">
                Unread
            </button>

            <button
                class="btn secondary"
                onclick="filterNotifications('ipo')">
                🚀 IPO
            </button>

            <button
                class="btn secondary"
                onclick="filterNotifications('price')">
                📈 Price
            </button>

            <button
                class="btn secondary"
                onclick="filterNotifications('payment')">
                💳 Payment
            </button>

            <button
                class="btn secondary"
                onclick="filterNotifications('security')">
                🔐 Security
            </button>

        </div>


        <div style="margin:15px 0">

            <button
                class="btn"
                onclick="markAllRead()">
                ✓ सबै Read
            </button>

            <button
                class="btn secondary"
                onclick="clearNotifications()">
                🗑️ Clear All
            </button>

        </div>


        <div id="notificationList"></div>

    </div>
    `;

    renderNotifications();
}


/* =========================================
   CURRENT FILTER
========================================= */

let notificationFilter = "all";


/* =========================================
   RENDER
========================================= */

function renderNotifications() {

    const list =
        document.getElementById("notificationList");

    if (!list) return;

    const search =
        document
        .getElementById("notificationSearch")
        ?.value
        .toLowerCase() || "";


    let data = notificationData.filter(function(n) {

        const searchMatch =
            n.title.toLowerCase().includes(search) ||
            n.text.toLowerCase().includes(search);


        let filterMatch = true;


        if (notificationFilter === "unread") {

            filterMatch = !n.read;

        }
        else if (notificationFilter !== "all") {

            filterMatch =
                n.type === notificationFilter;

        }


        return searchMatch && filterMatch;

    });


    list.innerHTML = "";


    if (data.length === 0) {

        list.innerHTML = `
            <div class="notice">
                🔍 कुनै notification भेटिएन।
            </div>
        `;

        updateNotificationStats();

        return;
    }


    data.forEach(function(n) {

        const div =
            document.createElement("div");

        div.className = "card";

        div.style.marginBottom = "12px";


        if (!n.read) {

            div.style.border =
                "1px solid #42dcff";

        }


        div.innerHTML = `

            <div style="
                display:flex;
                justify-content:space-between;
                gap:15px;
                align-items:flex-start;
            ">

                <div>

                    <div style="font-size:28px">
                        ${n.icon}
                    </div>

                    <h3>
                        ${escapeText(n.title)}
                    </h3>

                    <p style="
                        color:#9db3c8;
                        margin:6px 0;
                    ">
                        ${escapeText(n.text)}
                    </p>

                    <small style="color:#637e96">
                        🕒 ${n.time}
                    </small>

                </div>


                <div style="
                    display:flex;
                    gap:5px;
                    flex-wrap:wrap;
                ">

                    ${
                        n.read

                        ?

                        `<button
                            class="btn secondary"
                            onclick="markUnread(${n.id})">
                            Unread
                        </button>`

                        :

                        `<button
                            class="btn"
                            onclick="markRead(${n.id})">
                            ✓ Read
                        </button>`
                    }


                    <button
                        class="btn secondary"
                        onclick="deleteNotification(${n.id})">
                        🗑️
                    </button>

                </div>

            </div>
        `;


        list.appendChild(div);

    });


    updateNotificationStats();
}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeText(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


/* =========================================
   FILTER
========================================= */

function filterNotifications(type) {

    notificationFilter = type;

    renderNotifications();
}


/* =========================================
   MARK READ
========================================= */

function markRead(id) {

    const item =
        notificationData.find(
            n => n.id === id
        );

    if (item) {

        item.read = true;

    }

    renderNotifications();
}


/* =========================================
   MARK UNREAD
========================================= */

function markUnread(id) {

    const item =
        notificationData.find(
            n => n.id === id
        );

    if (item) {

        item.read = false;

    }

    renderNotifications();
}


/* =========================================
   MARK ALL READ
========================================= */

function markAllRead() {

    notificationData.forEach(function(n) {

        n.read = true;

    });

    renderNotifications();

}


/* =========================================
   DELETE
========================================= */

function deleteNotification(id) {

    const index =
        notificationData.findIndex(
            n => n.id === id
        );

    if (index !== -1) {

        notificationData.splice(index, 1);

    }

    renderNotifications();
}


/* =========================================
   CLEAR ALL
========================================= */

function clearNotifications() {

    notificationData.length = 0;

    renderNotifications();

}


/* =========================================
   STATISTICS
========================================= */

function updateNotificationStats() {

    const unread =
        notificationData.filter(
            n => !n.read
        ).length;


    const total =
        notificationData.length;


    const ipo =
        notificationData.filter(
            n => n.type === "ipo"
        ).length;


    const price =
        notificationData.filter(
            n => n.type === "price"
        ).length;


    const unreadEl =
        document.getElementById("unreadCount");

    const totalEl =
        document.getElementById("totalCount");

    const ipoEl =
        document.getElementById("ipoCount");

    const priceEl =
        document.getElementById("priceCount");


    if (unreadEl)
        unreadEl.innerText = unread;

    if (totalEl)
        totalEl.innerText = total;

    if (ipoEl)
        ipoEl.innerText = ipo;

    if (priceEl)
        priceEl.innerText = price;
}


/* =========================================
   ADD NEW NOTIFICATION
========================================= */

function addNotification(
    type,
    icon,
    title,
    text
) {

    notificationData.unshift({

        id: Date.now(),

        type: type,

        icon: icon,

        title: title,

        text: text,

        time: "अहिले",

        read: false

    });


    renderNotifications();
}


/* =========================================
   DEMO NOTIFICATION BUTTONS
========================================= */

function demoNewIPO() {

    addNotification(
        "ipo",
        "🚀",
        "नयाँ IPO खुल्यो",
        "नयाँ IPO application उपलब्ध भयो।"
    );

}


function demoPriceAlert() {

    addNotification(
        "price",
        "📈",
        "NABIL Price Alert",
        "NABIL को price alert trigger भयो।"
    );

}


function demoPayment() {

    addNotification(
        "payment",
        "💳",
        "Payment Successful",
        "Demo payment transaction सफल भयो।"
    );

}


function demoSecurity() {

    addNotification(
        "security",
        "🔐",
        "Security Alert",
        "नयाँ security activity detect भयो।"
    );

}


/* =========================================
   START
========================================= */

openNotifications();