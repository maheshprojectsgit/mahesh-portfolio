/* Site content. Edit text here; the page renders from this file. */
window.SITE = {
  "profile": {
    "name": "Mahesh Chandra Kotapati",
    "email": "maheshjobspace@gmail.com",
    "linkedin": "https://www.linkedin.com/in/maheshchandra7",
    "resume": "assets/Mahesh-Chandra-Kotapati-Resume.pdf",
    "role": "General Manager, Founder's Office",
    "company": "Recordent",
    "descriptor": "AI-enabled Business Operations · Analytics · Workflow Automation · Business Intelligence"
  },
  "nav": [
    {
      "label": "Work",
      "href": "#work"
    },
    {
      "label": "About",
      "href": "#about"
    },
    {
      "label": "Capabilities",
      "href": "#capabilities"
    },
    {
      "label": "Experience",
      "href": "#experience"
    },
    {
      "label": "Contact",
      "href": "#contact"
    }
  ],
  "projects": [
    {
      "slug": "ai-business-automation",
      "index": "01",
      "title": "AI-Powered Business Automation",
      "org": "Recordent",
      "period": "Feb 2026 – Present",
      "kind": "workflow",
      "summary": "Daily sales, revenue, profit and employee reporting used to be assembled by hand. I connected Zoho Books and internal portals to Power BI with Python and Zapier, and built internal tools with Claude.",
      "tools": [
        "Python",
        "Zapier",
        "Power BI",
        "Zoho Books",
        "Claude",
        "ChatGPT"
      ],
      "outcomes": [
        {
          "value": "≈20%",
          "label": "less reporting time"
        },
        {
          "value": "≈50%",
          "label": "less visual-building time"
        }
      ],
      "case": {
        "context": "Recordent is a B2B credit intelligence platform. In the Founder's Office I work directly with the founder and coordinate Sales, Operations, Finance, HR and Customer teams.",
        "problem": "Daily reporting across sales, revenue, profit and employee tracking was manual, and building the visuals by hand added further time on top.",
        "constraints": [
          "Data lived in more than one place: Zoho Books and internal portals.",
          "Company data had to stay secure, so AI tools were tested with sample data first."
        ],
        "approach": [
          "Connect the source systems to Power BI so reports refresh from the data rather than from copy-paste.",
          "Use Python and Zapier to move and prepare the data between systems.",
          "Build an internal credit-report portal and a website with Claude.",
          "Write SOPs so the team can run and repeat the process."
        ],
        "implementation": "Python and Zapier link Zoho Books and the internal portals to Power BI. Claude and ChatGPT support research, documentation and visuals. SOPs document how the team executes the work.",
        "visualNote": "Workflow diagram: data sources → automation layer → processing → reporting.",
        "results": [
          "Reporting time down by about 20%.",
          "Visual-building time down by about 50%.",
          "An internal credit-report portal and a website, built with Claude.",
          "SOPs for team execution."
        ],
        "implications": "Time previously spent compiling numbers can go into reading them and acting on them. Documenting the process as SOPs means the improvement does not depend on one person.",
        "lessons": [
          "Test AI tools on sample data before they touch company data.",
          "Automate the repeated work first; it is where the time is recovered.",
          "Write the process down so it survives the person who built it."
        ]
      }
    },
    {
      "slug": "executive-bi-platform",
      "index": "02",
      "title": "Executive Business Intelligence Platform",
      "org": "Recordent",
      "period": "Feb 2026 – Present",
      "kind": "dashboard",
      "summary": "CRM, ERP and finance data joined into one data model, with a Power BI KPI platform built for CEO decision-making and a seven-page benchmarking dashboard.",
      "tools": [
        "Power BI",
        "Data modelling",
        "CRM",
        "ERP",
        "Finance data",
        "Zoho Analytics"
      ],
      "outcomes": [
        {
          "value": "7",
          "label": "page benchmarking dashboard"
        },
        {
          "value": "3",
          "label": "data sources in one model"
        }
      ],
      "case": {
        "context": "Leadership decisions at Recordent depend on numbers that originate in different systems owned by different teams.",
        "problem": "CRM, ERP and finance data were separate, so there was no single place for the CEO to see the key business metrics together.",
        "constraints": [
          "Three systems with different structures had to be reconciled into one model.",
          "The dashboard had to serve executive decision-making, not analyst exploration.",
          "Confidential company figures are not shown on this site; the preview is synthetic."
        ],
        "approach": [
          "Build a data model joining CRM, ERP and finance data.",
          "Design a Power BI KPI platform around the decisions the CEO makes.",
          "Create a seven-page benchmarking dashboard.",
          "Automate reporting of the important business metrics."
        ],
        "implementation": "A joined data model feeds Power BI. The KPI platform and the seven-page benchmarking dashboard sit on top of it, with key metrics reported automatically.",
        "visualNote": "Illustrative dashboard built with synthetic data. It shows the design approach, not real company numbers.",
        "results": [
          "A data model combining CRM, ERP and finance data.",
          "A Power BI KPI platform for CEO decision-making.",
          "A seven-page benchmarking dashboard.",
          "Automated reporting of key business metrics."
        ],
        "implications": "One model behind one set of KPIs means leadership discussions start from the same numbers. A documented business impact figure is not available for this project, so none is claimed.",
        "lessons": [
          "The data model is the product; the dashboard is its surface.",
          "Design the pages around decisions, not around available data."
        ]
      }
    },
    {
      "slug": "product-analytics-experimentation",
      "index": "03",
      "title": "Product Analytics & Experimentation",
      "org": "Saint Louis University",
      "period": "Mar 2023 – Sep 2024",
      "kind": "experiments",
      "summary": "As the main metrics contact between supply-chain operations and executives, I built KPI frameworks, ran A/B experiments, and modelled demand and capacity.",
      "tools": [
        "SQL",
        "A/B testing",
        "Forecasting",
        "Simulation",
        "KPI frameworks",
        "OKRs"
      ],
      "outcomes": [
        {
          "value": "+22%",
          "label": "fulfilment efficiency"
        },
        {
          "value": "+18%",
          "label": "utilisation"
        },
        {
          "value": "−15%",
          "label": "variable costs"
        },
        {
          "value": "−15%",
          "label": "process drop-offs"
        }
      ],
      "case": {
        "context": "Product Analyst at Saint Louis University, acting as the main metrics contact between supply-chain operations and executives.",
        "problem": "Resource allocation, capacity and process drop-offs needed evidence-based improvement, and executives needed a clear view of the metrics.",
        "constraints": [
          "Operations and executives needed the same metrics explained at different levels of detail.",
          "Changes had to be tested before being recommended."
        ],
        "approach": [
          "Build KPI frameworks and OKRs shared between operations and executives.",
          "Lead A/B experiments on resource-allocation algorithms.",
          "Build demand forecasting and capacity simulation models.",
          "Use SQL funnel, cohort and segmentation analysis to locate drop-offs.",
          "Run retention and churn analysis to find disengagement drivers and recommend product interventions."
        ],
        "implementation": "SQL for funnel, cohort and segmentation analysis; A/B experiments on allocation algorithms; forecasting and simulation models for demand and capacity.",
        "visualNote": "The outcome chart shows documented results. The funnel is an illustrative shape, not project data.",
        "results": [
          "Fulfilment efficiency improved by 22% through allocation experiments.",
          "Utilisation improved by 18% and variable costs fell by 15%.",
          "Process drop-offs reduced by 15% through SQL analysis."
        ],
        "implications": "Testing allocation changes before rolling them out turns opinions into evidence, and shared KPIs keep operations and executives looking at the same picture.",
        "lessons": [
          "Agree the metric with the people who will be judged by it.",
          "Funnel and cohort views show where to look; experiments show what works."
        ]
      }
    },
    {
      "slug": "vendor-operations-analytics",
      "index": "04",
      "title": "Vendor & Operations Analytics",
      "org": "Shadowfax Technologies",
      "period": "Jun 2022 – Jan 2023",
      "kind": "operations",
      "summary": "Managed 45+ vendors, analysed retention and fulfilment failures, and built automated KPI dashboards on top of SAP ERP, dispatch and inventory data.",
      "tools": [
        "SQL",
        "Tableau",
        "SAP ERP",
        "A/B test design",
        "KPI dashboards"
      ],
      "outcomes": [
        {
          "value": "45+",
          "label": "vendors managed"
        },
        {
          "value": "+12%",
          "label": "partner retention"
        }
      ],
      "case": {
        "context": "Senior Lead Analyst, Product Analytics at Shadowfax Technologies, working across vendors, delivery partners and product leadership.",
        "problem": "Fulfilment failures and SLA breaches needed their root causes found, and delivery-partner retention needed to improve.",
        "constraints": [
          "45+ vendors had to be followed up continuously on deliveries, orders and quality checks.",
          "Dispatch, routes and vendor inventory had to be reconciled in SAP ERP."
        ],
        "approach": [
          "Analyse retention cohorts and churn signals, then design interventions.",
          "Run root-cause analysis of fulfilment failures and SLA breaches with SQL and Tableau.",
          "Define A/B test success metrics with Product leadership.",
          "Build automated KPI dashboards.",
          "Select, onboard and train delivery partners and run quality checks on them."
        ],
        "implementation": "SQL and Tableau for root-cause analysis; SAP ERP for dispatch coordination and vendor inventory reconciliation; automated KPI dashboards for ongoing tracking.",
        "visualNote": "Illustrative process flow of the vendor and delivery chain with monitoring points.",
        "results": [
          "Partner retention improved by 12%.",
          "45+ vendors managed on deliveries, orders and QC follow-ups.",
          "Automated KPI dashboards built."
        ],
        "implications": "Finding the cause of an SLA breach is more useful than reporting that it happened, and retention improves when interventions come from cohort evidence.",
        "lessons": [
          "Meeting vendors in person surfaces what dashboards miss.",
          "Define test success metrics before the test starts."
        ]
      }
    },
    {
      "slug": "operational-reporting-mis",
      "index": "05",
      "title": "Operational Reporting & MIS",
      "org": "KCP Industries",
      "period": "Jun 2021 – Dec 2021",
      "kind": "beforeafter",
      "summary": "SQL-based KPI reporting for inventory, warehouse tracking, dispatch and production replaced manual reporting and supported executive month-end planning.",
      "tools": [
        "SQL",
        "KPI reporting",
        "MIS"
      ],
      "outcomes": [
        {
          "value": "−80%",
          "label": "manual reporting"
        },
        {
          "value": "Award",
          "label": "Best Data-Driven Strategy"
        }
      ],
      "case": {
        "context": "Operations Analyst, MIS & Reporting at KCP Industries, supporting executive decisions and month-end planning.",
        "problem": "Inventory, warehouse tracking, dispatch and production reports were produced manually.",
        "constraints": [
          "Four operational areas needed consistent reporting.",
          "Executives relied on the reports for month-end planning."
        ],
        "approach": [
          "Design a SQL KPI reporting architecture.",
          "Cover inventory, warehouse tracking, dispatch and production.",
          "Use the reports to support executive decisions and month-end planning."
        ],
        "implementation": "SQL-based KPI reporting architecture across inventory, warehouse, dispatch and production.",
        "visualNote": "Before and after comparison: manual reporting versus structured, automated reporting.",
        "results": [
          "Manual reporting reduced by 80%.",
          "Recognised with a Best Data-Driven Strategy award for the KPI reporting architecture."
        ],
        "implications": "Structured reporting gives executives consistent numbers at month-end without relying on manual assembly.",
        "lessons": [
          "A clear reporting architecture matters more than any single report."
        ]
      }
    },
    {
      "slug": "agricultural-supply-chain-research",
      "index": "06",
      "title": "Agricultural Supply-Chain Disruption",
      "org": "Independent research",
      "period": "2026",
      "kind": "research",
      "summary": "Sole-authored research building a vulnerability index across 90 country-commodity pairs, with data and code published openly on Zenodo.",
      "tools": [
        "Research design",
        "Vulnerability index",
        "Data analysis",
        "Zenodo"
      ],
      "outcomes": [
        {
          "value": "90",
          "label": "country-commodity pairs"
        },
        {
          "value": "1",
          "label": "sole author · open data & code"
        }
      ],
      "case": {
        "context": "Independent research published in 2026, sole-authored, with data and code on Zenodo (DOI 10.5281/zenodo.22867344).",
        "problem": "Agricultural supply chains can be disrupted, and exposure differs by country and commodity.",
        "constraints": [
          "Findings on this page are limited to what the published work supports.",
          "The matrix shown is illustrative and does not reproduce real results."
        ],
        "approach": [
          "Define a vulnerability index.",
          "Apply it across 90 country-commodity pairs.",
          "Publish data and code so others can reproduce the work."
        ],
        "implementation": "Data and code are published on Zenodo. See the DOI for the full methodology and results.",
        "visualNote": "Illustrative matrix only. Refer to the Zenodo record for actual findings.",
        "results": [
          "A vulnerability index covering 90 country-commodity pairs.",
          "Data and code published on Zenodo."
        ],
        "implications": "Open data and code let others check, reuse and extend the index.",
        "lessons": [
          "Publishing the data and code is part of the work, not an afterthought."
        ]
      }
    },
    {
      "slug": "europe-in-motion",
      "index": "07",
      "title": "Europe in Motion",
      "org": "Personal project",
      "period": "Oct 2026",
      "kind": "aviation",
      "personal": true,
      "summary": "A 20-slide data story on how traffic recovery, delays, flight efficiency and emissions interact across the EUROCONTROL network, from 2014 to September 2026.",
      "tools": [
        "EUROCONTROL PRU open data",
        "Time-series analysis",
        "Maps & chart design",
        "Data storytelling"
      ],
      "outcomes": [
        {
          "value": "+4.4%",
          "label": "flight CO₂ vs 2019, with flat traffic"
        },
        {
          "value": "36%",
          "label": "of en-route delay in French airspace"
        }
      ],
      "gallery": [
        {
          "src": "assets/img/fig-eim-A1.png",
          "fig": "A1",
          "caption": "Istanbul is Europe’s busiest airport; Spain its busiest State"
        },
        {
          "src": "assets/img/fig-eim-A2.png",
          "fig": "A2",
          "caption": "Traffic fell 90% in April 2020 and only matched 2019 again in April 2025"
        },
        {
          "src": "assets/img/fig-eim-A3.png",
          "fig": "A3",
          "caption": "July is the busiest month in 6 of 8 years"
        },
        {
          "src": "assets/img/fig-eim-B1.png",
          "fig": "B1",
          "caption": "Delay peaks every summer, in 11 of 12 full years"
        },
        {
          "src": "assets/img/fig-eim-B2.png",
          "fig": "B2",
          "caption": "Capacity and staffing cause most delay, not the weather"
        },
        {
          "src": "assets/img/fig-eim-B3.png",
          "fig": "B3",
          "caption": "France’s airspace generates 6.64M minutes of en-route delay"
        },
        {
          "src": "assets/img/fig-eim-C1.png",
          "fig": "C1",
          "caption": "Flown tracks run 3.10% longer than achieved routes, above 2019 since 2022"
        },
        {
          "src": "assets/img/fig-eim-C3.png",
          "fig": "C3",
          "caption": "Athens has the worst arrival delay; London’s airports the longest taxi-out"
        },
        {
          "src": "assets/img/fig-eim-D1.png",
          "fig": "D1",
          "caption": "Flights are level with 2019; flight CO₂ is 4.4% higher"
        },
        {
          "src": "assets/img/fig-eim-D3.png",
          "fig": "D3",
          "caption": "Busy is not the same as delayed"
        }
      ],
      "case": {
        "context": "A personal analysis, built on EUROCONTROL Performance Review Unit open data (release 14 Oct 2026) covering about 375 airports in 42 States, from January 2014 to September 2026.",
        "problem": "Traffic is back. Did everything else come back with it? The project asks whether more flights mean more delay, longer routes and more CO₂.",
        "constraints": [
          "Delay figures are ATFM delay only, not total flight lateness, and arrival delay has no pre-COVID data.",
          "The dataset holds no origin–destination routes, so network arcs are illustrative.",
          "Rankings are top-N lists: an entity missing from a list is unpublished, not zero.",
          "Flights and CO₂ are separate series that may not cover identical flights; 2026 is partial (Jan–Sep)."
        ],
        "approach": [
          "Frame four lenses: traffic and recovery, delay, flight efficiency, and climate.",
          "Chart each lens over time, then by State and by airport, using maps, heatmaps and index charts.",
          "Compare 2025 with 2019 on a common index (2019 = 100) to show what recovered and what did not.",
          "State every limitation on the slide, and describe links as associations, not causes."
        ],
        "implementation": "Six EUROCONTROL series (flights, en-route delay and its causes, extra distance flown, airport ground metrics, arrival delay and slot adherence, flight CO₂) were combined into 20 slides of custom charts and maps. Country-level entities only were used for en-route figures, to avoid double counting.",
        "visualNote": "Figures below are from the deck itself. Airport map positions are approximate reference coordinates; arcs are illustrative.",
        "results": [
          "Flights reached 17.63M in 2025, level with 2019 (+0.04%), after a 90% collapse in April 2020.",
          "En-route delay fell 17.9% to 18.39M minutes, but peaks every summer; capacity and staffing drive 58% of it.",
          "French airspace alone accounts for 36% of 2025 en-route delay minutes.",
          "Extra distance flown is 3.10%, above the 2.87% of 2019 for four straight years.",
          "Flight CO₂ reached 220 Mt in 2025, +4.4% on 2019 with the same number of flights.",
          "7 of the 10 most-delayed airports are not among the 15 busiest."
        ],
        "implications": "Traffic came back; efficiency did not fully follow. The open operational question for 2026 is whether summer capacity can keep pace with traffic that now exceeds 2019 (Jan–Sep 2026 is +1.4% on the same months of 2019).",
        "lessons": [
          "Busy is not the same as delayed: volume and pressure are different things.",
          "Say what the data cannot show; the limits are part of the story.",
          "An association between busy months and delay is not a cause, because busy months are also summer months."
        ]
      }
    },
    {
      "slug": "india-flight-fares",
      "index": "08",
      "title": "Why Indian Flight Fares Vary",
      "org": "Personal project",
      "period": "Nov 2026",
      "kind": "fares",
      "personal": true,
      "summary": "Two Tableau dashboards on 300,259 domestic flight fares listed on EaseMyTrip: how booking window, departure day, time of day, journey length and airline move the price you pay.",
      "tools": [
        "Tableau Public",
        "Python (pandas)",
        "Data cleaning",
        "Data storytelling"
      ],
      "outcomes": [
        {
          "value": "2.3×",
          "label": "Economy fare booked 1–3 days out vs 15–21 days"
        },
        {
          "value": "+11%",
          "label": "Fri–Sun fares vs Tue–Thu"
        }
      ],
      "gallery": [
        {
          "src": "assets/img/fig-fares-A1.jpg",
          "fig": "A1",
          "caption": "Dashboard 1: what drives the fare — booking window, departure time, weekday and journey length"
        },
        {
          "src": "assets/img/fig-fares-A2.jpg",
          "fig": "A2",
          "caption": "Dashboard 2: who sells the seats, which routes cost most, and what Business adds"
        }
      ],
      "case": {
        "context": "A personal analysis of 300,259 cleaned domestic flight fares from EaseMyTrip (public Kaggle dataset, a six-week snapshot covering six airlines and six metros), built to answer a traveller’s question: why does the same trip cost so differently?",
        "problem": "Which factors visibly move an Indian domestic fare, by how much, and which are only associated with price rather than causing it?",
        "constraints": [
          "The data is a single six-week snapshot (Feb–Mar 2022), so seasonality and festival peaks are not covered.",
          "Figures are listed prices, not the fares passengers finally paid.",
          "Stops and journey length are entangled: itineraries with more stops are also much longer, so each effect is an association, not a cause.",
          "Economy and Business are never mixed in a comparison; Business is analysed on its own."
        ],
        "approach": [
          "Clean and standardise the raw files in Python: one row per fare, consistent airline, class, stops and time-band fields.",
          "Compare average Economy fare across each factor in turn, always against a like-for-like baseline.",
          "Design two one-screen Tableau dashboards, one for price drivers and one for market structure, with a shared Class filter.",
          "Use a single airline colour palette across every chart so a reader can follow an airline from view to view."
        ],
        "implementation": "The raw Economy and Business files were merged and cleaned with a documented pandas script (published in the project repository), then visualised in Tableau Public with calculated fields for booking-window bands, weekday groups and Business-to-Economy multiples.",
        "visualNote": "Both images are the published Tableau dashboards. Source data: Kaggle “Flight Price Prediction” (EaseMyTrip).",
        "results": [
          "Booking 1–3 days ahead costs about 2.3× a booking made 15–21 days ahead (₹13.8K vs ₹6K, Economy).",
          "Last-minute multiples differ by airline: IndiGo reaches 3.2× and AirAsia 3.1×.",
          "Fri–Sun flights average about 11% above Tue–Thu; Tue–Thu is about 10% cheaper.",
          "Midnight departures average ₹3.9K against ₹7.8K for 10–11 am.",
          "Journeys over 25 hours average ₹8.47K against ₹4.01K for three hours or less.",
          "Vistara and Air India operate 56% of the flights; Business costs roughly 6–7× Economy on the same airline."
        ],
        "implications": "For a traveller the cheapest levers are the booking date and the weekday, not the airline. For a pricing or revenue team, the steep last-minute curve and the weekday pattern are where fare rules matter most.",
        "lessons": [
          "Compare like with like: split by class before comparing any fare.",
          "More stops go with higher fares, but longer journeys explain much of that, so say association, not cause.",
          "One consistent colour per airline across every chart makes a dashboard readable at a glance."
        ]
      }
    }
  ],
  "publication": {
    "title": "Indian SME Receivables",
    "note": "Lead author for Recordent. I wrote the book and managed the editing team, and it was published to market."
  },
  "zenodo": "https://doi.org/10.5281/zenodo.22867344",
  "capabilities": [
    {
      "group": "AI & automation",
      "tools": [
        "Claude",
        "ChatGPT",
        "Python",
        "Zapier",
        "AI-assisted workflows",
        "No-code / low-code"
      ],
      "solves": "Automate repetitive reporting"
    },
    {
      "group": "Business intelligence",
      "tools": [
        "Power BI",
        "SQL",
        "Excel",
        "Tableau",
        "Zoho Analytics",
        "Data modelling",
        "KPI dashboards",
        "Forecasting"
      ],
      "solves": "Turn fragmented data into dashboards"
    },
    {
      "group": "Business operations",
      "tools": [
        "Process improvement",
        "Root-cause analysis",
        "SOPs",
        "OKRs",
        "Action tracking",
        "Vendor management",
        "Cross-functional coordination",
        "Investor decks",
        "Founder pitches"
      ],
      "solves": "Identify bottlenecks and coordinate teams"
    },
    {
      "group": "Product & business analytics",
      "tools": [
        "Funnel analysis",
        "Cohort analysis",
        "Segmentation",
        "A/B testing",
        "Retention analysis",
        "Demand forecasting",
        "Financial modelling"
      ],
      "solves": "Translate analysis into recommendations"
    }
  ],
  "experience": [
    {
      "role": "General Manager, Founder's Office",
      "org": "Recordent",
      "when": "Feb 2026 – Present",
      "points": [
        "Connected Zoho Books and internal portals to Power BI with Python and Zapier; reporting time down ≈20%.",
        "Lead a team of 5 and set OKRs for all 38 employees; cut vendor spend by ≈13%."
      ]
    },
    {
      "role": "Data Analyst Intern",
      "org": "DataPent Inc.",
      "when": "Feb 2025 – Sep 2025",
      "points": [
        "Analysed operational data and worked with business and IT teams on reporting and decision support."
      ]
    },
    {
      "role": "Product Analyst",
      "org": "Saint Louis University",
      "when": "Mar 2023 – Sep 2024",
      "points": [
        "Improved fulfilment efficiency by 22% through A/B experiments on resource-allocation algorithms.",
        "Built forecasting and capacity simulation models: +18% utilisation, −15% variable costs."
      ]
    },
    {
      "role": "Senior Lead Analyst, Product Analytics",
      "org": "Shadowfax Technologies",
      "when": "Jun 2022 – Jan 2023",
      "points": [
        "Managed 45+ vendors and improved partner retention by 12%.",
        "Root-caused fulfilment failures and SLA breaches with SQL and Tableau."
      ]
    },
    {
      "role": "Operations Analyst, MIS & Reporting",
      "org": "KCP Industries",
      "when": "Jun 2021 – Dec 2021",
      "points": [
        "Cut manual reporting by 80% with SQL KPI reporting.",
        "Received a Best Data-Driven Strategy award."
      ]
    }
  ],
  "education": [
    {
      "degree": "MS, Analytics",
      "school": "Saint Louis University",
      "when": "Dec 2024",
      "note": "GPA 3.50 / 4.00"
    },
    {
      "degree": "BBA, Aviation Operations",
      "school": "University of Petroleum and Energy Studies",
      "when": "2019 – 2022",
      "note": ""
    }
  ],
  "results": [
    [
      "−80%",
      "manual reporting · KCP"
    ],
    [
      "+22%",
      "fulfilment efficiency"
    ],
    [
      "45+",
      "vendors managed"
    ],
    [
      "₹10 Cr+",
      "client accounts"
    ],
    [
      "38",
      "employees on my OKRs"
    ],
    [
      "+12%",
      "partner retention"
    ],
    [
      "≈50%",
      "less visual-building time"
    ],
    [
      "90",
      "country-commodity pairs"
    ]
  ]
};
