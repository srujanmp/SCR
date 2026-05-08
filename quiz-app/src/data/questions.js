// Shuffle array function
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Question Parser
const parseQuestions = (text) => {
  const questions = [];
  const lines = text.split('\n');
  
  let currentQuestion = '';
  let options = [];
  let answer = null;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (!line) {
      // Empty line - check if we have a complete question
      if (currentQuestion && options.length === 4 && answer) {
        // Find the correct answer option
        const answerLetter = answer.charAt(0); // Get first character (A, B, C, or D)
        const correctOption = options.find(opt => opt.charAt(0) === answerLetter);
        
        // Shuffle the options
        const shuffledOptions = shuffleArray(options);
        
        // Find where the correct answer ended up after shuffling
        const correctAnswer = shuffledOptions.find(opt => opt.charAt(0) === answerLetter);
        
        questions.push({
          question: currentQuestion,
          options: shuffledOptions,
          correctAnswer: correctAnswer,
        });
        currentQuestion = '';
        options = [];
        answer = null;
      }
      continue;
    }
    
    // Check if this is an ANSWER line
    if (line.startsWith('ANSWER:')) {
      answer = line.replace('ANSWER:', '').trim();
    }
    // Check if this is an option line (A), B), C), D))
    else if (line.match(/^[A-D]\)/)) {
      options.push(line);
    }
    // If we don't have options yet, this is part of the question
    else if (options.length === 0) {
      currentQuestion += (currentQuestion ? ' ' : '') + line;
    }
    // If we have options but less than 4, and no answer yet, this could still be part of question
    else if (options.length < 4 && !answer) {
      // This might be multi-line option content, but since options are A-D, skip
      continue;
    }
  }
  
  // Add last question if exists
  if (currentQuestion && options.length === 4 && answer) {
    // Find the correct answer option
    const answerLetter = answer.charAt(0); // Get first character (A, B, C, or D)
    const correctOption = options.find(opt => opt.charAt(0) === answerLetter);
    
    // Shuffle the options
    const shuffledOptions = shuffleArray(options);
    
    // Find where the correct answer ended up after shuffling
    const correctAnswer = shuffledOptions.find(opt => opt.charAt(0) === answerLetter);
    
    questions.push({
      question: currentQuestion,
      options: shuffledOptions,
      correctAnswer: correctAnswer,
    });
  }
  
  return questions;
};

// MSE-I Questions (from questions-SCR1-MSE-I-20250906-1241.txt) - ALL QUESTIONS
const mse1Full = `Which among the following is not a form of diversity in India?
A) None of the these
B) Geographical diversity
C) Linguistic diversity
D) Religious diversity
ANSWER: A

Marriage of high caste man with a low caste woman is called.......................
A) Hypogamy
B) Hypergamy
C) Monogamy
D) Endogamy
ANSWER: A

Which of the following is/are not a factor determining the Rural Livelihood Diversification? 1. Age 2. Consumption habits and preferences 3. Access to the Credit facility and ability to borrow Dependency Ratio
A) 1, 3, and 4 only
B) 2 only
C) 1 and 3 only
D) 1, 2, and 4 only
ANSWER: A

'De Jure Possession' with respect to the ownership of land means ..............
A) Possession in the eyes of law with legal title to the land ownership
B) Mere occupation and use of land and property
C) Ownership of the land for being in possession for relatively longer period
D) All of these
ANSWER: A

The formal ownership rights/presumptive titling is based on legal documents such as ............
A) All of these
B) Sale Deed
C) Tax Receipts
D) Record of Rights
ANSWER: A

Which of the following Act aims at 'digitization' of land records?
A) 'Draft Model of Land Title Act, 2019' by NITI Aayog.
B) National Sample Survey Report, 2019
C) Land Redistribution and Reforms Policy, 2007
D) Forest Rishts Act, 2006
ANSWER: A

Which of the following grants equal rights to the women of Hindu community to the ancestral property"
A) Hindu Succession (Amendment) Act, 2005
B) Hindu Marriage and Succession Act, 2005
C) Draft Model of Land Titles Act, 2019
D) Land Redistribution and Reforms Policy, 2007
ANSWER: A

The percentage amount of water locked up in glaciers is ............... of the water on earth.
A) 0.02
B) 0.05
C) 0.03
D) 0.97
ANSWER: A

Which of the following is not a water management method?
A) Artificial rains and feeding
B) Desiltation
C) Afforestation
D) All of these
ANSWER: A

The Water (Prevention and Control of Pollution) Act was enacted in ............... to provide for the prevention and control of water pollution, and for the maintaining or restoring of wholesomeness of water in the country.
A) 1974
B) 1997
C) 2003
D) 2021
ANSWER: A

Animal husbandry refers .........................
A) to livestock raising and selective breeding
B) to aquaculture
C) Commercial exploitation of animals
D) None of these
ANSWER: A

Apiculture and Pisciculture related to the following respectively.
A) Bee Farming and Fish Farming
B) Fish Farming and Bee Farming
C) Bee Farming and Dairy Farming
D) Poultry Farming and Fish Farming
ANSWER: A

When a man marries the sister of his death wife is called......................
A) C. Sororate
B) Exogamy
C) B. Endogamy
D) D. Levirate
ANSWER: A

JAM Trinity for rural non-farm livelihood promotion means.....................
A) Jan Dhan, Aadhar and Mobile
B) Job, Achievement and Money
C) Jan Dhan, Account and Money
D) None of these
ANSWER: A

'Skill India' campaign was launched in ..................
A) 2015
B) 2020
C) 2018
D) 2022
ANSWER: A

NRLM means
A) National Rural Livelihood Mission
B) National Rural Labour Mission
C) National Rural Legislative Mission
D) None of these
ANSWER: A

Rural marketing is nowadays understood through the axes of 4A's which are
A) Availability, Affordability, Acceptability, and Awareness
B) Availability, Affordability, Acceptability, and Ability
C) Availability, Affordability, Ability, and Awareness
D) Availability, Ability, Acceptability, and Awareness
ANSWER: A

Which of the following is/are the challenges of Rural Marketing?
A) All of these
B) Dispersed markets
C) Lack of communication and transport facilities
D) Prevalence of spurious brands and seasonal demand
ANSWER: A

Which of the following factors may bring changes in marriage system?
A) Modern education
B) Traditional values
C) Customs
D) Folkways
ANSWER: A

Private property in land introduced in India during ..................
A) British period
B) Ancient period
C) Medieval period
D) After Independence
ANSWER: A

Fragmentation of land may not lead to .......................
A) Higher production
B) Less yielding
C) Poverty
D) Growth of indebtedness
ANSWER: A

The example of non-cultivating owners of land is .........................
A) Absentee landlord
B) Farmers
C) Peasants
D) None of the above
ANSWER: A

The full form of OBC is........................
A) Other Backward Class
B) Other Backward Caste
C) Over Backward Class
D) Over Backward Caste
ANSWER: A

Common territory is a feature of ............................
A) ST
B) SC
C) OBC
D) All of the above
ANSWER: A

Geographical isolation is a problem for ..............................
A) Tribe
B) Caste
C) Class
D) Religion
ANSWER: A

Which of the following statement is NOT correct about Pradhan Mantra Kaushal Vikas Yojna?
A) It will provide training to 300 million youths.
B) It was launched in March 2015.
C) It will be implemented by the ministry of skill development and entrepreneurship.
D) It will focus on the class X and class XII students.
ANSWER: A

Caste is not a/an ......................
A) Exogamous system
B) Endogamous system
C) Hereditary system
D) Hierarchical system
ANSWER: A

Launching of Sansad Adarsh Gram Yojna is related to the................
A) Jai Prakash Narayan
B) Vallabh Bhai Patel
C) Deen Dayal Upadhyay
D) Mahatma Gandhi
ANSWER: A

Jawahar Gram Samriddhi Yojna was launched in...................
A) 2001
B) 1999
C) 1996
D) 1995
ANSWER: A

"TRYSEM" a Programme made for  the
A) Employment to Rural youths
B) Employment to Urban youths
C) Development of nutrition intake in the food of poor of the country.
D) Providing road connectivity to the villages
ANSWER: A

When National Horticulture Mission was launched?
A) 2005
B) 2001
C) 2010
D) 2007
ANSWER: A

A scientific distinction between rural and urban community can be made on the basis of ..........
A) density of population
B) area covered
C) occupation followed by people.
D) None of these
ANSWER: A

Industrialization weakens the ......................
A) All of these
B) Role of religion in social life
C) Father's authority in the family
D) Caste system
ANSWER: A

Unlike village community, urban society lacks in .............................
A) Self - sufficiency
B) Secondary social control
C) Social tolerance
D) None of these
ANSWER: A

......................... is a self - contained unit where members share a sense of belonging and a common territorial base.
A) Community
B) Society
C) Association
D) None of these
ANSWER: A

is the term used to refer the relationship between human beings and their physical environment
A) Human ecology
B) Human physiology
C) Human environment
D) None of these
ANSWER: A

The change in village community may be seen in .................
A) All of these
B) Caste system
C) Jajmani system
D) Family system
ANSWER: A

Marriage of one man with several sisters is called .......................
A) Sororal polygyny
B) Monogamous marriage
C) Non-Sororal polygyny
D) Levirate
ANSWER: A

Why did villages in India tend to have more autonomy than villages in surrounding countries?
A) Villages in India were recognized as independent social units, each with their own council of leaders
B) Each village in India had its own army, which meant that villages had more political autonomy
C) Villages in India had higher income which meant that villages had more economic autonomy
D) None of these
ANSWER: A

Why are the villages in India witnessing a change in their overall economic activities?
A) All of these
B) Bigger families and less sources of income
C) Small agricultural lands with less productivity
D) After getting educated, the younger generation does not want to stay in the villages
ANSWER: A

In India, which of the following year the Department of Ministry for Women and Child development was formed?
A) 1985
B) 1983
C) 1987
D) 1991
ANSWER: A

Which of the following factors responsible for contributing in social change?
A) All of these
B) Cultural pluralism
C) Outstanding leadership
D) Technological development
ANSWER: A

There were several evil social practices like sati, child marriage, ban on widow remarriage, practice of polygamy, etc. which wes a matter of debate during.................
A) 19th Century
B) 17th Century
C) 18th Century
D) 20th Century
ANSWER: A

Schedule V and VI of the Indian constitution are related to...............
A) Protection of rights of tribals
B) Decide state boundaries between the states
C) Decide the powers and responsibilities of Panchayati Raj
D) Protection of minorities in the country
ANSWER: A

Which one of the following is not the basis of community?
A)  Common political ideology
B) Common locality
C) Community sentiment
D) Common way of life
ANSWER: A

Which among the following is the distinctive characteristic of human society?
A) Culture
B) Capacity to propagate offspring's
C) Aggressive behaviour
D) Self or We feeling
ANSWER: A

............................. is a socially defined position in a group or society.
A) Status
B) Role
C) Interaction
D) Deviance
ANSWER: A

Farming is the chief occupation of the people belonging to ......................
A) The agricultural classes
B) The pastoral classes
C) The commercial classes
D) None of the above
ANSWER: A

The Hindu Marriage Act was enacted in the year .......................
A) 1955
B) 1945
C) 1965
D) 1975
ANSWER: A

In an agrarian society, who are living by tilling the lands of others on a crop sharing basis?
A) Share croppers
B) Cultivators
C)  Overseers
D) Seasonal peasants
ANSWER: A

Patriarchal society means ......................
A) a society dominated by men
B) b) a society dominated by women
C) c) a society where there is equality between men and women
D) d) None of these
ANSWER: A

The Equal Remuneration Act, of _______ provides that equal wages should be paid to equal work.
A) 1976
B) 1977
C) 1986
D) 2021
ANSWER: A

The National Average of child sex ratio (number of girl children per thousand boys) in the country as per Census 2011 was ....................................
A) 914
B) 961
C) 944
D) 1020
ANSWER: A

........................... are those laws that deal with family-related matters such as marriage, divorce, adoption, inheritance, etc.
A) Family Laws
B) Law of Inheritance
C) Religious Laws
D) State Laws
ANSWER: A

Deforestation may reduce the chances of .............................
A) Rainfall
B) Soil Erosion
C) Landslides
D) All of these
ANSWER: A

What is the main significance of sustainable development?
A) to preserve the natural resources for the needs of the future generation
B) to exploit the available resource for rapid improvement
C) to increase the cost of available natural resources
D) to increase the reservoirs of natural resources
ANSWER: A

Which of the following is not a natural resource?
A) Electricity
B) Water
C) Air
D) Soil
ANSWER: A

Which sector is the backbone of Indian economy?
A) Agriculture sector
B) Industrial sector
C) Financial Sector
D) Tourism Sector
ANSWER: A

Which among the following does not belong to welfare schemes for the farmers?
A) Employee Referral Scheme
B) Kisan Credit Card Scheme
C) SHG Bank Linkage Programme
D) National Agricultural Insurance Scheme
ANSWER: A

Which of the following is not a feature of a village?
A) Impersonal relationship
B) Less population
C) Less diversity
D) Predominance of primary sector and allied activities
ANSWER: A

When was On Farm Water Management Scheme launched?
A) July 2000
B) March 2002
C) March 2004
D) January 2004
ANSWER: A

Which of the following is the major source of fresh water which is available in India?
A) Ground Water
B) Ocean Water
C) River Water
D) Pond Water
ANSWER: A

The rank of India in terms of water availability per person pain the world is......................
A) 133
B) 130
C) 131
D) 132
ANSWER: A

Ground water is accessed by
A) Drilling/Digging Wells
B) Drip Irrigation
C) Bamboo Irrigation
D) None of these
ANSWER: A

Which Is Not a Source of Fresh Water?
A) Oceans
B) Glaciers and ice sheets
C) Rivers
D) Surface run-off water
ANSWER: A

Which of the following is/are not causes of water scarcity?
A) Water harvesting techniques
B) Growing Population
C) Growing water intensive crops
D) Expansion of Irrigation facilities
ANSWER: A

The Ministry of Water Resources estimates total water demand rising to in 2025 is .............
A) 1093 BCM
B) 3003 BCM
C) 4053 BCM
D) 5083 BCM
ANSWER: A

Which Policy stipulates water allocation priorities?
A) National water policy
B) Jal Kranti Abhiyan
C) National mission for Ganga clean
D) Jal Shakti mission
ANSWER: A

The Water (Prevention and Control of Pollution) Act was enacted in the year ................
A) 1974
B) 1979
C) 2004
D) 1994
ANSWER: A

The rapid reduction in groundwater table in several regions in India is primarily the result is ....
A) Over exploitation of the ground water for irrigation
B) Climate change
C) Ground water use for domestic purposes
D) Lack of artificial recharge of ground water
ANSWER: A

'History of Human Marriage' is written by .....................
A) Westermarck
B) Malinowski
C) A.R. Desai
D) S.C. Dube
ANSWER: A

What is 'virtual water'?
A) The volume of water used in the production of goods and services
B) Wastewater generated from domestic activities
C) Water used for irrigation
D) None of these
ANSWER: A

A major portion of the rural population consists of ........................ income groups.
A) Low
B) Medium
C) High
D) None of these
ANSWER: A

Many companies are now turning their attention to ................. markets
A) Rural
B) Urban
C) Global
D) None of these
ANSWER: A

For rural marketing .............................. pricing is more suitable.
A) Penetration
B) Skimming
C) Going
D) None of these
ANSWER: A

Marketing research is a part of ............................. stage of rural marketing strategy.
A) Planning
B) Execution
C) Feedback
D) Implementation
ANSWER: A

White revolution relates to .....................
A) Dairy (Milk) farming
B) Agriculture
C) Aquaculture
D) Mineral resources
ANSWER: A

Green Revolution relates to .................
A) Agriculture
B) Dairy (Milk) farming
C) Aquaculture
D) Mineral resources
ANSWER: A

Blue revolution relates to ...................
A) Aquaculture
B) Agriculture
C) Milk production
D) Bee Keeping
ANSWER: A

Consider the following statements: 1) The Accelerated Irrigation Benefits Programme was launched during 1996-97 to provide loan assistance to poor farmers. 2) The Command Area Development Programme was launched in 1974-75 for the development of water-use efficiency. Which of these statements is/are correct?
A) 2 only
B) 1 only
C) Both 1 and 2
D) None of these
ANSWER: A

Unnat Bharat Ahiyaan is the flagship programme of the .........................
A) Ministry of Human Resource Development (MHRD)
B) Minstry of Women and Child Welfare
C) Ministry of Agriculture
D) Ministry of Rural Development
ANSWER: A

More women and less men may lead to ..................
A) Polygyny
B) Polygamy
C) Polyandry
D) None of the above
ANSWER: A

How many higher educational institutions have been identified for the implementation of Unnat Bharat Abhiyaan?
A) 750
B) 720
C) 710
D) 950
ANSWER: A

Which of the following is the 'National Coordinating Institute' for the implementation of Unnat Bharat Abhiyaan?
A) IIT Delhi
B) IIT Chenai
C) IIT Bombay
D) IISc Bangalore
ANSWER: A

The Unnat Bharat Abhiyaan is focused to promote development of rural areas based on .........
A) Ghandhian vision of 'rural republics' using local resources and decentralized eco-friendly technologies
B) Ghandian vision of religious tolerance and grama swaraj
C) Ghandian principle separation of politics from the influence of religion
D) All of these
ANSWER: A

Unnat Bharat Abhyaan has an intention to ................
A) To leverage knowledge and resources of premier educational and research institute in rural development
B) To build strong base of rural education in higher educational institutions
C) To inform the students about government schemes and programmes for rural development
D) None of these
ANSWER: A

Unnat Bharat Abhiyaan focus on intervention in the following areas of rural development: 1.       Human Resource Development 2.       Material/Economic Development
A) Both 1 and 2
B) 1 only
C) 2 only
D) Neither 1 nor 2
ANSWER: A

One of the following is not a characteristic of rural lifestyle.
A) Better job opportunity in MNCs and higher level of income
B) Lower population density
C) A smaller choice when it comes to shopping, medical services, etc.
D) All of these
ANSWER: A

'Pongal' and 'Baisakhi' are the harvest festival of the following states respectively.
A) Tamil Nadu and Punjab
B) Panjab and Karnataka
C) Tamil Nadu and Karnataka
D) Punjab and Tamil Nadu
ANSWER: A

'Geographical isolation' is one of the
A) One of the disparities faced by the rural people in India
B) Chronic health issues observed in rural areas of India
C) Method of punishment to the social offenders during traditional village life
D) None of these
ANSWER: A

One of the following is the basic unit of society.
A) Family
B) Non Governmental Organizations
C) Religious units
D) Social clubs
ANSWER: A

'Coresidentiality' means
A) that members of a family live under the same roof
B) that the residences are located in the same locality in the rural area
C) that they have joint ownership of property
D) that they eat together using a common kitchen
ANSWER: A

Which among the following is not an endogamous group?
A) Gotra
B) Caste
C) Varna
D) Religion
ANSWER: A

'Commensality' implies
A) that they eat together using a common kitchen
B) that the residences are located in the same locality in the rural area
C) that they have joint ownership of property
D) that members of a family live under the same roof
ANSWER: A

'Co-parcenary' means
A) that they have joint ownership of property
B) that the residences are located in the same locality in the rural area
C) that members of a family live under the same roof
D) that they eat together using a common kitchen
ANSWER: A

'Linear Settlement' means ....................
A) the houses are strung out, each surrounded by its own compound. However, there is little to physically demarcate where one village ends and another begins.
B) a tight cluster of houses is surrounded by the fields of the villagers.
C) simply a scattering of homesteads or clusters of two or three houses. In this case also physical demarcation of villages is not clear.
D) None of these
ANSWER: A

The biological and psychological function of a family include: 1. Reproduction 2. Division of Labour 3. Love and Affection Selection of Life mate
A) Both 1 and 3
B) 1 only
C) Both 1 and 2
D) All of these
ANSWER: A

Which of the following is not a social and economic function of a family? 1. Status establishment 2. Division of Labour 3. Love and Affection Selection of Life mate
A) 3 only
B) 1 only
C) Both 1 and 2
D) 4 only
ANSWER: A

Which of the following are the characteristics of caste system?
A) All of these
B) Restricted Food habits
C) Reinforcement by Religious Beliefs
D) Caste Associations
ANSWER: A

Caste and Gender are..............
A) Highly correlated
B) Not related
C) Caste has no influence on gender behaviour
D) None of these
ANSWER: A

Chastity of Women strongly related to ................
A) Caste status
B) Social behaviour of women
C) Religious practices
D) None of these
ANSWER: A

Rural Value System is primarily ....................................
A) Communitarian and relational
B) Individualistic
C) Self oriented
D) All of these
ANSWER: A

One of the following is the reward of Rural Value System.
A) Emotional Support
B) Economic dominance
C) Political Status in the society
D) None of these
ANSWER: A

Kinship relations established through blood is called ......................
A) Consanguineous
B) Affinal
C) Conjugal
D) None of the above
ANSWER: A

Which of the following underpins the existence of human society and civilization?
A) Nature
B) Regular source of income
C) Socio-economic status
D) Muscle and Money power
ANSWER: A

Which one of the following is a type of resource based on the sources of its origin?
A) Biotic and Abiotic resources
B) Potential Resources
C) Community Resources
D) All of these
ANSWER: A

Who stated 'Soul of India lives in her villages'.
A) Mahatma Gandhiji
B) Bala Gangadhara Tilak
C) Sardar Vallabha Bhai Patel
D) None of these
ANSWER: A

Gandhiji emphasised that all social property should be held in trust. This related to .............
A) Trusteeship
B) Panchayat Raj System
C) Democratic Decentralization
D) All of these
ANSWER: A

Which of the following related with development of Rural Road infrastructure?
A) Pradhan Mantri Gram Sadak Yojana (PMGSY)
B) Pradhan Mantri Kisan Samman Yojana (PMKSY)
C) Pradhan Mantri Awaas Yojana - Gramin (PMAY – G)
D) All of these
ANSWER: A

The Deendayal Upadhyaya Gram Jyoti Yojana (DDUGJY) was launched in ...........
A) 2015
B) 2021
C) 2020
D) 2019
ANSWER: A

The Pradhan Mantri Ujjwala Yojana (PMUY) aims to provide ..................
A) clean cooking fuel to rural poor
B) Electricity connection to rural households
C) Supply of pure and clear drinking water rural households
D) All of these
ANSWER: A

Which one of the following is instrumental Indian Green Revolution?
A) Shri M S Swaminathan
B) Former Prime Minister Smt. Indira Gandhi
C) Shri Varghese Kurian
D) None of these
ANSWER: A

Paramparagat Krishi Vikas Yojana (PKVY) was launched in 2015 by the Prime Minister Sri Narendra Modi regime to promote .........................
A) Organic farming
B) Cultivation of commercial crops
C) Dairy farming
D) None of these
ANSWER: A

Which of the following is/are determinants of Rural Livelihood? 1. Gender 2. Caste 3. Inherited livelihood Education and migration
A) All of these
B) 1 and 2 only
C) 1, 2, and 4 only
D) 2, 3, and 4 only
ANSWER: A`;

// MSE-II Questions (from questions-SCR1-MSE-II-20250906-1242.txt) - ALL QUESTIONS
const mse2Full = `Which of the following are the objectives of the Beti Bachao Beti Paddao scheme? 1. Prevent female infanticide 2. Prevent child marriages 3. Ensure protection of a girl child 4.Ensure education of a girl child
A) All
B) 1,3,4
C) 2,3,4,
D) 3 and 4
ANSWER: A

'Khap Panchayat' is an example of ..............
A) Traditional and non-official local institution participating in village administration
B) Government sponsored traditional private establishments of village administration
C) A form of government approved judicial institutions functioning in Indian village administration
D) None of these
ANSWER: A

Consider the following statements: 1. MGNREGS fulfills the constitutional rights in India 2. MGNREGA is to be implemented mainly by gram panchayats 3. The places where the recent unseasonal rain and hailstorms have affected crops the government will increase the number of work days under the Mahatma Gandhi National Rural Employment Guarantee Scheme from 100 to 200 days per year Which of these above statements are correct?
A) 1 and 2 only
B) 1 only
C) 1 and 3 only
D) 2 and 3 only
ANSWER: A

Which of the following can help in the development of human resource?
A) All of these
B) Skill development
C) Improving literacy and access to information
D) Training
ANSWER: A

Rural development aims at 1. Improving rural health facilities 2. Reducing poverty 3. Development of rural infrastructure
A) 1, 2, and 3
B) 1 only
C) 2 only
D) 1 and 3 only
ANSWER: A

One of the following started promoting Self Help Groups (SHGs) since 1992 with primary focus on empowerment of women and marginalized sections of the society.
A) National Bank for Agriculture and Rural Development (NABARD)
B) Reserve Bank of India (RBI)
C) Regional Rural Banks
D) Village Cooperative Societies
ANSWER: A

Which of the following problems faced by the Self Help Groups (SHGs)?
A) All of these
B) Inadequate financial assistance
C) Poor financial management
D) Lack of stability and unity
ANSWER: A

Which of the following committee connected with matters relating to Panchayat Raj system?
A) All of these
B) Balwant Rai Mehta Committe
C) Ashok Mehta Committee
D) G V K Rao Committee
ANSWER: A

Which of the following Constitutional Amendment Act provides for the establishment of Panchayats and Grama Sabha as the foundation of Panchayat Raj System?
A) 73rd Constitutional Amendment Act, 1992
B) 73rd Constitutional Amendment Act, 1990
C) 74th Constitutional Amendment Act, 1992
D) 74th Constitutional Amendment Act, 1994
ANSWER: A

Panchayat Raj is a
A) Three – tier system
B) Two – tier system
C) Single layer system
D) None of these
ANSWER: A

Not less than .............. of the total number of seats to be reserved for women, further not less than ..................... of the total number of offices for chairperson at all levels of the panchayat to be reserved for women.
A) One-third ; One-third
B) One –third and two-third
C) Two-third: One-third
D) One-third; one-fourth
ANSWER: A

Which of the Articles of Indian Constitution makes provisions for disqualifications from the panchayats membership?
A) Article 243F
B) Article 243B
C) Article 243J
D) Article 243K
ANSWER: A

Minimum age prescribed to contest in Panchayat elections is ............
A) 21 years
B) 25 years
C) 30 years
D) 18 years
ANSWER: A

Article ................enshrines the provisions with respect to elections of the Panchayats.
A) Article 243K
B) Article 243O
C) Article 243F
D) Article 243J
ANSWER: A

Which festival was organized on the theme of Beti Bachao Beti Padhao?
A) Kala Utsav
B) Kala Mahotsava
C) Mala Utsav
D) Jana Utsav
ANSWER: A

Article ................ bars the courts to interfere in the Panchayat Matters.
A) Article 243O
B) Article 243F
C) Article 243J
D) Article 243K
ANSWER: A

PESA Act means ...............
A) Panchayats Extension to Scheduled Area Act.
B) Panchayat Extension and Stipulated Activities Act.
C) People Empowerment and Skill Augmentation Act
D) None of these
ANSWER: A

Who is recognized as 'Father of Rural Development' in India?
A) S K Dey
B) Rabindranath Tagore
C) Raja Ram Mohan Roy
D) Sardar Vallabha Bai Patel
ANSWER: A

What is the Swachh Bharat Cess (SBC) rate shall be levied and collected in accordance with the provisions of Chapter VI of the Finance Act, 2015?
A) 0.5% of the value of taxable service
B) 1.5% of the value of taxable service
C) 0.75% of the value of taxable service
D) 0.25% of the value of taxable service
ANSWER: A

Which one of the following committees is not connected with Panchayat Raj system?
A) Drafting Committee
B) Balwant Rai Mehta Committee
C) Ashok Mehta Committee
D) GVK Rao Committee
ANSWER: A

Balwant Rai Mehta Committee for Panchayat Raj was appointed in the year ...................
A) 1957
B) 1968
C) 1947
D) 1950
ANSWER: A

Who is called as the 'Father of Panchayat Raj System' in India?
A) Balwant Rai Mehta
B) L M Singhvi
C) Ahsok Mehta
D) G V K Rao
ANSWER: A

Which is the primary and permanent body of Panchayat Raj system?
A) Gram Sabha
B) Standing Committee
C) Khap Panchayat
D) None of these
ANSWER: A

Who holds a record book of details like the map of the land, the crops that are grown there, the owner's name, etc.
A) Patwari (Land Measurer)
B) District Collector
C) Panchayat President
D) None of these
ANSWER: A

Sarva Shiksha Abhiyan (SSA) is a comprehensive and integrated flagship programme of Government of India to attain .................
A) Universal Elementary Education (UEE)
B) Quality Higher Education
C) Proficiency in Technical Education
D) Skill and Expertise in Medical Education
ANSWER: A

Which of the following is a nodal ministry for Beti Bachao Beti Padhao scheme?
A) Ministry of Women and Child Development
B) Ministry of Home Affairs
C) Ministry of Health and Family Welfare
D) Niti Ayog
ANSWER: A

Right to Education Act (RTE) came into force on ...........................
A) 01/04/2010
B) 22/04/2010
C) 11/04/2010
D) 01/04/2018
ANSWER: A

'Padhe Bharat Badhe Bharat' is a nation-wide sub-programme of ................
A) Sarva Siksha Abhiyan
B) Holistic Education
C) New Education Policy (NEP)
D) National Education Policy (NEP)
ANSWER: A

The NIPUN Bharat Mission was launched as part of ........................
A) Samagra Shiksha Abhiyan in 2021
B) Sarva Shiksha Abhiyan in 2021
C) National Education Policy (NEP) in 2021
D) None of these
ANSWER: A

A government of India initiative launched by the then Prime Minister Dr. Manmohan Singh to create a literate society through a variety of teaching–learning programmes for the non-literate and neo-literate of 15 years and above is called as ....................
A) Saakshar Bharat
B) Samagra Shiksha Abhiyan
C) Sarva Shiksha Abhiyan
D) Madhyamika Shiksha Abhiyan
ANSWER: A

Who was made as the brand ambassador of 'Beti Bachao Beti Padhao' initiative ..........
A) Olympian Sakshi Mallik
B) Olympian Nirav Chopra
C) Olympian Vijendra Kuman
D) Olympian Abhinav Bindra
ANSWER: A

Who started 'Selfie With Daughter' initiative?
A) Sunil Jaglan
B) Narendra Modi
C) Dr Manmohan Singh
D) Smt. Smriti Irani
ANSWER: A

Indian healthcare has evolved over the past three decades and is currently at a very critical juncture to achieve the 3As of healthcare; where 3As mean:
A) Affordability, Accessibility and Availability
B) Affordability, Accountability, Accuracy
C) Accessibility, Availability, Accountability
D) Accessibility, Authenticity, Accountability
ANSWER: A

'Ayushman Bharat' initiative aiming at achieving Universal Health Coverage was launched in the year .......................
A) 2018
B) 2021
C) 2015
D) 2022
ANSWER: A

National Health Protection Mission will have a defined benefit cover of ............... per family per year
A) Rs. 5 lakhs
B) Rs. 3 lakhs
C) Rs. 10 lakhs
D) Rs. 1.5 lakhs
ANSWER: A

India's largest National Health Protection Scheme has been implemented under the name .............
A) Ayushman Bharat
B) Samman Bharat
C) Adarsh Bharat
D) Nirmaan Bharat
ANSWER: A

Who gave the slogan 'Beti Bachao Beti Padhao'?
A) Prime Minister Sri Narendra Modi
B) Women and Child Development Minister Smriti Irani
C) Home Minister Amit Saha
D) None of these
ANSWER: A

Who will head the Ayushman Bharat National Health Protection Mission Council (AB-NHPMC) formed at national level to implement the scheme?
A) Minister of Health and Family Welfare
B) Prime Minister
C) Minister of Ayush
D) Chairman of NITI Ayog
ANSWER: A

The states and UTs are required to set up SHA for the implementation of the scheme. What does SHA stands for?
A) State Health Agency
B) Society Health Agency
C) Strategic Health Agency
D) Social Health Agency
ANSWER: A

The Ayushman Bharat aims to target about .................... beneficiaries under the scheme?
A) 10.74 crore
B) 100 crore
C) 10.47 crore
D) 10.65 crore
ANSWER: A

The government has partnered with which entity to make the process cashless?
A) NITI Ayog
B) Paytm
C) Reliance
D) None of these
ANSWER: A

Under the Ayushman Bharat programme, government has announced two major initiatives namely National Health Protection Scheme and Health and Wellness Centre as the two flagship programme with the aim to build New India by ..........................
A) 2022
B) 2021
C) 2030
D) 2047
ANSWER: A

With reference to 'Ayushman Bharat' initiative, which of the following statement is correct? 1. Under the Ayushman Bharat programme, government has announced two major initiatives namely National Health Protection Scheme and Health and Wellness Centre as the two flagship programme with the aim to build New India 2. The expenses incurred in this scheme are shared between the Centre and the States in 60:40 ratio.
A) Both 1 and 2
B) 1 only
C) 2 only
D) Neither 1 nor 2
ANSWER: A

Which of the following is linked with 'Ayushman Bharat' yojana?
A) ABHA
B) ASHA
C) USHA
D) None of these
ANSWER: A

ABHA stands for ........... in Ayushman Bharat.
A) Ayushman Bharat Health Account
B) All Body Health Assessment
C) Ayushman Bharat Health Assessment
D) Agreement of Body and Health Assessment
ANSWER: A

Who is eligible for ABHA ID card?
A) All Indian Citizens
B) Citizens with annual income below Rs. 5 lakhs
C) Citizens with BPL Card facility
D) SC, ST and EWS of the society
ANSWER: A

NDHM means .............
A) National Digital Health Mission
B) National Direct Health Medication
C) Natinal Digital Health Monitoring
D) National Doctors and Health Mentors
ANSWER: A

When did 'Beti Bachao Beti Padhao abhiyan' started?
A) 22/01/2015
B) 22/01/2016
C) 22/01/2017
D) 22/01/2018
ANSWER: A

With reference to Ayushman Bharat Pradhan Mantri Jana Arogya Yojana (AB-PMJAY) consider the following statements: 1. It has been launched to achieve Universal Health Coverage 2. It is the world's largest health insurance scheme fully financed by the government and the cost of implementation is shared between the Centre and the State at 60:40 ratio 3. It is applicable to the people aged 60 and above only
A) 1 and 2 only
B) 1 only
C) 1 and 3 only
D) 2 and 3 only
ANSWER: A

When the 'Swachh Bharat Abhiyan' initiated?
A) 2014
B) 2016
C) 2015
D) 2018
ANSWER: A

Swachh Bharat Mission' (Clean India Campaign) aims at: 1. Eliminate open defecation 2. Solid Waste Management
A) Both 1 and 2
B) 1 only
C) 2 only
D) Neither 1 nor 2
ANSWER: A

'Swachh Bharat Abhiyan' is a restructured version of ...............
A) 'Nirmal Bharat Abhiyan', 2009
B) Clean India Campaign, 2009
C) Clean City Campaign, 2009
D) None of these
ANSWER: A

Mahatma Gandhi's 150 birth anniversary celebrated on ...................
A) 02/10/2019
B) 02/10/2020
C) 02/10/2021
D) 02/10/2018
ANSWER: A

The 'Swachh Bharat Abhiyan' tagline 'Ek Kadam Swachhata Ki Aur' is given by ..........
A) Ms. Bhagyasri Sheth of Rajkot, Gujarat
B) Shri Anant Khasbardar of Kolhapur, Maharashtra
C) Sri Narendra Modi
D) M S Swaminathan
ANSWER: A

Who among the following has designed the logo of 'Swachh Bharat Abhiyan'?
A) Shri Anant Khasbardar of Kolhapur, Maharashtra
B) Sri Narendra Modi
C) M S Swaminathan
D) Ms. Bhagyasri Sheth of Rajkot, Gujarat
ANSWER: A

What is the budget amount fixed for Swachh Bharat Missin – Urban 2.0 will be effective from 2021 to 2026.
A) 1.41 lakh crores
B) 100 crores
C) 10.4 thousand crores
D) 75.1 thousand crores
ANSWER: A

Which one of the following as a civil servant who led the 'Swachh Bharat Mission'?
A) Parameswaran Iyer
B) Hari Chandana Dasari
C) Renu Raj
D) Kunwar Bai Yadav
ANSWER: A

At a rally in Champaran the Prime Minister called the campaign 'satyagraha se swachhagrah' in reference Gandhi Champaran Satyagrah launched on .............
A) 10/04/1916
B) 13/04/1919
C) 12/03/1931
D) None of these
ANSWER: A

Which is the National Girl Child Day?
A) 24/01/2022
B) 12/01/2022
C) 14/01/2022
D) 10/01/2022
ANSWER: A

In which place 'Clean India Mission' (Swachh Bharat Abhiyan) was officially launched?
A) Rajghat, New Delhi
B) Patna, Bihar
C) Lucknow, UP
D) Kurukshethra, Haryana
ANSWER: A

How many sub missions are there in 'Swachh Bharat Abhiyan'?
A) Two
B) Four
C) Six
D) Three
ANSWER: A

When was the Nirmal Bharat Abhiyan launched?
A) 2009
B) 2013
C) 2020
D) 2012
ANSWER: A

Which of the following is/are objectives of 'Swachh Bharat Abhiyan'?
A) All of these
B) To eliminate open defecation
C) Eradication of manual scavenging
D) Effective solid waste management
ANSWER: A

Which is the twitter hashtag used for 'Swachh Bharat Mission'?
A) #SwachhBharat
B) #SB
C) #SwachhB
D) #SBharat
ANSWER: A

On which day India observe the World Toilet Day?
A) 19/11/2022
B) 14/08/2022
C) 13/02/2022
D) 15/09/2022
ANSWER: A

Which is the first city in our country free of manual scavenging?
A) Alwar
B) Bharuch
C) Trichy
D) Jaipur
ANSWER: A

Which is the cleanest village of India?
A) Mawlynnong
B) Punsari
C) Dharani
D) Ballia
ANSWER: A

What is the tagline of Swachh Bharat Abhiyan?
A) Ek Kadam Swachhata Ki Ore
B) One India, Clean India
C) Swachh Bharat Mera Bharat
D) None of these
ANSWER: A

Which of the following committee recommended for Panchayat Raj system in India?
A) Balwant Rai Mehta Committee
B) Drafting Committee
C) Ashok Mehta Committee
D) None of these
ANSWER: A

'Beti Bachao Beti Padhao' launched in
A) Haryana
B) Rajastan
C) Punjab
D) Karnataka
ANSWER: A

Which of the following system is established on the basis of the direct election?
A) Panchayat Raj
B) Block Committee
C) Zilla Parishad
D) All of these
ANSWER: A

Which of the following Article of Indian Constitution is related to Panchayati Raj?
A) Article 243
B) Article 324
C) Article 326
D) Article 194
ANSWER: A

What was the main purpose behind bringing the Panchayati Raj system to India?
A) Decentralization of the political power to the common public in villages
B) Prevent the criminalization of politics
C) Development of villages
D) To reduce election expenses
ANSWER: A

Which schedule was added to the constitution by the 73rd Constitutional Amendment?
A) 11 Schedule
B) 8 Schedule
C) 12 Schedule
D) 10 Schedule
ANSWER: A

Which statement is not correct regarding "Gram Sabha"?
A) Its power is determined by the central government
B) It is a body consisting of persons registered in the electoral rolls of a village comprised within the area of the Panchayat level
C) It is a village assembly consisting of all the registered voters in the area of the Panchayat
D) Its powers and functions at the village level are like state legislature at the state level
ANSWER: A

Which statement is true about Panchayati Raj? 1. Its powers have been determined by the State Legislature 2. Minimum age should be 21 years to contest the election at the panchayat level 3. Election of the Panchayati Raj institutions is conducted under the guidance of the State Election Commission 4. It is a three-tier system with panchayats at the lower level, panchayats samiti at intermediaty or mandal level and Zilla Parishad at district level
A) All of these are true
B) 1 only
C) 2 and 4 only
D) 1 and 3 only
ANSWER: A

How many posts are reserved for women at all levels in the Panchayati Raj system?
A) One–third
B) One-fourth
C) Two-third
D) There is no reservation for women in Pachayat Raj system.
ANSWER: A

'Swachha Bharat Swachha Vidyalaya' (SBSV) campaign with the objective of cleanliness in schools run by the Ministry of .....................
A) Human Resource Development
B) Environment and Forest
C) Agriculture
D) Urban Development
ANSWER: A

What is the primary goal and focus of Swachha Bharat Mission?
A) Clean India
B) Digital India
C) Smart India
D) Skill India
ANSWER: A

When did the 'Skill India' or 'National Skills Development Mission of India' was launched?
A) 15/07/2015
B) 15/07/2018
C) 15/07/2016
D) None of these
ANSWER: A

Who designed the logo of 'Beti Bachao Beti Padhao' abhiyan?
A) Shri A J Raghuvendra
B) Sri Narendra Modi
C) Dr Manmohan Singh
D) None of these
ANSWER: A

Which of the following country entered into a partnership in Skill India programme?
A) UK
B) Bhutan
C) Russia
D) USA
ANSWER: A

SANKALP means .......................
A) Skill Acquisition and Knowledge Awareness for Livelihood Promotion Programme
B) Skill Awareness and Knowledge Awareness for Loan Processing Programme
C) Social Acquisition and Knowledge Acquisisition for Livelihood Promotion Programme
D) None of these
ANSWER: A

Skill India programmes are managed by .....................
A) National Skills Development Corporation of India (NSDC)
B) Urban Development Corporation of India
C) Labour Unions
D) None of these
ANSWER: A

Skill India Mission is associated with the Ministry of ..................
A) Skill Development and Entrepreneurship
B) Labour and Family Welfare
C) Human Resource Development
D) NITI Ayog
ANSWER: A

Which of the following is an initiative of Skill India Mission?
A) Pradhan Mantri Kaushal Vikas Yojana (PMKVY)
B) Food for Life Programme
C) Right to Education
D) Grammen Sadak Yojana
ANSWER: A

Consider the following statements about NRLM: 1. It promotes the Self-employment and Organization of the rural poor 2. It is supported by the World Bank with a credit of $ 1 Billion
A) Both 1 and 2
B) 1 only
C) 2 only
D) None of these
ANSWER: A

NRLM – Ajeevaka is launched by the Ministry of ....................
A) Rural Development
B) Labour and Family Welfare
C) Urban Development
D) Human Resource Development
ANSWER: A

This is a platform for sharing of experiences of SHGs and extends mutual support to improve the overall performance.
A) Cluster Level Forum
B) Community Level Forum
C) Common Leave Facility
D) None of these
ANSWER: A

NRLM follows ...................
A) Demand Driven Strategy
B) Supply Based Production Strategy
C) Income Driven Strategy
D) None of these
ANSWER: A

The World Bank (IBRD) in its World Development Report (2014) termed it as a "stellar example of rural development" Which one of the following initiative of the Central Government is termed as a 'stellar example of rural development' by the World Bank in its World Development Report, 2014?
A) NREGA, 2005
B) NRLM
C) Rural Livelihood Mission
D) None of these
ANSWER: A

Customary Village Councils (CVCs) are
A) Traditional, non-state and unofficial local bodies participating in rural administration
B) State sponsored organizations for local administration
C) Privately managed administrative bodies with government financial support
D) None of these
ANSWER: A

NREGA aims to enhance livelihood security in rural areas by providing at least ............ days of wage employment in a financial year to at least one member of every household whose adult members volunteer to do unskilled manual work.  
A) 100
B) 180
C) 200
D) 150
ANSWER: A

Under MNREGA scheme, who is mainly responsible as key functionary in implementing the schemes/works at village level?
A) Gram Rozgar Sahayak
B) Village Secretary
C) Gramin Vikas Adhikari
D) None of these
ANSWER: A

Which is the first state to employ the differently-abled, in MNREGA?
A) Tamilnadu
B) Keral
C) Gujarat
D) Karnataka
ANSWER: A

For how many years the registration of job card under MNREGA is valid?
A) Five
B) Four
C) Ten
D) For life time
ANSWER: A

Who selects the Social Audit Committee under MNREGA?
A) Grama Sabha
B) Members of Zilla Panchayat
C) District Collector
D) Minister for Rural Devlopment
ANSWER: A

Union Government increased workdays from 100 days to 150 days per year under MGNREGA in which state?
A) Tamil Nadu
B) Karnataka
C) Kerala
D) Bihar
ANSWER: A

In the cash benefits transferred last year under the Direct Benefits Transfer Scheme, the largest head under which DBT transfers were made was ..............................
A) MNREGA
B) LPG Subsidy
C) Fertilizer Subsidy
D) Compensation to farmers for the loss due to flood, drought, and other calamities, etc.
ANSWER: A

Which of the following is/are true regarding Pradhan Mantri Awaas Yojana — Gramin? 1. Cost of unit assistance to be shared between Central and State Governments in the ratio 75:25 in plain areas. 2. The beneficiary will be entitled to 90 days of unskilled labour from MGNREGA
A) 2 only
B) 1 only
C) Both 1 and 2
D) Neither 1 nor 2
ANSWER: A

The NDA Government has decided to increase the number of workdays under MGNREGA from 100 days to ....................... days in drought-affected areas.
A) 150
B) 120
C) 200
D) 280
ANSWER: A

National Mission for a Green India is merged with ...................................
A) MNREGA
B) National River Conservation Scheme
C) Swachh Bharat Abhiyan
D) National Afforestation Programme
ANSWER: A`;

// Unit-III Questions (from questions-SCR1-Unit-III-20250906-1242.txt) - ALL QUESTIONS
const unit3Full = `Regulation that arises to ensure that firm takes responsibility for the social cost of their products or production process stem from the government legislation of business in order to .............................
A) Protect the interest of the society
B) Protect companies from each other
C) Protect companies from unfair business practices
D) Protect the business from unfair consumers' demand
ANSWER: A

............................ depends of a product's perceived performance in delivering value relative to a buyer's expectations.
A) Customer's satisfaction
B) Product quality
C) Customer loyalty
D) Product Image branding
ANSWER: A

A Corporate company makes donations to charitable institutions; build recreational facilities for employees and their families, support educational institutions, orphanage, promotion of performing arts, and other activities. In CSR this dimension is known as ......................
A) Philanthropic responsibility
B) Legal responsibility
C) Economic responsibility
D) Ethical responsibility
ANSWER: A

What is meant by the phrase CSR?
A) Corporate Social Responsibility
B) Company Social Responsibility
C) Corporate Society Responsibility
D) Company Society Responsibility
ANSWER: A

What is the enlightened self-interest model of CSR?
A) That it is in an organization's own best interest to act in an ethical way
B) That it is in an organization's own best interest to put itself first rather than its ethics
C) That it is in an organization's best interest to consider what a shareholder would want
D) That it is in an organization's own best interest to follow the legislation and abide by the law
ANSWER: A

What is Triple Bottom Line?
A) An accounting tool that looks at the impact on people, planet and profits
B) A management strategy which states all the attention should be on profits
C) An accounting tool that looks at cost, profit and loss
D) A management strategy which focuses on corporate social responsibility
ANSWER: A

Which of the following would most effectively act as the primary objective of a business enterprise/organization?
A) To make a profit
B) To procure resources
C) To communicate with shareholders/stakeholders
D) To mediate between the organization and the environment
ANSWER: A

Which of the following does the term Corporate Social Responsibility relate to?
A) All of these
B) Ethical conduct
C) Environmental practice
D) Community investment
ANSWER: A

Who are Organizational Stakeholders?
A) All of these
B) Government
C) Employees
D) Customers
ANSWER: A

Which of the following related to the concept of business ethics?
A) Right to Information Act
B) Food Act
C) Building regulations
D) All of these
ANSWER: A

A high commitment to environmental issues include all the following except ...................
A) Green Washing
B) Risk analysis
C) Stakeholder analysis
D) Strategic sustainability auditing
ANSWER: A

The defenders of the sustainability approach of the Corporate Social Responsibility (CSR) point out that  1. All economic activities exist within the biosphere that support life 2. The success of the business is judged only against profitability 3. People have a strong ethical duty to cause no harm and only a prime facie duty to prevent harm 4. The sole responsibility of the business is to fulfill the economic functions they were deserved to serve and the customer service is the most important purpose of the business Choose the most appropriate answer given from the below.
A) 1 only
B) 2 only
C) 4 only
D) 1, 3 and 4 only
ANSWER: A

The acronym CSR stands for...............
A) Corporate Social Responsibility
B) Corporate Search and Reuse
C) Corporate Sensitive Reliability
D) Corporate Social Reality
ANSWER: A

Which of the following is not an underlying principles of Corporate Governance Combined Code of Practice?
A) Acceptability
B) Openness
C) Integrity
D) Accountability
ANSWER: A

What is the minimum amount of average net profit that companies should invest under CSR activities?
A) 0.02
B) 0.002
C) 0.005
D) 0.05
ANSWER: A

Which clause of the Companies Act, 2013 makes Corporate Social Responsibility (CSR) mandatory?
A) 135
B) 153
C) 125
D) 150
ANSWER: A

What should be the net worth of the companies to be under the preview of Companies Act, 2013?
A) Rs. 500 crore
B) Rs. 1000 Crore
C) Rs. 5 Crore
D) Rs. 100 Crore
ANSWER: A

What concern do Corporate Social Responsibility (CSR) address?
A) Social and Environmental
B) Ethical and regulatory guidelines
C) Moral and Ethical
D) Monetary and Profit
ANSWER: A

Who is popularly recognised as the 'Father of Corporate Social Responsibility' in India being instrumental in framing and issuing the CSR guidelines to Public Sector Undertakings (PSE)?
A) Bhaskar Chatterjee
B) Former Prime Minister Dr Manmohan Singh
C) V K Kurian
D) M S Swaminathan
ANSWER: A

Which of the following are the parts of the Corporate Social Responsibility (CSR) to consumers? 1. Reasonable chances and proper system for accomplishment and promotion 2. To supply goods at reasonable prices even when there is sellers market (i.e., the market where the demand is more and supply is less) 3. Improving the efficiency of the business operation 4. To provide an opportunity of being heard and redress genuine grievances
A) 2 and 4 only
B) 1 only
C) 2 only
D) 1, 3 and 4 only
ANSWER: A

With reference to Corporate Social Responsibility (CSR) which of the following statements is/are true? 1. Companies (Corporate Social Responsibility) Rules, 2014 introduces mandatory CSR  2. Under section 135 of the Companies Act, 2013 every company having a net-worth atleast Rs. 500 crore, turnover of Rs. 1000 crore or more, or a minimum net profit of Rs.5 crore during the immediately preceding financial year has to make CSR expenditure 3. Companies covered under this will have to spend atleast 1% of their annual net profit in the activities under CSR
A) 1 and 2 only
B) 1 and 3 only
C) 2 and 3 only
D) 1, 2 and 3
ANSWER: A

As per Carrol Model, the four levels of Corporate Social Responsibility (CSR) are ...................
A) Philanthropic, economic, legal, ethical
B) Physical, economic, legal, ethical
C) Physical, economic, social, legal
D) Philanthropic, economic, social, legal
ANSWER: A

With reference to the Corporate Social Responsibility (CSR) which of the following statements is/are true? 1. Companies Act, 2014 includes mandatory CSR 2. Companies covered under this act have to spend atleast 1% of their annual net profit on activities under CSR
A) Neither 1 nor 2
B) Both 1 and 2
C) 1 only
D) 2 only
ANSWER: A

Select the correct sequence of the following CSR eligibility criteria and spending as per the provisions of the Indian Companies Act, 2013.  1. Positive net worth of Rs. 500 crores or more 2. 2% of the average profit to be spent on activities under CSR  3. Net profit of Rs. 5 crore or more in a given financial year  4. Turnover of Rs. 1000 crore or more  5. Penal action for non-compliance
A) 1, 4, 3, 2 and 5
B) 2, 4, 1, 3,and 5
C) 1, 4, 2, 3 and 5
D) 1, 2, 4, 3 and 5
ANSWER: A

Corporate Social Responsibility is the continuing commitment by the business to behave ethically and contribute to.................  1. Political awareness, social security and inclusion 2. Public health, education and literacy  3. Maintaining ecological balances and protecting environment  4. Gender diversity, profiteering and market controlling  5. Rendering, sponsoring, and donating to social and charitable activities Choose the correct answer from the options given below.
A) 2, 3, and 5 only
B) 1, 2, 3, and 5 only
C) 1 and 4 only
D) 1, 3, and 5 only
ANSWER: A

Corporate Social Responsibility (CSR) means........................
A) Compliance of ecological and social responsibility of the companies and organizations
B) Dealing with complications of social life
C) Corporate life having social responsibility
D) All of these
ANSWER: A`;

export const questionsData = {
  unit1: parseQuestions(mse1Full),
  unit2: parseQuestions(mse2Full),
  unit3: parseQuestions(unit3Full),
};
