const teachers = [
    {
        id: 1,
        name: "Mr. Henderson",
        threatLevel: "critical",
        position: "History Teacher",
        behaviourPatterns: [
            "Spontaneous tangents about obscure historical events",
            "Projects documentaries instead of grading papers",
            "Has 47 different voices for historical figures"
        ],
        knownWeaknesses: [
            "Mentions of the Renaissance",
            "Student questions about 'why this matters'",
            "Coffee machine being broken"
        ],
        sightings: [
            "Library basement, surrounded by books from 1987",
            "Hallway, passionately explaining the Treaty of Westphalia to confused freshmen",
            "Staff room, rewatching Ken Burns documentaries"
        ],
        specialAbilities: [
            "Can turn any topic into a 45-minute lecture",
            "Remembers every student essay written since 2003",
            "Impeccable British accent on demand"
        ],
        classifiedNotes: "Subject demonstrates unprecedented knowledge retention and oratory skills. Recommend careful deployment near testing periods."
    },
    {
        id: 2,
        name: "Ms. Chen",
        threatLevel: "high",
        position: "Math Teacher",
        behaviourPatterns: [
            "Calculates tip percentages in her head",
            "Gets genuinely excited about prime numbers",
            "Corrects mathematical errors in movies"
        ],
        knownWeaknesses: [
            "Students who 'just want the answer'",
            "Calculators being used incorrectly",
            "Homework excuses involving weather"
        ],
        sightings: [
            "Standing at board at 7 AM with coffee, solving differential equations",
            "Parking lot, shaking head at grocery store receipt totals",
            "Lounge, explaining why the Fibonacci sequence appears in nature"
        ],
        specialAbilities: [
            "Can solve complex equations backwards",
            "Detects copied homework from 100 yards away",
            "Maintains perfect whiteboard penmanship under pressure"
        ],
        classifiedNotes: "Asset displays superhuman ability to make abstract concepts comprehensible. Keep supplied with new markers."
    },
    {
        id: 3,
        name: "Coach Martinez",
        threatLevel: "medium",
        position: "PE Teacher & Athletics Director",
        behaviourPatterns: [
            "Speaks in sports metaphors exclusively",
            "Remembers stats from games from 15 years ago",
            "Wears school spirit apparel 365 days/year"
        ],
        knownWeaknesses: [
            "Losing seasons",
            "Students who don't make effort",
            "Any criticism of the school mascot"
        ],
        sightings: [
            "Gymnasium, running drills at 6:30 AM",
            "Stadium bleachers during games, wearing headset",
            "Staff meetings, proposing athletic solutions to academic problems"
        ],
        specialAbilities: [
            "Can motivate anyone to do anything",
            "Knows every student's athletic history",
            "Can blow a whistle that stops conversations city-wide"
        ],
        classifiedNotes: "Subject's motivational techniques are highly effective. Consider for team-building initiatives."
    },
    {
        id: 4,
        name: "Dr. Patel",
        threatLevel: "critical",
        position: "Physics Teacher",
        behaviourPatterns: [
            "Explains everything using physics principles",
            "Performs dangerous experiments with alarming enthusiasm",
            "Questions the structural integrity of buildings"
        ],
        knownWeaknesses: [
            "Pseudoscience on the internet",
            "Students who break equipment",
            "Lack of funding for lab materials"
        ],
        sightings: [
            "Lab at midnight, conducting unauthorized experiments",
            "Cafeteria, explaining why gravity affects your sandwich",
            "Parking lot, measuring tire pressure of vehicles"
        ],
        specialAbilities: [
            "Can make fire without matches",
            "Predicts weather patterns using hand calculations",
            "Accidentally creates plasma on Thursdays"
        ],
        classifiedNotes: "WARNING: Subject has demonstrated unpredictable behavior. Recommend hazmat team on standby."
    },
    {
        id: 5,
        name: "Ms. Rodriguez",
        threatLevel: "low",
        position: "English Teacher",
        behaviourPatterns: [
            "Corrects grammar in casual conversation",
            "Cries during poetry readings",
            "Has read every book in the library"
        ],
        knownWeaknesses: [
            "Poor grammar on social media",
            "Students who don't read assignments",
            "Misquoted literary references"
        ],
        sightings: [
            "Library, adding annotations to every book",
            "Classroom, reading passages aloud with dramatic flair",
            "Coffee shop, writing in a leather journal"
        ],
        specialAbilities: [
            "Can identify any book by opening to random page",
            "Remembers every student essay ever written",
            "Has never given a grade above A- (maintains standards)"
        ],
        classifiedNotes: "Subject maintains highest academic standards. Recommend for curriculum development."
    },
    {
        id: 6,
        name: "Mr. Thompson",
        threatLevel: "medium",
        position: "Art Teacher",
        behaviourPatterns: [
            "Speaks in color theory at random moments",
            "Has paint stains on clothing from previous decade",
            "Sees artistic potential in everything"
        ],
        knownWeaknesses: [
            "Students who 'can't draw'",
            "Budget cuts to art programs",
            "Criticism of abstract art"
        ],
        sightings: [
            "Art room with 47 projects in progress simultaneously",
            "Staff meeting, silently observing people's fashion choices",
            "Hallway, rearranging notice boards for aesthetic reasons"
        ],
        specialAbilities: [
            "Can create masterpiece from recycled materials",
            "Teaches art while wearing a beret unironically",
            "Can convince anyone their stick figure is 'modernist'"
        ],
        classifiedNotes: "Asset's creative problem-solving approaches are unconventional but effective."
    },
    {
        id: 7,
        name: "Mr. Kim",
        threatLevel: "high",
        position: "Computer Science Teacher",
        behaviourPatterns: [
            "Speaks fluent in code",
            "Hacks school system (for debugging purposes)",
            "Has 7 monitors in classroom"
        ],
        knownWeaknesses: [
            "Windows updates",
            "Students who copy-paste code",
            "Requests to 'make it pop more'"
        ],
        sightings: [
            "Computer lab, typing at incomprehensible speed",
            "Server room, muttering about bandwidth",
            "Staff room, troubleshooting everyone's personal devices"
        ],
        specialAbilities: [
            "Can identify code quality by sound alone",
            "Has memorized Stack Overflow",
            "Can fix any technical problem while blindfolded"
        ],
        classifiedNotes: "[REDACTED] - Recommend immediate promotion to IT department."
    },
    {
        id: 8,
        name: "Mrs. Wilson",
        threatLevel: "low",
        position: "Guidance Counselor",
        behaviourPatterns: [
            "Listens to everyone's problems indefinitely",
            "Has snacks in desk for every emergency",
            "Remembers every student's parents' names"
        ],
        knownWeaknesses: [
            "Students in distress",
            "Underutilized resources in school",
            "Seeing potential in troubled students"
        ],
        sightings: [
            "Office, door always open to students",
            "Administrative meetings, advocating for students",
            "Parking lot, waving goodbye to graduates"
        ],
        specialAbilities: [
            "Can talk anyone out of making rash decisions",
            "Knows which students need the extra encouragement",
            "Maintains perfect organizational system (color-coded)"
        ],
        classifiedNotes: "Subject's empathy levels exceed normal parameters. Recommend for crisis management."
    }
];