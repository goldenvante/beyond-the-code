const base = import.meta.env.BASE_URL;

export const asset = (path) => `${base}${path.replace(/^\//, '')}`;

export const projects = [
    {
        slug: 'software-license-consolidation',
        number: '01',
        filter: 'application',
        category: 'INTERNAL PROJECT',
        name: 'Software License Consolidation',
        title: 'Software License Consolidation',
        summary: 'A Java application that consolidates Excel and CSV inventories into a unified Master Inventory.',
        image: asset('assets/images/software-license-consolidation.svg'),
        imageAlt: 'Abstract illustration of a Java application consolidating inventory records',
        description: [
            'Problem: inventory information is distributed across Excel and CSV files from different sources, with varying structures and information that needs to be brought together consistently.',
            'Solution: this Java application consolidates the inventory information to generate a Master Inventory.',
            'It automatically identifies the source of each file by its headers, reconciles users and enriches the records with a software license catalog.',
            'The application reads its configuration from Config.xlsx, processes files placed in the Entrada/ folder and generates the resulting inventory in the Salida/ folder.'
        ],
        meta: [
            { label: 'TECHNOLOGIES', value: 'Java 25 · Apache Maven · Apache POI · OpenCSV · FuzzyWuzzy · GraalVM Native Image · Log4j · JUnit · Excel · Office Suite' },
            { label: 'FOCUS', value: 'Inventory consolidation · Source detection · User reconciliation · License catalog enrichment · Technical configuration' },
            { label: 'WORK CONTEXT', value: 'Software License Consolidation · Internal application' }
        ],
        process: [
            {
                title: 'Handling different inventory sources',
                body: 'Excel and CSV inventories may come from different sources and use different structures. The application reads these files and evaluates their headers to identify the source of each file automatically.'
            },
            {
                title: 'Building the Master Inventory',
                body: 'The identified records are consolidated into a Master Inventory. User reconciliation connects related inventory entries, and the software license catalog enriches each record with additional license information.'
            },
            {
                title: 'Configuring file locations',
                body: 'Config.xlsx defines the application configuration. Source files are placed in the Entrada/ folder, and the generated results are written to the Salida/ folder.'
            },
            {
                title: 'Packaging and distribution',
                body: 'The application can be distributed as a self-contained JAR. GraalVM Native Image is available as an optional process for generating a native Windows .exe that does not require Java on the destination machine.'
            }
        ],
        liveUrl: null,
        internalProject: true,
        reflection: 'Organized data creates the foundation for clearer decisions and more reliable follow-up'
    },
    {
        slug: 'battleship',
        number: '02',
        filter: 'game',
        category: 'GAME',
        name: 'Battleship',
        title: 'Battleship',
        summary: 'A classic naval strategy game brought to life through code.',
        image: asset('assets/images/battleship.png'),
        imageAlt: 'Battleship game interface',
        description: [
            'A digital take on the classic Battleship game, built as part of The Odin Project curriculum.',
            'This project explores the logic behind a turn-based game, bringing together interactive gameplay, structured code and a visual interface. It was an opportunity to move beyond static web pages and experiment with JavaScript to create a more dynamic experience.'
        ],
        meta: [
            { label: 'TECHNOLOGIES', value: 'HTML · CSS · JavaScript' },
            { label: 'FOCUS', value: 'Game logic · DOM manipulation' },
            { label: 'PART OF', value: 'The Odin Project' }
        ],
        process: [
            {
                title: 'Thinking in logic',
                body: 'Translating the rules of Battleship into code, organizing game states and handling player interactions.'
            },
            {
                title: 'Building the experience',
                body: 'Connecting JavaScript logic with the DOM to make the interface respond to each action.'
            },
            {
                title: 'Learning through experimentation',
                body: 'Exploring how different parts of an application communicate and how to structure code for a more organized project.'
            }
        ],
        liveUrl: 'https://goldenvante.github.io/Battleship/',
        reflection: 'Every move has a consequence. Every interaction is an opportunity to learn'
    },
    {
        slug: 'weather-app',
        number: '03',
        filter: 'application',
        category: 'APPLICATION',
        name: 'Weather App',
        title: 'Weather App',
        summary: 'Turning real-time weather data into an accessible digital experience.',
        image: asset('assets/images/weather-app.png'),
        imageAlt: 'Weather App application interface',
        description: [
            'A weather application that transforms real-time weather data into a clear and accessible experience.',
            'Built as part of The Odin Project curriculum, this project explores how to retrieve and work with external data through an API, using JavaScript to process weather information and present it through an interactive interface.',
            'It was an opportunity to explore asynchronous operations, data handling and the connection between external services and the user experience.'
        ],
        meta: [
            { label: 'TECHNOLOGIES', value: 'HTML · CSS · JavaScript' },
            { label: 'FOCUS', value: 'API integration · Async JavaScript · Data handling' },
            { label: 'DATA SOURCE', value: 'Weather API' },
            { label: 'PART OF', value: 'The Odin Project' }
        ],
        process: [
            {
                title: 'Connecting to external data',
                body: 'Learning how to request information from a weather API and work with responses from an external service.'
            },
            {
                title: 'Working with asynchronous operations',
                body: 'Exploring how JavaScript handles requests and responses while keeping the application responsive.'
            },
            {
                title: 'Turning data into an experience',
                body: 'Organizing weather information and presenting it through an interface designed to make data easy to understand.'
            }
        ],
        liveUrl: 'https://goldenvante.github.io/WeatherApp/',
        reflection: 'Data becomes meaningful when it connects with the people who use it'
    },
    {
        slug: 'todo-list',
        number: '04',
        filter: 'application',
        category: 'APPLICATION',
        name: 'Todo List',
        title: 'Todo List',
        summary: 'Bringing structure and clarity to everyday tasks.',
        image: asset('assets/images/to-do-list.png'),
        imageAlt: 'Todo List application interface',
        description: [
            'A task management application designed to bring structure and clarity to everyday activities.',
            'Built as part of The Odin Project curriculum, this project explores how to organize information, manage user interactions and create a functional interface through JavaScript.',
            'It was an opportunity to work with application logic, data organization and the process of turning a simple idea into a practical digital tool.'
        ],
        meta: [
            { label: 'TECHNOLOGIES', value: 'HTML · CSS · JavaScript' },
            { label: 'FOCUS', value: 'DOM manipulation · Data organization · Application logic' },
            { label: 'PART OF', value: 'The Odin Project' }
        ],
        process: [
            {
                title: 'Structuring information',
                body: 'Exploring how to organize tasks and represent them within an application.'
            },
            {
                title: 'Managing interactions',
                body: 'Using JavaScript to handle user actions and keep the interface updated.'
            },
            {
                title: 'Building a practical tool',
                body: 'Bringing structure, functionality and visual design together to create a more organized experience.'
            }
        ],
        liveUrl: 'https://goldenvante.github.io/To-do-List/',
        reflection: 'Small actions create structure. Structure makes progress possible'
    },
    {
        slug: 'menu-restaurant',
        number: '05',
        filter: 'web-project',
        category: 'WEB PROJECT',
        name: 'Restaurant Menu',
        title: 'Restaurant Menu',
        summary: 'Designing a digital space where content meets visual experience.',
        image: asset('assets/images/menu-restaurant.png'),
        imageAlt: 'Restaurant Menu website interface',
        description: [
            'A restaurant website concept focused on presenting a menu through a clear and engaging digital experience.',
            'Built as part of The Odin Project curriculum, this project explores how to structure content, organize visual elements and create an interface that makes information easy to navigate.',
            'It was an opportunity to experiment with layout, reusable components and the relationship between visual presentation and usability.'
        ],
        meta: [
            { label: 'TECHNOLOGIES', value: 'HTML · CSS · JavaScript' },
            { label: 'FOCUS', value: 'Layout · Content organization · DOM manipulation' },
            { label: 'PART OF', value: 'The Odin Project' }
        ],
        process: [
            {
                title: 'Organizing content',
                body: 'Structuring menu information into clear sections and creating a consistent content hierarchy.'
            },
            {
                title: 'Designing the interface',
                body: 'Exploring layout, typography and visual elements to build an engaging presentation.'
            },
            {
                title: 'Connecting structure and interaction',
                body: 'Using JavaScript to organize interface content and create a cohesive browsing experience.'
            }
        ],
        liveUrl: 'https://goldenvante.github.io/Restaurant-Page/',
        reflection: 'Good design makes information easier to explore and experiences more meaningful'
    },
    {
        slug: 'sign-page',
        number: '06',
        filter: 'web-project',
        category: 'WEB PROJECT',
        name: 'Sign Page',
        title: 'Sign Page',
        summary: 'Creating a simple and intuitive experience through thoughtful design.',
        image: asset('assets/images/sign-page.png'),
        imageAlt: 'Sign Page website interface',
        description: [
            'A sign-up page designed to create a simple and intuitive user experience.',
            'Built as part of The Odin Project curriculum, this project explores the visual structure of forms, the organization of interface elements and the importance of clarity when collecting user information.',
            'It was an opportunity to focus on layout, visual hierarchy and the details that make an interface feel accessible and easy to use.'
        ],
        meta: [
            { label: 'TECHNOLOGIES', value: 'HTML · CSS' },
            { label: 'FOCUS', value: 'Forms · Layout · Visual hierarchy' },
            { label: 'PART OF', value: 'The Odin Project' }
        ],
        process: [
            {
                title: 'Structuring the interface',
                body: 'Organizing form elements and visual sections into a clear and consistent layout.'
            },
            {
                title: 'Creating visual hierarchy',
                body: 'Using spacing, typography and alignment to guide users through the interface.'
            },
            {
                title: 'Designing for usability',
                body: 'Exploring how small design decisions can make forms easier to understand and interact with.'
            }
        ],
        liveUrl: 'https://goldenvante.github.io/Sign-up-form/',
        reflection: "A good interface doesn't just collect information. It makes the experience feel effortless"
    }
];

export const projectFilters = [
    { value: 'all', label: 'All' },
    { value: 'game', label: 'Game' },
    { value: 'application', label: 'Application' },
    { value: 'web-project', label: 'Web Project' }
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);
