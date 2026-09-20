/* ══════════════════════════════════════════════
   WHAT IF? — script.js
   Complete logic: scenarios, graph, animations,
   sliders, detail panel, custom scenarios
   ══════════════════════════════════════════════ */

'use strict';


/* ─────────────────────────────────────────
   SCENARIO DATA
   Each scenario has:
   - id, icon, title, preview  (for the card)
   - nodes: array of graph nodes
   - assumptions: array of sliders that affect nodes
   ───────────────────────────────────────── */
const SCENARIOS = [
  {
    id: 'transport',
    icon: '🚍',
    title: 'Public transport became free',
    preview: 'What happens when the cost barrier to buses and trains disappears?',
    nodes: [
      {
        id: 'root', label: 'Public Transport\nFREE', icon: '🚍', change: '→', dir: 'neutral',
        depth: 0,
        detail: {
          why: 'Removing fares eliminates the cost barrier that prevents many people from using buses, trains, and trams.',
          positive: ['Equal mobility for low-income groups', 'Reduces pressure on road infrastructure', 'Potential long-term urban planning benefits'],
          tradeoff: ['Requires significant government subsidy', 'Funding must come from taxes or reallocated budgets'],
          assumption: 'Assumes service quality and frequency remain the same or improve.'
        }
      },
      {
        id: 'ridership', label: 'Ridership', icon: '📈', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'When there is no fare to pay, more people are willing to try or switch to public transport.',
          positive: ['Reduced social inequality in mobility', 'More passengers using existing infrastructure'],
          tradeoff: ['Overcrowding at peak hours', 'Existing infrastructure may be insufficient'],
          assumption: 'Higher demand must be matched by increased vehicle frequency.'
        }
      },
      {
        id: 'caruse', label: 'Car Use', icon: '🚗', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Some car users switch to free public transport, especially for commuting.',
          positive: ['Less traffic congestion', 'Reduced parking demand in city centres'],
          tradeoff: ['Many people still prefer cars for comfort and convenience', 'Effect may be smaller in car-dependent suburbs'],
          assumption: 'Effect is larger where public transport routes are well-connected.'
        }
      },
      {
        id: 'busdemand', label: 'Bus & Train\nDemand', icon: '🚇', change: '↑', dir: 'up',
        depth: 2, parentId: 'ridership',
        detail: {
          why: 'More passengers means more journeys are taken, straining existing capacity.',
          positive: ['Operators can justify expanding fleet size', 'Governments may invest more in transit'],
          tradeoff: ['Short-term overcrowding is likely', 'Governments must fund service expansion'],
          assumption: 'Assumes governments respond to demand with increased service.'
        }
      },
      {
        id: 'fueluse', label: 'Fuel\nConsumption', icon: '⛽', change: '↓', dir: 'down',
        depth: 2, parentId: 'caruse',
        detail: {
          why: 'Fewer cars on the road means less petrol and diesel is burned collectively.',
          positive: ['Reduced fuel import costs nationally', 'Less air pollution from exhaust'],
          tradeoff: ['Total fuel savings depend on how many people actually switch'],
          assumption: 'Buses and trains run on electricity or diesel — their fuel use also matters.'
        }
      },
      {
        id: 'co2', label: 'CO₂ Emissions', icon: '🌿', change: '↓', dir: 'down',
        depth: 3, parentId: 'fueluse',
        detail: {
          why: 'Less private car use and fuel burning leads to lower carbon dioxide emissions over time.',
          positive: ['Contribution to climate goals', 'Cleaner urban air quality'],
          tradeoff: ['Impact depends on energy source of public transport', 'Diesel buses may not be significantly cleaner'],
          assumption: 'Maximum benefit requires electric public transport on renewable energy.'
        }
      },
    ],
    assumptions: [
      {
        id: 'capacity',
        label: 'Transport Capacity',
        min: 'Low', max: 'High',
        defaultVal: 40,
        affectedNodes: ['ridership', 'busdemand'],
        description: 'Higher capacity = fewer overcrowding issues, ridership effect is stronger.'
      },
      {
        id: 'coverage',
        label: 'Route Coverage',
        min: 'Sparse', max: 'Wide',
        defaultVal: 55,
        affectedNodes: ['caruse', 'fueluse'],
        description: 'Better route coverage = more people can switch from cars.'
      }
    ]
  },

  {
    id: 'trees',
    icon: '🌳',
    title: 'A city planted 1 million trees',
    preview: 'Urban reforestation at massive scale — what ripples outward?',
    nodes: [
      {
        id: 'root', label: '1 Million\nTrees Planted', icon: '🌳', change: '→', dir: 'neutral',
        depth: 0,
        detail: {
          why: 'Large-scale urban tree planting is a strategy used by cities worldwide to address heat, air quality, and mental health.',
          positive: ['Immediate green space for residents', 'Long-term ecosystem benefit'],
          tradeoff: ['Requires land, water, and maintenance funding'],
          assumption: 'Trees are appropriate species for the local climate and soil.'
        }
      },
      {
        id: 'airquality', label: 'Air Quality', icon: '💨', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Trees absorb carbon dioxide and some pollutants, and release oxygen.',
          positive: ['Better breathing for residents', 'Reduced respiratory illness rates over time'],
          tradeoff: ['Effect is gradual — young trees have limited impact', 'Some trees release pollen causing allergies'],
          assumption: 'Trees reach meaningful size within 5–10 years.'
        }
      },
      {
        id: 'heatisland', label: 'Urban Heat\nIsland', icon: '🌡️', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Tree canopies shade streets and buildings, and release water vapour that cools the air.',
          positive: ['Lower summer temperatures in the city', 'Less AC use in nearby buildings'],
          tradeoff: ['Cooling effect is strongest where trees are densest'],
          assumption: 'Trees are distributed across the city, not concentrated in one area.'
        }
      },
      {
        id: 'biodiversity', label: 'Biodiversity', icon: '🐦', change: '↑', dir: 'up',
        depth: 2, parentId: 'airquality',
        detail: {
          why: 'Trees create habitats for birds, insects, and small animals that were displaced by urban development.',
          positive: ['Richer local ecosystem', 'Pollinator support benefits urban gardens'],
          tradeoff: ['Non-native species may crowd out local wildlife'],
          assumption: 'Native tree species are prioritised in planting.'
        }
      },
      {
        id: 'energyuse', label: 'Building\nEnergy Use', icon: '⚡', change: '↓', dir: 'down',
        depth: 2, parentId: 'heatisland',
        detail: {
          why: 'Shading from trees reduces the heat entering buildings, so less air conditioning is needed.',
          positive: ['Lower electricity bills for residents', 'Reduced peak energy demand on the grid'],
          tradeoff: ['Trees near buildings can occasionally block solar panels'],
          assumption: 'Trees are planted strategically near buildings and roads.'
        }
      },
      {
        id: 'wellbeing', label: 'Mental\nWellbeing', icon: '🧠', change: '↑', dir: 'up',
        depth: 3, parentId: 'biodiversity',
        detail: {
          why: 'Research consistently links access to green spaces with lower stress, anxiety, and depression rates.',
          positive: ['Improved quality of life for urban residents', 'More walkable, pleasant neighbourhoods'],
          tradeoff: ['Benefits are unequal if trees are concentrated in wealthier areas'],
          assumption: 'Tree planting is distributed equitably across the city.'
        }
      }
    ],
    assumptions: [
      {
        id: 'maintenance',
        label: 'Maintenance Budget',
        min: 'Minimal', max: 'Well-funded',
        defaultVal: 50,
        affectedNodes: ['airquality', 'biodiversity', 'wellbeing'],
        description: 'Higher maintenance means more trees survive to maturity.'
      },
      {
        id: 'species',
        label: 'Native Species %',
        min: 'Low', max: 'High',
        defaultVal: 60,
        affectedNodes: ['biodiversity', 'heatisland'],
        description: 'Native species support local wildlife better.'
      }
    ]
  },

  {
    id: 'water',
    icon: '💧',
    title: 'Water supply dropped by 30%',
    preview: 'A sudden and significant fall in available freshwater.',
    nodes: [
      {
        id: 'root', label: 'Water Supply\nDrops 30%', icon: '💧', change: '↓', dir: 'down',
        depth: 0,
        detail: {
          why: 'Water scarcity can happen due to drought, population growth, aquifer depletion, or climate change.',
          positive: ['Heightened awareness often drives long-term conservation policy'],
          tradeoff: ['Immediate risk to health, agriculture, and daily life'],
          assumption: 'Drop is region-wide, not isolated to a single source.'
        }
      },
      {
        id: 'agriculture', label: 'Agriculture\nOutput', icon: '🌾', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Farms depend heavily on irrigation. Less water means reduced crop yields.',
          positive: ['Encourages transition to drought-resistant crops'],
          tradeoff: ['Food prices may rise', 'Farmers face major income losses'],
          assumption: 'Irrigation-dependent crops are most affected.'
        }
      },
      {
        id: 'domestic', label: 'Household\nWater Use', icon: '🏠', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Governments introduce rationing, and households must reduce daily usage.',
          positive: ['Drives long-term conservation habits'],
          tradeoff: ['Hygiene and sanitation risks if limits are too severe', 'Disproportionate impact on low-income families'],
          assumption: 'Rationing is enforced with some equity measures.'
        }
      },
      {
        id: 'foodprice', label: 'Food Prices', icon: '📦', change: '↑', dir: 'up',
        depth: 2, parentId: 'agriculture',
        detail: {
          why: 'Lower supply of crops drives up food prices in markets.',
          positive: ['Signals the need for supply chain diversification'],
          tradeoff: ['Hardest impact felt by low-income households', 'Inflation risk spreads to other sectors'],
          assumption: 'Food imports may soften the price rise if available.'
        }
      },
      {
        id: 'conservation', label: 'Conservation\nBehaviour', icon: '♻️', change: '↑', dir: 'up',
        depth: 2, parentId: 'domestic',
        detail: {
          why: 'When water is scarce and possibly expensive, people adopt water-saving habits.',
          positive: ['Long-term reduction in water waste', 'Faster adoption of efficient appliances'],
          tradeoff: ['Behaviour change is slow and uneven', 'Often requires government incentives to accelerate'],
          assumption: 'Assumes public communication and education campaigns are active.'
        }
      },
      {
        id: 'policy', label: 'Water Policy\nReforms', icon: '📋', change: '↑', dir: 'up',
        depth: 3, parentId: 'conservation',
        detail: {
          why: 'Crisis often prompts governments to implement long-needed water management reforms.',
          positive: ['Investment in desalination, recycling, and infrastructure', 'International cooperation on shared water sources'],
          tradeoff: ['Policy reform takes time', 'Political will may be inconsistent'],
          assumption: 'Democratic pressure from affected populations drives reform.'
        }
      }
    ],
    assumptions: [
      {
        id: 'severity',
        label: 'Duration of Shortage',
        min: 'Temporary', max: 'Long-term',
        defaultVal: 45,
        affectedNodes: ['foodprice', 'agriculture'],
        description: 'Longer shortage increases food price impact.'
      },
      {
        id: 'response',
        label: 'Government Response',
        min: 'Weak', max: 'Strong',
        defaultVal: 50,
        affectedNodes: ['policy', 'conservation'],
        description: 'Stronger government action speeds up reform and conservation.'
      }
    ]
  },

  {
    id: 'savings',
    icon: '💰',
    title: 'I saved ₹100 every day',
    preview: 'Small daily savings, compounded over time — where does it lead?',
    nodes: [
      {
        id: 'root', label: 'Save ₹100\nEvery Day', icon: '💰', change: '→', dir: 'neutral',
        depth: 0,
        detail: {
          why: '₹100/day is ₹3,000/month and ₹36,500/year — a meaningful amount for many households.',
          positive: ['Builds a savings habit', 'Provides financial security over time'],
          tradeoff: ['Requires consistent discipline', 'Opportunity cost of not spending'],
          assumption: 'Money is saved consistently, not withdrawn prematurely.'
        }
      },
      {
        id: 'emergency', label: 'Emergency\nFund Grows', icon: '🛡️', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'An emergency fund covers unexpected expenses like medical bills or job loss without taking on debt.',
          positive: ['Reduced financial stress', 'Avoids high-interest debt during emergencies'],
          tradeoff: ['Money sitting in a low-interest account may lose value to inflation'],
          assumption: 'Fund is kept in a separate account to avoid spending it casually.'
        }
      },
      {
        id: 'investment', label: 'Investment\nOpportunity', icon: '📈', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Once a base is saved, the money can be invested in instruments like mutual funds or fixed deposits.',
          positive: ['Compounding returns over time', 'Path to long-term wealth building'],
          tradeoff: ['Investments carry risk', 'Requires financial literacy to choose wisely'],
          assumption: 'Savings are moved into investment vehicles after a buffer is established.'
        }
      },
      {
        id: 'compounding', label: 'Compounding\nReturns', icon: '🔁', change: '↑', dir: 'up',
        depth: 2, parentId: 'investment',
        detail: {
          why: 'Returns earn returns — at 10% annual return, ₹36,500/year becomes roughly ₹6–7 lakhs in 10 years.',
          positive: ['Wealth grows without extra effort', 'Time is the most important variable'],
          tradeoff: ['Market risk can reduce returns', 'Not guaranteed — depends on instruments chosen'],
          assumption: 'Moderate annual return assumed. Past performance does not guarantee future results.'
        }
      },
      {
        id: 'stress', label: 'Financial\nStress', icon: '😌', change: '↓', dir: 'down',
        depth: 2, parentId: 'emergency',
        detail: {
          why: 'Having savings removes the anxiety of living paycheck-to-paycheck.',
          positive: ['Better mental health', 'More confidence in making life decisions'],
          tradeoff: ['Saving requires sacrificing immediate wants, which itself causes short-term stress'],
          assumption: 'Assumes savings level is meaningful relative to income.'
        }
      },
      {
        id: 'goals', label: 'Life Goals\nUnlocked', icon: '🎯', change: '↑', dir: 'up',
        depth: 3, parentId: 'compounding',
        detail: {
          why: 'Over years, accumulated savings enable big milestones: higher education, a home, a business.',
          positive: ['Greater autonomy and life choices', 'Reduced dependency on loans'],
          tradeoff: ['Goals require sustained effort across many years'],
          assumption: 'Savings are protected from inflation by appropriate investment.'
        }
      }
    ],
    assumptions: [
      {
        id: 'consistency',
        label: 'Consistency',
        min: 'Occasional', max: 'Daily',
        defaultVal: 70,
        affectedNodes: ['emergency', 'compounding'],
        description: 'Daily saving creates significantly larger results than occasional saving.'
      },
      {
        id: 'invested',
        label: 'Invested vs Stored',
        min: 'Cash only', max: 'Invested',
        defaultVal: 55,
        affectedNodes: ['investment', 'goals'],
        description: 'Invested savings grow far faster than cash kept at home.'
      }
    ]
  },

  {
    id: 'smartphones',
    icon: '📱',
    title: 'Schools banned smartphones',
    preview: 'Every phone locked away from 8 AM to 3 PM — what changes?',
    nodes: [
      {
        id: 'root', label: 'Schools Ban\nSmartphones', icon: '📱', change: '→', dir: 'neutral',
        depth: 0,
        detail: {
          why: 'Numerous countries including France and parts of the UK have already implemented school smartphone bans.',
          positive: ['Addresses known distraction and cyberbullying issues'],
          tradeoff: ['Removes a safety communication tool from students'],
          assumption: 'Ban applies during school hours. Students can use phones before and after.'
        }
      },
      {
        id: 'focus', label: 'Classroom\nFocus', icon: '🎯', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Research shows that the mere presence of a smartphone reduces cognitive capacity, even when not actively used.',
          positive: ['Students absorb more during lessons', 'Teachers spend less time managing distraction'],
          tradeoff: ['Students who used phones as learning tools may be disadvantaged initially'],
          assumption: 'Teaching quality remains constant or improves in the calmer environment.'
        }
      },
      {
        id: 'socialising', label: 'Face-to-Face\nSocialising', icon: '🧑‍🤝‍🧑', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Without phones during breaks, students are more likely to talk, play, and interact in person.',
          positive: ['Stronger peer relationships', 'Better social skill development'],
          tradeoff: ['Some students use phones to manage social anxiety — ban may increase their stress'],
          assumption: 'School provides safe, engaging break-time alternatives.'
        }
      },
      {
        id: 'grades', label: 'Academic\nPerformance', icon: '📚', change: '↑', dir: 'up',
        depth: 2, parentId: 'focus',
        detail: {
          why: 'Higher focus during class has been linked to better retention and test performance in multiple studies.',
          positive: ['Improvement most notable in previously distracted students', 'Teachers can teach more content per lesson'],
          tradeoff: ['Students accustomed to digital learning may need adjustment time'],
          assumption: 'Benefits are stronger for younger students and those with lower initial engagement.'
        }
      },
      {
        id: 'cyberbullying', label: 'Cyberbullying\nDuring School', icon: '🛡️', change: '↓', dir: 'down',
        depth: 2, parentId: 'socialising',
        detail: {
          why: 'Many cyberbullying incidents are initiated during school hours. Removing phones removes the tool.',
          positive: ['Safer school environment', 'Reduced anxiety for vulnerable students'],
          tradeoff: ['Bullying may shift to other forms', 'Evening and weekend bullying unaffected'],
          assumption: 'Online bullying after school hours is addressed separately.'
        }
      },
      {
        id: 'digital', label: 'Digital Literacy\nTime', icon: '💻', change: '↓', dir: 'down',
        depth: 3, parentId: 'grades',
        detail: {
          why: 'Less unstructured phone time may reduce organic digital skill-building.',
          positive: ['Schools can redirect digital time toward purposeful tech education'],
          tradeoff: ['Digital skills gap may emerge if schools do not compensate', 'Students from low-tech homes affected more'],
          assumption: 'Schools proactively include structured digital literacy in the curriculum.'
        }
      }
    ],
    assumptions: [
      {
        id: 'enforcement',
        label: 'Enforcement Strictness',
        min: 'Lenient', max: 'Strict',
        defaultVal: 60,
        affectedNodes: ['focus', 'cyberbullying'],
        description: 'Stricter enforcement leads to stronger effects on focus and bullying.'
      },
      {
        id: 'schoolsupport',
        label: 'School Support Activities',
        min: 'Minimal', max: 'Rich',
        defaultVal: 50,
        affectedNodes: ['socialising', 'grades'],
        description: 'More engaging break activities increase the social and academic benefit.'
      }
    ]
  },

  {
    id: 'electricity',
    icon: '⚡',
    title: 'Electricity became 50% cheaper',
    preview: 'Affordable electricity reaches homes and businesses overnight.',
    nodes: [
      {
        id: 'root', label: 'Electricity\n50% Cheaper', icon: '⚡', change: '↓', dir: 'down',
        depth: 0,
        detail: {
          why: 'A major drop in electricity prices could come from renewable energy scaling, policy subsidies, or grid improvements.',
          positive: ['Lowers cost of living and production across the economy'],
          tradeoff: ['Utilities may reduce investment if revenue drops', 'Source matters — cheap coal energy would harm the environment'],
          assumption: 'Price drop is driven by renewables, not fossil fuels.'
        }
      },
      {
        id: 'householdbills', label: 'Household\nBills', icon: '🏠', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Electricity is a major household expense. A 50% cut has an immediate effect on disposable income.',
          positive: ['More money available for food, education, savings', 'Biggest relief for low-income families'],
          tradeoff: ['Savings may be offset if people simply use more electricity'],
          assumption: 'Assumes similar usage patterns post-price-drop.'
        }
      },
      {
        id: 'manufacturing', label: 'Manufacturing\nCosts', icon: '🏭', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Industry is a massive electricity consumer. Cheaper energy directly reduces production costs.',
          positive: ['Domestic products become more price-competitive', 'Encourages new factories and jobs'],
          tradeoff: ['Can lead to over-production and resource waste if unchecked'],
          assumption: 'Industry passes savings to consumers rather than purely to profits.'
        }
      },
      {
        id: 'evadoption', label: 'EV Adoption', icon: '🚗', change: '↑', dir: 'up',
        depth: 2, parentId: 'householdbills',
        detail: {
          why: 'Charging an EV becomes much cheaper, improving the financial case for switching from petrol.',
          positive: ['Faster transition away from fossil fuels', 'Reduces urban air pollution'],
          tradeoff: ['EV upfront cost remains high', 'Grid must handle increased charging load'],
          assumption: 'Charging infrastructure keeps pace with EV growth.'
        }
      },
      {
        id: 'jobs', label: 'Industrial\nJobs', icon: '👷', change: '↑', dir: 'up',
        depth: 2, parentId: 'manufacturing',
        detail: {
          why: 'Lower production costs make domestic manufacturing more viable, potentially attracting investment.',
          positive: ['New factories and supply chains', 'Wage growth in industrial sectors'],
          tradeoff: ['Automation may absorb gains rather than creating jobs'],
          assumption: 'Investment is directed to labour-intensive sectors.'
        }
      },
      {
        id: 'renewables', label: 'Renewables\nExpansion', icon: '☀️', change: '↑', dir: 'up',
        depth: 3, parentId: 'evadoption',
        detail: {
          why: 'If cheap electricity comes from renewables, scale effects further drive costs down in a positive loop.',
          positive: ['Accelerates global clean energy transition', 'Reduces long-term energy price volatility'],
          tradeoff: ['Grid stability challenges from intermittent renewable sources', 'Storage technology must keep pace'],
          assumption: 'Investment in grid storage and smart infrastructure accompanies expansion.'
        }
      }
    ],
    assumptions: [
      {
        id: 'source',
        label: 'Energy Source',
        min: 'Fossil Fuels', max: 'Renewables',
        defaultVal: 65,
        affectedNodes: ['renewables', 'evadoption'],
        description: 'Renewables produce a cleaner and more sustainable price drop.'
      },
      {
        id: 'infrastructure',
        label: 'Grid Infrastructure',
        min: 'Outdated', max: 'Modern',
        defaultVal: 55,
        affectedNodes: ['manufacturing', 'jobs'],
        description: 'A modern grid allows industries to fully capitalise on cheap power.'
      }
    ]
  },

  {
    id: 'tuition',
    icon: '🎓',
    title: 'College tuition increased by 20%',
    preview: 'A steep hike in university fees — who is affected and how?',
    nodes: [
      {
        id: 'root', label: 'Tuition Fees\n+20%', icon: '🎓', change: '↑', dir: 'down',
        depth: 0,
        detail: {
          why: 'Rising tuition can reflect increased operational costs, government funding cuts, or market-driven pricing.',
          positive: ['May fund better facilities and faculty if invested well'],
          tradeoff: ['Raises the barrier to higher education', 'Increases student debt burden'],
          assumption: 'The increase is applied uniformly without expanded scholarships.'
        }
      },
      {
        id: 'enrollment', label: 'Enrollment', icon: '👩‍🎓', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'When cost rises, some students — especially from lower-income families — choose not to enroll.',
          positive: ['Drives interest in vocational and skill-based alternatives'],
          tradeoff: ['Widening access gap between rich and poor students', 'Long-term reduction in educated workforce'],
          assumption: 'Financial aid does not fully offset the increase for most students.'
        }
      },
      {
        id: 'debt', label: 'Student Debt', icon: '📉', change: '↑', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Students who do enroll take on larger loans to cover the higher cost.',
          positive: ['Pressure may push institutions to show demonstrable return on investment'],
          tradeoff: ['Graduates start careers with heavier financial burdens', 'Limits career risk-taking and entrepreneurship'],
          assumption: 'Loan availability increases to match the higher tuition, deepening debt.'
        }
      },
      {
        id: 'alternatives', label: 'Alternative\nEducation', icon: '🖥️', change: '↑', dir: 'up',
        depth: 2, parentId: 'enrollment',
        detail: {
          why: 'Students priced out of traditional colleges turn to online courses, bootcamps, and apprenticeships.',
          positive: ['Accelerates the legitimacy of non-traditional credentials', 'Faster skill-to-job pathways in some fields'],
          tradeoff: ['Alternative routes are not accepted by all employers', 'Social status perception still favours degrees'],
          assumption: 'Employers gradually shift to skills-based hiring over the longer term.'
        }
      },
      {
        id: 'delayedlife', label: 'Delayed Life\nMilestones', icon: '⏳', change: '→', dir: 'down',
        depth: 2, parentId: 'debt',
        detail: {
          why: 'High debt delays major life decisions — home ownership, marriage, starting a family — for many graduates.',
          positive: ['Later life milestones sometimes correlate with greater financial readiness'],
          tradeoff: ['Psychological burden of debt affects wellbeing and spending', 'Demographic effects compound over a generation'],
          assumption: 'Debt repayment takes 10+ years for many graduates.'
        }
      },
      {
        id: 'braindrain', label: 'Brain Drain\nRisk', icon: '✈️', change: '↑', dir: 'down',
        depth: 3, parentId: 'alternatives',
        detail: {
          why: 'Talented students may choose cheaper, higher-ranked universities abroad if local costs rise dramatically.',
          positive: ['International experience can bring skills back if graduates return'],
          tradeoff: ['Many do not return, representing a loss of talent for the origin country'],
          assumption: 'Visa and immigration pathways abroad remain accessible.'
        }
      }
    ],
    assumptions: [
      {
        id: 'aid',
        label: 'Financial Aid Available',
        min: 'Very Little', max: 'Generous',
        defaultVal: 35,
        affectedNodes: ['enrollment', 'debt'],
        description: 'More financial aid cushions the impact on enrollment and student debt.'
      },
      {
        id: 'economy',
        label: 'Job Market Strength',
        min: 'Weak', max: 'Strong',
        defaultVal: 55,
        affectedNodes: ['alternatives', 'delayedlife'],
        description: 'A strong job market reduces debt burden by increasing graduate salaries.'
      }
    ]
  }
];


/* ─────────────────────────────────────────
   CUSTOM SCENARIO TEMPLATES
   Used when a user types their own "What if"
   ───────────────────────────────────────── */
const CUSTOM_TEMPLATES = [
  // Matches key words → gives a relevant template
  {
    keywords: ['school', 'class', 'student', 'teacher', 'university', 'college'],
    template: (input) => buildCustomScenario(input, [
      { label: 'Student Experience', icon: '📚', change: '↑', dir: 'up', depth: 1, parentId: 'root',
        detail: { why: 'Changes in school routine or policy often directly affect how students experience their day.', positive: ['Can improve engagement and wellbeing'], tradeoff: ['Requires adjustment time and institutional support'], assumption: 'Schools adapt resources to match the change.' }},
      { label: 'Learning Outcomes', icon: '🎯', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
        detail: { why: 'Positive changes in the school environment tend to improve academic performance over time.', positive: ['Better focus', 'Improved attendance'], tradeoff: ['Benefits vary by student background and school type'], assumption: 'The change is implemented consistently.' }},
      { label: 'Teacher Workload', icon: '👩‍🏫', change: '→', dir: 'neutral', depth: 1, parentId: 'root',
        detail: { why: 'School changes often shift demands on teachers, for better or worse.', positive: ['May reduce admin burden if planned well'], tradeoff: ['May add stress if change is abrupt'], assumption: 'Teachers receive adequate training and support.' }},
      { label: 'Family Routines', icon: '🏠', change: '→', dir: 'neutral', depth: 2, parentId: 'n3',
        detail: { why: 'Any change in school schedule ripples into family life — pickups, meals, work schedules.', positive: ['Could align better with parents\' work schedules'], tradeoff: ['Disruption during transition period'], assumption: 'Sufficient notice is given to families.' }},
    ])
  },
  {
    keywords: ['money', 'salary', 'pay', 'income', 'tax', 'price', 'cost', 'rent', 'loan'],
    template: (input) => buildCustomScenario(input, [
      { label: 'Disposable Income', icon: '💵', change: '↑', dir: 'up', depth: 1, parentId: 'root',
        detail: { why: 'Financial changes directly affect how much money people have available to spend or save.', positive: ['More spending power', 'Better savings potential'], tradeoff: ['Effect varies greatly by income level'], assumption: 'Individual circumstances are average across the population.' }},
      { label: 'Spending Behaviour', icon: '🛒', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
        detail: { why: 'More money typically leads to more consumption, which drives economic activity.', positive: ['Boosts local economy', 'Supports small businesses'], tradeoff: ['May contribute to inflation if demand outpaces supply'], assumption: 'Spending increase is gradual.' }},
      { label: 'Savings Rate', icon: '🏦', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
        detail: { why: 'Additional income can be saved, building financial security.', positive: ['Reduced financial stress', 'Better preparation for emergencies'], tradeoff: ['Requires discipline to save rather than spend'], assumption: 'Inflation does not erode savings value.' }},
      { label: 'Economic Confidence', icon: '📈', change: '↑', dir: 'up', depth: 3, parentId: 'n2',
        detail: { why: 'When people feel financially secure, they make bolder economic decisions.', positive: ['Investment in education, housing, and business'], tradeoff: ['Over-confidence can lead to excessive risk-taking'], assumption: 'Change is sustained over multiple years.' }},
    ])
  },
  {
    keywords: ['health', 'hospital', 'doctor', 'medicine', 'exercise', 'diet', 'food', 'gym', 'sleep'],
    template: (input) => buildCustomScenario(input, [
      { label: 'Physical Health', icon: '🏃', change: '↑', dir: 'up', depth: 1, parentId: 'root',
        detail: { why: 'Lifestyle or system changes in health can directly improve physical outcomes.', positive: ['Reduced illness', 'Better long-term quality of life'], tradeoff: ['Changes take time to show measurable results'], assumption: 'Behaviour change is sustained consistently.' }},
      { label: 'Mental Wellbeing', icon: '🧠', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
        detail: { why: 'Physical health improvements usually carry mental health benefits too.', positive: ['Lower anxiety and depression rates', 'Better cognitive performance'], tradeoff: ['Access to mental health resources still needed'], assumption: 'Holistic approach includes both physical and mental care.' }},
      { label: 'Healthcare Costs', icon: '🏥', change: '↓', dir: 'down', depth: 2, parentId: 'n1',
        detail: { why: 'Healthier populations visit hospitals less, reducing strain on the health system.', positive: ['Reduced healthcare spending', 'Resources redirected to complex conditions'], tradeoff: ['Benefits accrue slowly over years, not immediately'], assumption: 'Preventive care is included in the health change.' }},
      { label: 'Productivity', icon: '⚡', change: '↑', dir: 'up', depth: 3, parentId: 'n2',
        detail: { why: 'Healthier, less stressed people perform better at work and in daily life.', positive: ['Economic gains from reduced sick days', 'Better quality of decisions and creativity'], tradeoff: ['Productivity gains take years to materialise at scale'], assumption: 'Workplaces support healthy behaviour through policy.' }},
    ])
  },
];

// Fallback generic template for any custom input
function buildCustomScenario(inputText, extraNodes) {
  const cleanInput = inputText.trim();
  const rootNode = {
    id: 'root', label: cleanInput.length > 40 ? cleanInput.substring(0, 40) + '…' : cleanInput,
    icon: '💡', change: '→', dir: 'neutral', depth: 0,
    detail: {
      why: `This explores possible consequences of: "${cleanInput}". The outcomes below are simplified illustrations, not predictions.`,
      positive: ['May create new opportunities or efficiencies'],
      tradeoff: ['Implementation challenges and unintended effects are likely'],
      assumption: 'This is a simplified educational model. Real outcomes depend on many context-specific factors.'
    }
  };

  // Assign IDs to extra nodes
  const nodeDefs = extraNodes.map((n, i) => ({
    ...n,
    id: `n${i + 1}`,
    parentId: n.parentId === 'root' ? 'root' : `n${parseInt(n.parentId.replace('n', ''))}`
  }));

  return {
    id: 'custom_' + Date.now(),
    icon: '💡',
    title: cleanInput,
    preview: 'Your custom scenario.',
    nodes: [rootNode, ...nodeDefs],
    assumptions: [
      {
        id: 'scale',
        label: 'Scale of Change',
        min: 'Small', max: 'Large',
        defaultVal: 50,
        affectedNodes: ['n1', 'n2'],
        description: 'A larger-scale change amplifies downstream effects.'
      },
      {
        id: 'speed',
        label: 'Speed of Implementation',
        min: 'Gradual', max: 'Rapid',
        defaultVal: 50,
        affectedNodes: ['n3', 'n4'],
        description: 'Rapid changes often create more disruption but faster results.'
      }
    ]
  };
}

function matchCustomTemplate(text) {
  const lower = text.toLowerCase();
  for (const t of CUSTOM_TEMPLATES) {
    if (t.keywords.some(k => lower.includes(k))) {
      return t.template(text);
    }
  }
  // Generic fallback
  return buildCustomScenario(text, [
    { label: 'Immediate Impact', icon: '⚡', change: '→', dir: 'neutral', depth: 1, parentId: 'root',
      detail: { why: 'Any significant change creates an immediate first-order effect on those most directly involved.', positive: ['New possibilities open up', 'System adjusts to accommodate the change'], tradeoff: ['Disruption to existing patterns', 'Uncertainty during transition'], assumption: 'The change is implemented intentionally and not reversed.' }},
    { label: 'Behaviour Shifts', icon: '🔄', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
      detail: { why: 'People adapt their behaviour in response to new conditions, creating second-order effects.', positive: ['Adaptation often brings innovation and resilience'], tradeoff: ['Not everyone adapts at the same pace'], assumption: 'People have access to the information and resources to adapt.' }},
    { label: 'System Response', icon: '🏛️', change: '→', dir: 'neutral', depth: 2, parentId: 'n1',
      detail: { why: 'Institutions, markets, or social systems respond to protect stability or capitalise on the change.', positive: ['Systemic response can amplify positive effects'], tradeoff: ['Bureaucratic or market inertia can slow response'], assumption: 'Systemic response is proportional to the scale of change.' }},
    { label: 'Long-term Outcome', icon: '🌅', change: '↑', dir: 'up', depth: 3, parentId: 'n2',
      detail: { why: 'Over time, the cumulative effect of behaviour and system changes produces a lasting outcome.', positive: ['Positive changes compound over years', 'New normal establishes itself'], tradeoff: ['Unintended consequences may only emerge later'], assumption: 'Short-term disruption gives way to a new stable equilibrium.' }},
  ]);
}


/* ─────────────────────────────────────────
   LAYOUT ENGINE
   Positions nodes in a readable top-down tree
   ───────────────────────────────────────── */
function computeLayout(nodes, containerW, containerH) {
  // Group by depth
  const depths = {};
  nodes.forEach(n => {
    if (!depths[n.depth]) depths[n.depth] = [];
    depths[n.depth].push(n);
  });

  const maxDepth = Math.max(...Object.keys(depths).map(Number));
  const VERTICAL_GAP   = Math.min(140, (containerH - 100) / (maxDepth + 1));
  const NODE_W = 160;

  const positions = {};

  Object.keys(depths).forEach(d => {
    const row = depths[d];
    const totalWidth = row.length * NODE_W + (row.length - 1) * 40;
    const startX = (containerW - totalWidth) / 2 + NODE_W / 2;
    row.forEach((node, i) => {
      positions[node.id] = {
        x: startX + i * (NODE_W + 40),
        y: 80 + Number(d) * VERTICAL_GAP
      };
    });
  });

  return positions;
}


/* ─────────────────────────────────────────
   BACKGROUND CANVAS (particle field)
   ───────────────────────────────────────── */
function initCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const DOTS = 80;
  const dots = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function init() {
    resize();
    dots.length = 0;
    for (let i = 0; i < DOTS; i++) {
      dots.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.4 + 0.1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0) d.x = W;
      if (d.x > W) d.x = 0;
      if (d.y < 0) d.y = H;
      if (d.y > H) d.y = 0;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(91,142,255,${d.alpha})`;
      ctx.fill();
    });
    // Draw faint connection lines between close dots
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = `rgba(91,142,255,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
}


/* ─────────────────────────────────────────
   SIMULATION ENGINE
   Renders the consequence graph for a scenario
   ───────────────────────────────────────── */
let activeScenario = null;
let assumptionValues = {};

function launchSimulation(scenario) {
  activeScenario = scenario;
  assumptionValues = {};
  scenario.assumptions.forEach(a => { assumptionValues[a.id] = a.defaultVal; });

  // Switch pages
  switchPage('page-landing', 'page-sim');

  // Set header label
  document.getElementById('sim-scenario-label').textContent =
    'WHAT IF… ' + scenario.title.toUpperCase();

  // Render sliders
  renderAssumptions(scenario.assumptions);

  // Render the graph (with animation delay)
  renderGraph(scenario);
}

function renderAssumptions(assumptions) {
  const bar = document.getElementById('assumptions-bar');
  bar.innerHTML = '';
  assumptions.forEach(a => {
    const item = document.createElement('div');
    item.className = 'assumption-item';
    item.innerHTML = `
      <div class="assumption-label">${a.label}</div>
      <div class="assumption-track">
        <span>${a.min}</span>
        <input
          type="range"
          class="assumption-slider"
          min="0" max="100"
          value="${a.defaultVal}"
          data-id="${a.id}"
          data-affected="${a.affectedNodes.join(',')}"
          style="--val:${a.defaultVal}"
        />
        <span>${a.max}</span>
      </div>
    `;
    bar.appendChild(item);
  });

  // Slider event listeners
  bar.querySelectorAll('.assumption-slider').forEach(slider => {
    slider.addEventListener('input', (e) => {
      const val = e.target.value;
      e.target.style.setProperty('--val', val);
      assumptionValues[e.target.dataset.id] = Number(val);
      // Flash affected nodes
      const affected = e.target.dataset.affected.split(',');
      affected.forEach(nodeId => {
        const nodeEl = document.querySelector(`.node[data-id="${nodeId}"]`);
        if (nodeEl) {
          nodeEl.classList.remove('affected');
          void nodeEl.offsetWidth; // reflow to re-trigger animation
          nodeEl.classList.add('affected');
        }
      });
    });
  });
}

function renderGraph(scenario) {
  const graphArea = document.getElementById('graph-area');
  const svg = document.getElementById('connector-svg');

  // Clear previous
  graphArea.querySelectorAll('.node').forEach(n => n.remove());
  svg.innerHTML = '';

  const W = graphArea.offsetWidth || window.innerWidth;
  const H = Math.max(graphArea.offsetHeight, 500);

  // Compute positions
  const positions = computeLayout(scenario.nodes, W, H);

  // Draw SVG connector lines first (behind nodes)
  scenario.nodes.forEach(node => {
    if (!node.parentId) return;
    const from = positions[node.parentId];
    const to   = positions[node.id];
    if (!from || !to) return;

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    // Curved bezier line
    const midY = (from.y + to.y) / 2;
    const d = `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
    line.setAttribute('d', d);
    line.setAttribute('class', 'connector-line');
    line.setAttribute('data-depth', node.depth);
    svg.appendChild(line);

    // Animate in with delay based on node depth
    setTimeout(() => {
      line.classList.add('visible');
    }, 200 + node.depth * 300);
  });

  // Create node elements
  scenario.nodes.forEach((node, i) => {
    const pos = positions[node.id];
    if (!pos) return;

    const el = document.createElement('div');
    el.className = 'node';
    el.dataset.id = node.id;
    el.dataset.depth = node.depth;
    el.style.left = pos.x + 'px';
    el.style.top  = pos.y + 'px';

    el.innerHTML = `
      <span class="node-icon">${node.icon}</span>
      <div class="node-title">${node.label.replace(/\n/g, '<br>')}</div>
      <div class="node-change ${node.dir}">${node.change}</div>
    `;

    el.addEventListener('click', () => openPanel(node, el));
    graphArea.appendChild(el);

    // Staggered reveal
    setTimeout(() => {
      el.classList.add('visible');
    }, 100 + i * 200);
  });
}


/* ─────────────────────────────────────────
   DETAIL PANEL
   ───────────────────────────────────────── */
function openPanel(node, nodeEl) {
  // Mark active node
  document.querySelectorAll('.node').forEach(n => {
    n.classList.remove('active');
    n.classList.add('dimmed');
  });
  nodeEl.classList.add('active');
  nodeEl.classList.remove('dimmed');

  const d = node.detail;
  const badgeClass = node.dir;
  const badgeText = node.dir === 'up' ? '▲ Likely increases' :
                    node.dir === 'down' ? '▼ Likely decreases' :
                    '→ Changes';

  const panel = document.getElementById('detail-panel');
  const content = document.getElementById('panel-content');

  content.innerHTML = `
    <div class="panel-node-icon">${node.icon}</div>
    <div class="panel-title">${node.label.replace(/\n/g, ' ')}</div>
    <span class="panel-change-badge ${badgeClass}">${badgeText}</span>

    <div class="panel-section-title">Why this could happen</div>
    <p class="panel-text">${d.why}</p>

    <div class="panel-section-title">Possible benefits</div>
    <ul class="panel-list">
      ${d.positive.map(p => `<li data-bullet="✦">${p}</li>`).join('')}
    </ul>

    <div class="panel-section-title">Possible trade-offs</div>
    <ul class="panel-list">
      ${d.tradeoff.map(t => `<li data-bullet="△">${t}</li>`).join('')}
    </ul>

    <div class="panel-assumption-note">
      <strong>Key assumption</strong>
      ${d.assumption}
    </div>
  `;

  panel.classList.add('open');
}

function closePanel() {
  document.getElementById('detail-panel').classList.remove('open');
  document.querySelectorAll('.node').forEach(n => {
    n.classList.remove('active', 'dimmed');
  });
}


/* ─────────────────────────────────────────
   PAGE TRANSITIONS
   ───────────────────────────────────────── */
function switchPage(fromId, toId) {
  const from = document.getElementById(fromId);
  const to   = document.getElementById(toId);

  from.classList.remove('active');

  // Scroll target page to top
  to.scrollTop = 0;

  // Small delay so CSS transition reads cleanly
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      to.classList.add('active');
    });
  });
}


/* ─────────────────────────────────────────
   LANDING PAGE: RENDER CARDS
   ───────────────────────────────────────── */
function renderCards() {
  const grid = document.getElementById('cards-grid');
  grid.innerHTML = '';

  SCENARIOS.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'scenario-card';
    card.innerHTML = `
      <span class="card-icon">${s.icon}</span>
      <div class="card-title">What if ${s.title}?</div>
      <div class="card-preview">${s.preview}</div>
      <span class="card-cta">Simulate →</span>
    `;
    card.addEventListener('click', () => launchSimulation(s));
    grid.appendChild(card);

    // Stagger card reveal
    setTimeout(() => {
      card.classList.add('visible');
    }, 80 * i);
  });
}


/* ─────────────────────────────────────────
   AI LOADING OVERLAY HELPERS
   ───────────────────────────────────────── */

// The rotating sub-messages shown while AI thinks
const LOADING_MESSAGES = [
  'Analysing your scenario…',
  'Mapping first-order effects…',
  'Tracing downstream consequences…',
  'Weighing trade-offs…',
  'Building your consequence map…',
];

let loadingMsgTimer = null;

function showLoading() {
  const overlay = document.getElementById('ai-loading-overlay');
  const sub     = document.getElementById('ai-loading-sub');
  overlay.classList.add('visible');
  overlay.setAttribute('aria-hidden', 'false');

  // Cycle through messages every 2 seconds
  let i = 0;
  sub.textContent = LOADING_MESSAGES[0];
  loadingMsgTimer = setInterval(() => {
    i = (i + 1) % LOADING_MESSAGES.length;
    sub.style.opacity = '0';
    setTimeout(() => {
      sub.textContent = LOADING_MESSAGES[i];
      sub.style.opacity = '1';
    }, 200);
  }, 2000);
}

function hideLoading() {
  clearInterval(loadingMsgTimer);
  const overlay = document.getElementById('ai-loading-overlay');
  overlay.classList.remove('visible');
  overlay.setAttribute('aria-hidden', 'true');
}

function showError(message) {
  let errEl = document.getElementById('ai-error-display');
  if (!errEl) {
    errEl = document.createElement('div');
    errEl.id = 'ai-error-display';
    errEl.className = 'ai-error-msg';
    document.querySelector('.custom-box').appendChild(errEl);
  }
  errEl.textContent = message;
  errEl.classList.add('visible');
  // Auto-hide after 6 seconds
  setTimeout(() => errEl.classList.remove('visible'), 6000);
}

function hideError() {
  const errEl = document.getElementById('ai-error-display');
  if (errEl) errEl.classList.remove('visible');
}


/* ─────────────────────────────────────────
   AI SCENARIO FETCHER
   Calls our local server.js which holds the API key.
   Converts the JSON Claude returns into the exact
   format our existing renderGraph() expects.
   ───────────────────────────────────────── */
async function fetchAIScenario(userText) {
  // Our local proxy server — must be running via: node server.js
  const API_URL = 'http://localhost:3000/api/simulate';

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scenario: userText })
  });

  if (!response.ok) {
    // Try to parse the error message the server sent
    let errMsg = 'Something went wrong. Please try again.';
    try {
      const errData = await response.json();
      if (errData.error) errMsg = errData.error;
    } catch (_) { /* ignore */ }
    throw new Error(errMsg);
  }

  const aiData = await response.json();
  return convertAIResponseToScenario(aiData, userText);
}


/* ─────────────────────────────────────────
   AI JSON → SCENARIO CONVERTER
   Takes what Claude returned and shapes it
   into exactly what launchSimulation() needs.
   ───────────────────────────────────────── */
function convertAIResponseToScenario(aiData, originalInput) {
  // Make sure every node has the fields renderGraph() requires.
  // Claude follows the prompt, but we defensively fill any gaps.
  const nodes = aiData.nodes.map(n => ({
    id:       n.id       || 'unknown',
    label:    n.label    || 'Effect',
    icon:     n.icon     || '🔷',
    change:   n.change   || '→',
    dir:      n.dir      || 'neutral',
    depth:    typeof n.depth === 'number' ? n.depth : 1,
    parentId: n.parentId || null,
    detail: {
      why:        (n.detail && n.detail.why)        || 'This consequence follows from the change.',
      positive:   (n.detail && Array.isArray(n.detail.positive))  ? n.detail.positive  : ['Potential positive effects exist.'],
      tradeoff:   (n.detail && Array.isArray(n.detail.tradeoff))  ? n.detail.tradeoff  : ['Trade-offs should be considered.'],
      assumption: (n.detail && n.detail.assumption) || 'This analysis uses simplified assumptions.'
    }
  }));

  // Defensively fall back to 2 generic sliders if Claude missed them
  const assumptions = (aiData.assumptions && aiData.assumptions.length >= 2)
    ? aiData.assumptions
    : [
        {
          id: 'scale', label: 'Scale of Change',
          min: 'Small', max: 'Large', defaultVal: 50,
          affectedNodes: nodes.filter(n => n.depth === 1).slice(0, 2).map(n => n.id),
          description: 'Larger scale amplifies downstream effects.'
        },
        {
          id: 'speed', label: 'Speed of Change',
          min: 'Gradual', max: 'Rapid', defaultVal: 50,
          affectedNodes: nodes.filter(n => n.depth === 2).slice(0, 2).map(n => n.id),
          description: 'Rapid changes create more disruption but faster results.'
        }
      ];

  return {
    id:          'ai_' + Date.now(),
    icon:        aiData.icon  || '💡',
    title:       aiData.title || originalInput,
    preview:     'AI-generated consequence map.',
    nodes,
    assumptions
  };
}


/* ─────────────────────────────────────────
   BOOT
   ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // Start background canvases
  initCanvas('bg-canvas');
  initCanvas('bg-canvas-sim');

  // Render landing cards
  renderCards();

  // "Explore a Scenario" button scrolls down to cards
  document.getElementById('btn-explore').addEventListener('click', () => {
    document.getElementById('scenarios-section').scrollIntoView({ behavior: 'smooth' });
  });

  // Back button
  document.getElementById('btn-back').addEventListener('click', () => {
    closePanel();
    switchPage('page-sim', 'page-landing');
  });

  // Panel close button
  document.getElementById('panel-close').addEventListener('click', closePanel);

  // Click outside panel on graph to close
  document.getElementById('graph-area').addEventListener('click', (e) => {
    if (!e.target.closest('.node') && !e.target.closest('.detail-panel')) {
      closePanel();
    }
  });

  // ── Custom scenario with AI ──────────────────────
  const customInput = document.getElementById('custom-input');
  const btnCustom   = document.getElementById('btn-custom');

  async function handleCustom() {
    const text = customInput.value.trim();

    // Validate input
    if (!text || text.length < 3) {
      customInput.focus();
      customInput.style.borderColor = 'var(--danger)';
      setTimeout(() => { customInput.style.borderColor = ''; }, 1500);
      return;
    }

    hideError();

    // Disable button during request so user can't double-click
    btnCustom.disabled = true;
    btnCustom.textContent = 'Simulating…';

    showLoading();

    try {
      // Try the AI-powered path first (requires server.js running)
      const scenario = await fetchAIScenario(text);
      hideLoading();
      launchSimulation(scenario);

    } catch (aiError) {
      // AI failed — fall back to the static keyword templates
      // so the app never fully breaks
      hideLoading();

      const isConnectionError =
        aiError.message.includes('Failed to fetch') ||
        aiError.message.includes('NetworkError') ||
        aiError.message.includes('Load failed');

      if (isConnectionError) {
        // Server isn't running — use static templates silently
        showError(
          '⚠ Could not reach the AI server. Is "node server.js" running? ' +
          'Showing a built-in template instead.'
        );
      } else {
        showError('⚠ ' + aiError.message + ' — showing a built-in template instead.');
      }

      // Graceful fallback to keyword-based static scenario
      const scenario = matchCustomTemplate(text);
      launchSimulation(scenario);

    } finally {
      // Always re-enable the button
      btnCustom.disabled = false;
      btnCustom.textContent = 'Simulate';
    }
  }

  btnCustom.addEventListener('click', handleCustom);
  customInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleCustom();
  });

  // Window resize: re-render graph layout
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (activeScenario && document.getElementById('page-sim').classList.contains('active')) {
        renderGraph(activeScenario);
      }
    }, 200);
  });

});
