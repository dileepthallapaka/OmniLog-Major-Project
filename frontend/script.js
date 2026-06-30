/* ==========================
   SIDEBAR NAVIGATION
========================== */

const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navItems.forEach(nav =>
            nav.classList.remove("active")
        );

        item.classList.add("active");

        const pageName = item.dataset.page;

        pages.forEach(page =>
            page.classList.remove("active-page")
        );

        const targetPage =
            document.getElementById(
                pageName + "-page"
            );

        if (targetPage) {
            targetPage.classList.add(
                "active-page"
            );
        }

    });

});

/* ==========================
   THEME TOGGLE
========================== */

const themeToggle =
    document.getElementById(
        "themeToggle"
    );

if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "light-mode"
            );

            if (
                document.body.classList.contains(
                    "light-mode"
                )
            ) {
                themeToggle.innerHTML = "☀️";
            }
            else {
                themeToggle.innerHTML = "🌙";
            }

        }
    );

}

/* ==========================
   MAIN CHART
========================== */

let usageChart = null;

const usageCanvas =
    document.getElementById(
        "usageChart"
    );

if (usageCanvas) {

    const ctx =
        usageCanvas.getContext("2d");

    usageChart = new Chart(ctx, {

        type: "line",

        data: {

            labels: [],

            datasets: [

                {
                    label: "CPU %",
                    data: [],
                    borderWidth: 2,
                    tension: 0.4
                },

                {
                    label: "RAM %",
                    data: [],
                    borderWidth: 2,
                    tension: 0.4
                },

                {
                    label: "Disk %",
                    data: [],
                    borderWidth: 2,
                    tension: 0.4
                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            animation: false,

            plugins: {
                legend: {
                    display: true
                }
            }

        }

    });

}

/* ==========================
   ANALYTICS CHART
========================== */

const analyticsCanvas =
    document.getElementById(
        "analyticsChart"
    );

if (analyticsCanvas) {

    const analyticsCtx =
        analyticsCanvas.getContext(
            "2d"
        );

    new Chart(
        analyticsCtx,
        {

            type: "bar",

            data: {

                labels: [
                    "CPU",
                    "RAM",
                    "Disk"
                ],

                datasets: [

                    {
                        label: "Average Usage",
                        data: [
                            70,
                            60,
                            40
                        ]
                    }

                ]

            },

            options: {

                responsive: true,

                animation: false

            }

        }
    );

}

/* ==========================
   FETCH METRICS
========================== */

async function fetchMetrics() {

    try {

        const response =
            await fetch(
                "http://127.0.0.1:8000/metrics"
            );

        const data =
            await response.json();

        if (
            !data ||
            data.length === 0
        ) {
            return;
        }

        const latest =
            data[0];

        const cpu =
            document.getElementById(
                "cpu"
            );

        const ram =
            document.getElementById(
                "ram"
            );

        const disk =
            document.getElementById(
                "disk"
            );

        if (cpu)
            cpu.innerText =
                latest.cpu_usage + "%";

        if (ram)
            ram.innerText =
                latest.ram_usage + "%";

        if (disk)
            disk.innerText =
                latest.disk_usage + "%";

        if (usageChart) {

            const time =
                new Date()
                    .toLocaleTimeString();

            usageChart.data.labels.push(
                time
            );

            usageChart.data.datasets[0].data.push(
                latest.cpu_usage
            );

            usageChart.data.datasets[1].data.push(
                latest.ram_usage
            );

            usageChart.data.datasets[2].data.push(
                latest.disk_usage
            );

            if (
                usageChart.data.labels.length > 15
            ) {

                usageChart.data.labels.shift();

                usageChart.data.datasets[0].data.shift();

                usageChart.data.datasets[1].data.shift();

                usageChart.data.datasets[2].data.shift();

            }

            usageChart.update("none");

        }

    }
    catch (error) {

        console.error(
            "Fetch Error:",
            error
        );

    }

}

/* ==========================
   AUTO REFRESH
========================== */

fetchMetrics();

setInterval(
    fetchMetrics,
    3000
);