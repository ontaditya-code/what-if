// The built-in scenarios and the templates for typed questions.

export const SCENARIOS = [
  {
    id: 'transport',
    title: 'public transport became free',
    preview: 'What happens when the cost barrier to buses and trains disappears?',
    nodes: [
      {
        id: 'root', label: 'Public Transport\nIs Free', change: '→', dir: 'neutral',
        depth: 0,
        detail: {
          why: 'Removing fares eliminates the cost barrier that prevents many people from using buses, trains, and trams.',
          positive: ['Equal mobility for low-income groups', 'Reduces pressure on road infrastructure', 'Potential long-term urban planning benefits'],
          tradeoff: ['Requires significant government subsidy', 'Funding must come from taxes or reallocated budgets'],
          assumption: 'Assumes service quality and frequency remain the same or improve.'
        }
      },
      {
        id: 'ridership', label: 'Ridership', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'When there is no fare to pay, more people are willing to try or switch to public transport.',
          positive: ['Reduced social inequality in mobility', 'More passengers using existing infrastructure'],
          tradeoff: ['Overcrowding at peak hours', 'Existing infrastructure may be insufficient'],
          assumption: 'Higher demand must be matched by increased vehicle frequency.'
        }
      },
      {
        id: 'caruse', label: 'Car Use', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Some car users switch to free public transport, especially for commuting.',
          positive: ['Less traffic congestion', 'Reduced parking demand in city centres'],
          tradeoff: ['Many people still prefer cars for comfort and convenience', 'Effect may be smaller in car-dependent suburbs'],
          assumption: 'Effect is larger where public transport routes are well-connected.'
        }
      },
      {
        id: 'busdemand', label: 'Bus & Train\nDemand', change: '↑', dir: 'up',
        depth: 2, parentId: 'ridership',
        detail: {
          why: 'More passengers means more journeys are taken, straining existing capacity.',
          positive: ['Operators can justify expanding fleet size', 'Governments may invest more in transit'],
          tradeoff: ['Short-term overcrowding is likely', 'Governments must fund service expansion'],
          assumption: 'Assumes governments respond to demand with increased service.'
        }
      },
      {
        id: 'fueluse', label: 'Fuel\nConsumption', change: '↓', dir: 'down',
        depth: 2, parentId: 'caruse',
        detail: {
          why: 'Fewer cars on the road means less petrol and diesel is burned collectively.',
          positive: ['Reduced fuel import costs nationally', 'Less air pollution from exhaust'],
          tradeoff: ['Total fuel savings depend on how many people actually switch'],
          assumption: 'Buses and trains run on electricity or diesel — their fuel use also matters.'
        }
      },
      {
        id: 'co2', label: 'CO₂ Emissions', change: '↓', dir: 'down',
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
    title: 'a city planted 1 million trees',
    preview: 'Urban reforestation at massive scale. What ripples outward?',
    nodes: [
      {
        id: 'root', label: '1 Million\nTrees Planted', change: '→', dir: 'neutral',
        depth: 0,
        detail: {
          why: 'Large-scale urban tree planting is a strategy used by cities worldwide to address heat, air quality, and mental health.',
          positive: ['Immediate green space for residents', 'Long-term ecosystem benefit'],
          tradeoff: ['Requires land, water, and maintenance funding'],
          assumption: 'Trees are appropriate species for the local climate and soil.'
        }
      },
      {
        id: 'airquality', label: 'Air Quality', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Trees absorb carbon dioxide and some pollutants, and release oxygen.',
          positive: ['Better breathing for residents', 'Reduced respiratory illness rates over time'],
          tradeoff: ['Effect is gradual — young trees have limited impact', 'Some trees release pollen causing allergies'],
          assumption: 'Trees reach meaningful size within 5–10 years.'
        }
      },
      {
        id: 'heatisland', label: 'Urban Heat\nIsland', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Tree canopies shade streets and buildings, and release water vapour that cools the air.',
          positive: ['Lower summer temperatures in the city', 'Less AC use in nearby buildings'],
          tradeoff: ['Cooling effect is strongest where trees are densest'],
          assumption: 'Trees are distributed across the city, not concentrated in one area.'
        }
      },
      {
        id: 'biodiversity', label: 'Biodiversity', change: '↑', dir: 'up',
        depth: 2, parentId: 'airquality',
        detail: {
          why: 'Trees create habitats for birds, insects, and small animals that were displaced by urban development.',
          positive: ['Richer local ecosystem', 'Pollinator support benefits urban gardens'],
          tradeoff: ['Non-native species may crowd out local wildlife'],
          assumption: 'Native tree species are prioritised in planting.'
        }
      },
      {
        id: 'energyuse', label: 'Building\nEnergy Use', change: '↓', dir: 'down',
        depth: 2, parentId: 'heatisland',
        detail: {
          why: 'Shading from trees reduces the heat entering buildings, so less air conditioning is needed.',
          positive: ['Lower electricity bills for residents', 'Reduced peak energy demand on the grid'],
          tradeoff: ['Trees near buildings can occasionally block solar panels'],
          assumption: 'Trees are planted strategically near buildings and roads.'
        }
      },
      {
        id: 'wellbeing', label: 'Mental\nWellbeing', change: '↑', dir: 'up',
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
    title: 'water supply dropped by 30%',
    preview: 'A sudden and significant fall in available freshwater.',
    nodes: [
      {
        id: 'root', label: 'Water Supply\nDrops 30%', change: '↓', dir: 'down',
        depth: 0,
        detail: {
          why: 'Water scarcity can happen due to drought, population growth, aquifer depletion, or climate change.',
          positive: ['Heightened awareness often drives long-term conservation policy'],
          tradeoff: ['Immediate risk to health, agriculture, and daily life'],
          assumption: 'Drop is region-wide, not isolated to a single source.'
        }
      },
      {
        id: 'agriculture', label: 'Agriculture\nOutput', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Farms depend heavily on irrigation. Less water means reduced crop yields.',
          positive: ['Encourages transition to drought-resistant crops'],
          tradeoff: ['Food prices may rise', 'Farmers face major income losses'],
          assumption: 'Irrigation-dependent crops are most affected.'
        }
      },
      {
        id: 'domestic', label: 'Household\nWater Use', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Governments introduce rationing, and households must reduce daily usage.',
          positive: ['Drives long-term conservation habits'],
          tradeoff: ['Hygiene and sanitation risks if limits are too severe', 'Disproportionate impact on low-income families'],
          assumption: 'Rationing is enforced with some equity measures.'
        }
      },
      {
        id: 'foodprice', label: 'Food Prices', change: '↑', dir: 'up',
        depth: 2, parentId: 'agriculture',
        detail: {
          why: 'Lower supply of crops drives up food prices in markets.',
          positive: ['Signals the need for supply chain diversification'],
          tradeoff: ['Hardest impact felt by low-income households', 'Inflation risk spreads to other sectors'],
          assumption: 'Food imports may soften the price rise if available.'
        }
      },
      {
        id: 'conservation', label: 'Conservation\nBehaviour', change: '↑', dir: 'up',
        depth: 2, parentId: 'domestic',
        detail: {
          why: 'When water is scarce and possibly expensive, people adopt water-saving habits.',
          positive: ['Long-term reduction in water waste', 'Faster adoption of efficient appliances'],
          tradeoff: ['Behaviour change is slow and uneven', 'Often requires government incentives to accelerate'],
          assumption: 'Assumes public communication and education campaigns are active.'
        }
      },
      {
        id: 'policy', label: 'Water Policy\nReforms', change: '↑', dir: 'up',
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
    title: 'I saved ₹100 every day',
    preview: 'Small daily savings, compounded over time. Where does it lead?',
    nodes: [
      {
        id: 'root', label: 'Save ₹100\nEvery Day', change: '→', dir: 'neutral',
        depth: 0,
        detail: {
          why: '₹100/day is ₹3,000/month and ₹36,500/year — a meaningful amount for many households.',
          positive: ['Builds a savings habit', 'Provides financial security over time'],
          tradeoff: ['Requires consistent discipline', 'Opportunity cost of not spending'],
          assumption: 'Money is saved consistently, not withdrawn prematurely.'
        }
      },
      {
        id: 'emergency', label: 'Emergency\nFund Grows', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'An emergency fund covers unexpected expenses like medical bills or job loss without taking on debt.',
          positive: ['Reduced financial stress', 'Avoids high-interest debt during emergencies'],
          tradeoff: ['Money sitting in a low-interest account may lose value to inflation'],
          assumption: 'Fund is kept in a separate account to avoid spending it casually.'
        }
      },
      {
        id: 'investment', label: 'Investment\nOpportunity', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Once a base is saved, the money can be invested in instruments like mutual funds or fixed deposits.',
          positive: ['Compounding returns over time', 'Path to long-term wealth building'],
          tradeoff: ['Investments carry risk', 'Requires financial literacy to choose wisely'],
          assumption: 'Savings are moved into investment vehicles after a buffer is established.'
        }
      },
      {
        id: 'compounding', label: 'Compounding\nReturns', change: '↑', dir: 'up',
        depth: 2, parentId: 'investment',
        detail: {
          why: 'Returns earn returns — at 10% annual return, ₹36,500/year becomes roughly ₹6–7 lakhs in 10 years.',
          positive: ['Wealth grows without extra effort', 'Time is the most important variable'],
          tradeoff: ['Market risk can reduce returns', 'Not guaranteed — depends on instruments chosen'],
          assumption: 'Moderate annual return assumed. Past performance does not guarantee future results.'
        }
      },
      {
        id: 'stress', label: 'Financial\nStress', change: '↓', dir: 'down',
        depth: 2, parentId: 'emergency',
        detail: {
          why: 'Having savings removes the anxiety of living paycheck-to-paycheck.',
          positive: ['Better mental health', 'More confidence in making life decisions'],
          tradeoff: ['Saving requires sacrificing immediate wants, which itself causes short-term stress'],
          assumption: 'Assumes savings level is meaningful relative to income.'
        }
      },
      {
        id: 'goals', label: 'Life Goals\nUnlocked', change: '↑', dir: 'up',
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
    title: 'schools banned smartphones',
    preview: 'Every phone locked away from 8 AM to 3 PM. What changes?',
    nodes: [
      {
        id: 'root', label: 'Schools Ban\nSmartphones', change: '→', dir: 'neutral',
        depth: 0,
        detail: {
          why: 'Numerous countries including France and parts of the UK have already implemented school smartphone bans.',
          positive: ['Addresses known distraction and cyberbullying issues'],
          tradeoff: ['Removes a safety communication tool from students'],
          assumption: 'Ban applies during school hours. Students can use phones before and after.'
        }
      },
      {
        id: 'focus', label: 'Classroom\nFocus', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Research shows that the mere presence of a smartphone reduces cognitive capacity, even when not actively used.',
          positive: ['Students absorb more during lessons', 'Teachers spend less time managing distraction'],
          tradeoff: ['Students who used phones as learning tools may be disadvantaged initially'],
          assumption: 'Teaching quality remains constant or improves in the calmer environment.'
        }
      },
      {
        id: 'socialising', label: 'Face-to-Face\nSocialising', change: '↑', dir: 'up',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Without phones during breaks, students are more likely to talk, play, and interact in person.',
          positive: ['Stronger peer relationships', 'Better social skill development'],
          tradeoff: ['Some students use phones to manage social anxiety — ban may increase their stress'],
          assumption: 'School provides safe, engaging break-time alternatives.'
        }
      },
      {
        id: 'grades', label: 'Academic\nPerformance', change: '↑', dir: 'up',
        depth: 2, parentId: 'focus',
        detail: {
          why: 'Higher focus during class has been linked to better retention and test performance in multiple studies.',
          positive: ['Improvement most notable in previously distracted students', 'Teachers can teach more content per lesson'],
          tradeoff: ['Students accustomed to digital learning may need adjustment time'],
          assumption: 'Benefits are stronger for younger students and those with lower initial engagement.'
        }
      },
      {
        id: 'cyberbullying', label: 'Cyberbullying\nDuring School', change: '↓', dir: 'down',
        depth: 2, parentId: 'socialising',
        detail: {
          why: 'Many cyberbullying incidents are initiated during school hours. Removing phones removes the tool.',
          positive: ['Safer school environment', 'Reduced anxiety for vulnerable students'],
          tradeoff: ['Bullying may shift to other forms', 'Evening and weekend bullying unaffected'],
          assumption: 'Online bullying after school hours is addressed separately.'
        }
      },
      {
        id: 'digital', label: 'Digital Literacy\nTime', change: '↓', dir: 'down',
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
    title: 'electricity became 50% cheaper',
    preview: 'Affordable electricity reaches homes and businesses overnight.',
    nodes: [
      {
        id: 'root', label: 'Electricity\n50% Cheaper', change: '↓', dir: 'down',
        depth: 0,
        detail: {
          why: 'A major drop in electricity prices could come from renewable energy scaling, policy subsidies, or grid improvements.',
          positive: ['Lowers cost of living and production across the economy'],
          tradeoff: ['Utilities may reduce investment if revenue drops', 'Source matters — cheap coal energy would harm the environment'],
          assumption: 'Price drop is driven by renewables, not fossil fuels.'
        }
      },
      {
        id: 'householdbills', label: 'Household\nBills', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Electricity is a major household expense. A 50% cut has an immediate effect on disposable income.',
          positive: ['More money available for food, education, savings', 'Biggest relief for low-income families'],
          tradeoff: ['Savings may be offset if people simply use more electricity'],
          assumption: 'Assumes similar usage patterns post-price-drop.'
        }
      },
      {
        id: 'manufacturing', label: 'Manufacturing\nCosts', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Industry is a massive electricity consumer. Cheaper energy directly reduces production costs.',
          positive: ['Domestic products become more price-competitive', 'Encourages new factories and jobs'],
          tradeoff: ['Can lead to over-production and resource waste if unchecked'],
          assumption: 'Industry passes savings to consumers rather than purely to profits.'
        }
      },
      {
        id: 'evadoption', label: 'EV Adoption', change: '↑', dir: 'up',
        depth: 2, parentId: 'householdbills',
        detail: {
          why: 'Charging an EV becomes much cheaper, improving the financial case for switching from petrol.',
          positive: ['Faster transition away from fossil fuels', 'Reduces urban air pollution'],
          tradeoff: ['EV upfront cost remains high', 'Grid must handle increased charging load'],
          assumption: 'Charging infrastructure keeps pace with EV growth.'
        }
      },
      {
        id: 'jobs', label: 'Industrial\nJobs', change: '↑', dir: 'up',
        depth: 2, parentId: 'manufacturing',
        detail: {
          why: 'Lower production costs make domestic manufacturing more viable, potentially attracting investment.',
          positive: ['New factories and supply chains', 'Wage growth in industrial sectors'],
          tradeoff: ['Automation may absorb gains rather than creating jobs'],
          assumption: 'Investment is directed to labour-intensive sectors.'
        }
      },
      {
        id: 'renewables', label: 'Renewables\nExpansion', change: '↑', dir: 'up',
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
    title: 'college tuition increased by 20%',
    preview: 'A steep hike in university fees. Who is affected and how?',
    nodes: [
      {
        id: 'root', label: 'Tuition Fees\n+20%', change: '↑', dir: 'down',
        depth: 0,
        detail: {
          why: 'Rising tuition can reflect increased operational costs, government funding cuts, or market-driven pricing.',
          positive: ['May fund better facilities and faculty if invested well'],
          tradeoff: ['Raises the barrier to higher education', 'Increases student debt burden'],
          assumption: 'The increase is applied uniformly without expanded scholarships.'
        }
      },
      {
        id: 'enrollment', label: 'Enrollment', change: '↓', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'When cost rises, some students — especially from lower-income families — choose not to enroll.',
          positive: ['Drives interest in vocational and skill-based alternatives'],
          tradeoff: ['Widening access gap between rich and poor students', 'Long-term reduction in educated workforce'],
          assumption: 'Financial aid does not fully offset the increase for most students.'
        }
      },
      {
        id: 'debt', label: 'Student Debt', change: '↑', dir: 'down',
        depth: 1, parentId: 'root',
        detail: {
          why: 'Students who do enroll take on larger loans to cover the higher cost.',
          positive: ['Pressure may push institutions to show demonstrable return on investment'],
          tradeoff: ['Graduates start careers with heavier financial burdens', 'Limits career risk-taking and entrepreneurship'],
          assumption: 'Loan availability increases to match the higher tuition, deepening debt.'
        }
      },
      {
        id: 'alternatives', label: 'Alternative\nEducation', change: '↑', dir: 'up',
        depth: 2, parentId: 'enrollment',
        detail: {
          why: 'Students priced out of traditional colleges turn to online courses, bootcamps, and apprenticeships.',
          positive: ['Accelerates the legitimacy of non-traditional credentials', 'Faster skill-to-job pathways in some fields'],
          tradeoff: ['Alternative routes are not accepted by all employers', 'Social status perception still favours degrees'],
          assumption: 'Employers gradually shift to skills-based hiring over the longer term.'
        }
      },
      {
        id: 'delayedlife', label: 'Delayed Life\nMilestones', change: '→', dir: 'down',
        depth: 2, parentId: 'debt',
        detail: {
          why: 'High debt delays major life decisions — home ownership, marriage, starting a family — for many graduates.',
          positive: ['Later life milestones sometimes correlate with greater financial readiness'],
          tradeoff: ['Psychological burden of debt affects wellbeing and spending', 'Demographic effects compound over a generation'],
          assumption: 'Debt repayment takes 10+ years for many graduates.'
        }
      },
      {
        id: 'braindrain', label: 'Brain Drain\nRisk', change: '↑', dir: 'down',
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
        label: 'Financial Aid Available', reverse: true,
        min: 'Very Little', max: 'Generous',
        defaultVal: 35,
        affectedNodes: ['enrollment', 'debt'],
        description: 'More financial aid cushions the impact on enrollment and student debt.'
      },
      {
        id: 'economy',
        label: 'Job Market Strength', reverse: true,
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
      { label: 'Student Experience', change: '↑', dir: 'up', depth: 1, parentId: 'root',
        detail: { why: 'Changes in school routine or policy often directly affect how students experience their day.', positive: ['Can improve engagement and wellbeing'], tradeoff: ['Requires adjustment time and institutional support'], assumption: 'Schools adapt resources to match the change.' }},
      { label: 'Learning Outcomes', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
        detail: { why: 'Positive changes in the school environment tend to improve academic performance over time.', positive: ['Better focus', 'Improved attendance'], tradeoff: ['Benefits vary by student background and school type'], assumption: 'The change is implemented consistently.' }},
      { label: 'Teacher Workload', change: '→', dir: 'neutral', depth: 1, parentId: 'root',
        detail: { why: 'School changes often shift demands on teachers, for better or worse.', positive: ['May reduce admin burden if planned well'], tradeoff: ['May add stress if change is abrupt'], assumption: 'Teachers receive adequate training and support.' }},
      { label: 'Family Routines', change: '→', dir: 'neutral', depth: 2, parentId: 'n3',
        detail: { why: 'Any change in school schedule ripples into family life — pickups, meals, work schedules.', positive: ['Could align better with parents\' work schedules'], tradeoff: ['Disruption during transition period'], assumption: 'Sufficient notice is given to families.' }},
    ])
  },
  {
    keywords: ['money', 'salary', 'pay', 'income', 'tax', 'price', 'cost', 'rent', 'loan'],
    template: (input) => buildCustomScenario(input, [
      { label: 'Disposable Income', change: '↑', dir: 'up', depth: 1, parentId: 'root',
        detail: { why: 'Financial changes directly affect how much money people have available to spend or save.', positive: ['More spending power', 'Better savings potential'], tradeoff: ['Effect varies greatly by income level'], assumption: 'Individual circumstances are average across the population.' }},
      { label: 'Spending Behaviour', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
        detail: { why: 'More money typically leads to more consumption, which drives economic activity.', positive: ['Boosts local economy', 'Supports small businesses'], tradeoff: ['May contribute to inflation if demand outpaces supply'], assumption: 'Spending increase is gradual.' }},
      { label: 'Savings Rate', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
        detail: { why: 'Additional income can be saved, building financial security.', positive: ['Reduced financial stress', 'Better preparation for emergencies'], tradeoff: ['Requires discipline to save rather than spend'], assumption: 'Inflation does not erode savings value.' }},
      { label: 'Economic Confidence', change: '↑', dir: 'up', depth: 3, parentId: 'n2',
        detail: { why: 'When people feel financially secure, they make bolder economic decisions.', positive: ['Investment in education, housing, and business'], tradeoff: ['Over-confidence can lead to excessive risk-taking'], assumption: 'Change is sustained over multiple years.' }},
    ])
  },
  {
    keywords: ['health', 'hospital', 'doctor', 'medicine', 'exercise', 'diet', 'food', 'gym', 'sleep'],
    template: (input) => buildCustomScenario(input, [
      { label: 'Physical Health', change: '↑', dir: 'up', depth: 1, parentId: 'root',
        detail: { why: 'Lifestyle or system changes in health can directly improve physical outcomes.', positive: ['Reduced illness', 'Better long-term quality of life'], tradeoff: ['Changes take time to show measurable results'], assumption: 'Behaviour change is sustained consistently.' }},
      { label: 'Mental Wellbeing', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
        detail: { why: 'Physical health improvements usually carry mental health benefits too.', positive: ['Lower anxiety and depression rates', 'Better cognitive performance'], tradeoff: ['Access to mental health resources still needed'], assumption: 'Holistic approach includes both physical and mental care.' }},
      { label: 'Healthcare Costs', change: '↓', dir: 'down', depth: 2, parentId: 'n1',
        detail: { why: 'Healthier populations visit hospitals less, reducing strain on the health system.', positive: ['Reduced healthcare spending', 'Resources redirected to complex conditions'], tradeoff: ['Benefits accrue slowly over years, not immediately'], assumption: 'Preventive care is included in the health change.' }},
      { label: 'Productivity', change: '↑', dir: 'up', depth: 3, parentId: 'n2',
        detail: { why: 'Healthier, less stressed people perform better at work and in daily life.', positive: ['Economic gains from reduced sick days', 'Better quality of decisions and creativity'], tradeoff: ['Productivity gains take years to materialise at scale'], assumption: 'Workplaces support healthy behaviour through policy.' }},
    ])
  },
];

// Fallback generic template for any custom input
function buildCustomScenario(inputText, extraNodes) {
  const cleanInput = inputText.trim();
  const rootNode = {
    id: 'root', label: cleanInput.length > 40 ? cleanInput.substring(0, 40) + '…' : cleanInput,
    change: '→', dir: 'neutral', depth: 0,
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
    // A template cannot know whether the change helps or hurts, so it does not claim a direction.
    change: '→', dir: 'neutral',
    id: `n${i + 1}`,
    parentId: n.parentId === 'root' ? 'root' : `n${parseInt(n.parentId.replace('n', ''))}`
  }));

  return {
    id: 'custom_' + Date.now(),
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

/** Picks a built-in template for a typed question. Used when the AI is not available. */
export function matchCustomTemplate(text) {
  const lower = text.toLowerCase();
  for (const t of CUSTOM_TEMPLATES) {
    if (t.keywords.some(k => new RegExp(`\\b${k}(s|es|ing)?\\b`).test(lower))) {
      return t.template(text);
    }
  }
  // Generic fallback
  return buildCustomScenario(text, [
    { label: 'Immediate Impact', change: '→', dir: 'neutral', depth: 1, parentId: 'root',
      detail: { why: 'Any significant change creates an immediate first-order effect on those most directly involved.', positive: ['New possibilities open up', 'System adjusts to accommodate the change'], tradeoff: ['Disruption to existing patterns', 'Uncertainty during transition'], assumption: 'The change is implemented intentionally and not reversed.' }},
    { label: 'Behaviour Shifts', change: '↑', dir: 'up', depth: 2, parentId: 'n1',
      detail: { why: 'People adapt their behaviour in response to new conditions, creating second-order effects.', positive: ['Adaptation often brings innovation and resilience'], tradeoff: ['Not everyone adapts at the same pace'], assumption: 'People have access to the information and resources to adapt.' }},
    { label: 'System Response', change: '→', dir: 'neutral', depth: 2, parentId: 'n1',
      detail: { why: 'Institutions, markets, or social systems respond to protect stability or capitalise on the change.', positive: ['Systemic response can amplify positive effects'], tradeoff: ['Bureaucratic or market inertia can slow response'], assumption: 'Systemic response is proportional to the scale of change.' }},
    { label: 'Long-term Outcome', change: '↑', dir: 'up', depth: 3, parentId: 'n2',
      detail: { why: 'Over time, the cumulative effect of behaviour and system changes produces a lasting outcome.', positive: ['Positive changes compound over years', 'New normal establishes itself'], tradeoff: ['Unintended consequences may only emerge later'], assumption: 'Short-term disruption gives way to a new stable equilibrium.' }},
  ]);
}
