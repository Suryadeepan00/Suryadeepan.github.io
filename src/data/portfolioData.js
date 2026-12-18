const CURRENT_CGPA = '8.1';
const COLLEGE_NAME = 'Excel Engineering College';

export const profile = {
  name: 'Suryadeepan S',
  shortName: 'Suryadeepan',
  role: 'Java Backend & Full Stack Developer',
  degreeHeadline: 'B.Tech in Artificial Intelligence & Data Science',
  graduationBadge: "B.Tech AI & DS '26",
  cgpa: CURRENT_CGPA,
  college: COLLEGE_NAME,
  countryCode: 'INDIA',
  tagline:
    'B.Tech graduate in Artificial Intelligence and Data Science specializing in Java backend and full-stack development with Spring Boot, Spring Data JPA, REST APIs, MySQL, and Python.',
  careerObjective:
    'B.Tech graduate in Artificial Intelligence and Data Science with hands-on experience developing REST APIs using Java, Spring Boot, Spring Data JPA, and MySQL. Built QueueWise, a queue-management backend with token lifecycle operations and real-time updates using Server-Sent Events. Seeking an entry-level Java developer or software developer role.',
  bioParagraphs: [
    `I am a B.Tech graduate in Artificial Intelligence and Data Science (2023–2026, CGPA ${CURRENT_CGPA}) from ${COLLEGE_NAME}, Namakkal, with a strong engineering foundation built earlier through a Diploma in Automobile Engineering.`,
    'My primary focus is building reliable, cleanly layered backend systems using Java, Spring Boot, Spring MVC, Spring Data JPA, and MySQL. From designing token state-machine workflows with Server-Sent Events in QueueWise to implementing duplicate-safe REST APIs in the Student Enquiry & Demo Booking System, I enjoy structuring software into maintainable controller, service, repository, and model layers.',
    'During my Java Full Stack training at Besant Technologies, I gained hands-on experience across the whole application stack. On the backend, I built REST APIs and business logic using Java, with SQL and MySQL for data storage. On the frontend, I worked with HTML, CSS, JavaScript, and React to create responsive interfaces that consume those APIs. This gave me practical end-to-end context on how the pieces of a web application fit together.'
  ],
  location: 'Bengaluru, Karnataka, India-(open to relocate)',
  footerLocation: 'Bengaluru, Karnataka, India (open to relocate)',
  availability: 'Open to Entry-Level Java / Full Stack Developer Roles',
  phone: '+91 8300877437',
  email: 'suryadeepan18@gmail.com',
  linkedinHandle: 'suryadeepan-srinivasan-10b11428b',
  linkedinUrl: 'https://www.linkedin.com/in/suryadeepan-srinivasan-10b11428b',
  githubHandle: 'Suryadeepan00',
  githubUrl: 'https://github.com/Suryadeepan00',
  languages: ['Tamil', 'English']
};

export const highlights = [
  { label: 'Education', value: 'B.Tech AI & DS', detail: `CGPA ${CURRENT_CGPA} · 2023–2026` },
  { label: 'Core Focus', value: 'Java & Spring Boot', detail: 'REST APIs · JPA · MySQL' },
  { label: 'Experience', value: 'VEI Technologies', detail: 'Full Stack Intern · May 2025' },
  { label: 'Certifications', value: 'Oracle & MySQL', detail: 'Java Foundations · SQL' }
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['Java', 'SQL', 'JavaScript', 'Python (Basic)']
  },
  {
    id: 'backend',
    title: 'Backend Technologies',
    items: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'REST APIs', 'Server-Sent Events (SSE)']
  },
  {
    id: 'database',
    title: 'Database',
    items: ['MySQL', 'SQL Queries', 'Database Design', 'CRUD & Joins', 'Subqueries & Constraints']
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    items: [
      'Object-Oriented Programming',
      'Collections Framework',
      'Exception Handling',
      'Data Structures',
      'Layered Architecture'
    ]
  },
  {
    id: 'web',
    title: 'Web & UI Technologies',
    items: ['HTML', 'CSS', 'React', 'Node.js', 'Flask', 'Tkinter']
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    items: ['Git', 'Maven', 'Postman', 'JDBC']
  }
];

export const projects = [
  {
    id: 'queuewise',
    title: 'QueueWise — Queue Management API',
    date: 'Sep 2026',
    category: 'Java & Spring Boot',
    filterTags: ['Java & Spring Boot', 'SQL / MySQL'],
    summary:
      'A real-time queue management backend built with Spring Boot and MySQL featuring strict token lifecycle state transitions and live Server-Sent Events (SSE) streaming.',
    stack: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'MySQL', 'SSE'],
    highlights: [
      'Built REST endpoints to issue tokens, view the waiting queue, and move called tokens to completed or skipped states.',
      'Persisted token data in MySQL using Spring Data JPA and added responses for missing tokens and invalid status changes.',
      'Added a Server-Sent Events (SSE) endpoint for real-time queue updates.',
      'Structured the backend into controller, service, repository, and model layers.'
    ],
    architecture: {
      layers: ['Controller (REST + SSE Emitter)', 'Service (State Machine & Rules)', 'Repository (Spring Data JPA)', 'Model (MySQL Token Entity)'],
      endpoints: [
        'POST /api/tokens — Issue a new waiting queue token',
        'GET /api/tokens/waiting — View ordered waiting queue',
        'PATCH /api/tokens/{id}/call — Call next waiting token',
        'PATCH /api/tokens/{id}/complete — Mark called token as completed',
        'PATCH /api/tokens/{id}/skip — Mark called token as skipped',
        'GET /api/tokens/stream — Subscribe to real-time SSE queue events'
      ]
    },
    githubUrl: 'https://github.com/Suryadeepan00',
    featured: true
  },
  {
    id: 'student-enquiry',
    title: 'Student Enquiry & Demo Booking System',
    date: 'Oct 2026',
    category: 'Java & Spring Boot',
    filterTags: ['Java & Spring Boot', 'SQL / MySQL'],
    summary:
      'Layered Spring Boot REST API for managing student enquiries, demo session bookings, and counsellor follow-up workflows with duplicate-booking safeguards.',
    stack: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'MySQL', 'REST APIs'],
    highlights: [
      'Built REST APIs for student enquiries, demo bookings, and counsellor tracking.',
      'Added mobile-based student lookup, duplicate-booking prevention, and input validation.',
      'Organised the backend into controller, service, and repository layers.'
    ],
    architecture: {
      layers: ['Controller (Request Validation)', 'Service (Duplicate & Lookup Logic)', 'Repository (MySQL Queries)'],
      endpoints: [
        'POST /api/enquiries — Register and validate a new student enquiry',
        'GET /api/students/lookup?mobile=... — Mobile-based student profile lookup',
        'POST /api/bookings — Schedule demo with duplicate-booking prevention',
        'GET /api/counsellors/{id}/tracking — Track assigned enquiries & demo status'
      ]
    },
    githubUrl: 'https://github.com/Suryadeepan00',
    featured: true
  },
  {
    id: 'pluto-assistant',
    title: 'P.L.U.T.O — Personal Life Utility and Task Organizer',
    date: 'Dec 2025',
    category: 'Python & AI',
    filterTags: ['Python & AI'],
    summary:
      'Desktop-based AI personal assistant built in Python and Tkinter that integrates LLM capabilities for interactive task management and daily productivity workflows.',
    stack: ['Python', 'Tkinter', 'LLM Integration', 'Desktop GUI'],
    highlights: [
      'Developed a desktop-based AI personal assistant with an interactive graphical user interface using Tkinter.',
      'Integrated LLM capabilities to support task management, productivity assistance, and intelligent user interactions.',
      'Built GUI controls for entering requests and viewing assistant responses.'
    ],
    architecture: {
      layers: ['Tkinter GUI (Prompt Input & Response View)', 'Controller (Request Dispatch)', 'LLM Client (Productivity & Task Parsing)'],
      endpoints: [
        'Task Organizer — Parse natural language tasks into structured action items',
        'Interactive Prompt Loop — Responsive request submission and formatted response pane'
      ]
    },
    githubUrl: 'https://github.com/Suryadeepan00',
    featured: false
  },
  {
    id: 'heart-disease-prediction',
    title: 'Heart Disease Prediction Using Predictive Modeling',
    date: 'Apr 2025',
    category: 'Python & AI',
    filterTags: ['Python & AI', 'Full Stack'],
    summary:
      'Machine Learning web application combining a trained predictive model with a Flask backend and responsive HTML/CSS interface for evaluating patient health parameters.',
    stack: ['Python', 'Flask', 'Machine Learning', 'HTML', 'CSS'],
    highlights: [
      'Developed a Machine Learning web application to predict the likelihood of heart disease using patient health parameters.',
      'Built an intuitive user interface using HTML, CSS and integrated predictive models through Flask.',
      'Displayed prediction results in the web interface.'
    ],
    architecture: {
      layers: ['HTML/CSS Form UI', 'Flask Routing & Feature Preprocessing', 'Trained Predictive ML Model'],
      endpoints: [
        'GET / — Render clinical parameter intake interface',
        'POST /predict — Validate patient features, run model inference, and display risk output'
      ]
    },
    githubUrl: 'https://github.com/Suryadeepan00',
    featured: false
  }
];

export const experience = [
  {
    company: 'VEI Technologies',
    role: 'Full Stack Developer Intern',
    period: 'May 2025',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'React', 'MySQL'],
    points: [
      'Developed responsive web applications using HTML, CSS, JavaScript, Nodejs, React and MySQL.',
      'Collaborated on frontend development tasks and improved user experience through responsive design principles.',
      'Participated in frontend implementation and reviewed changes with the development team.'
    ]
  }
];

export const education = [
  {
    institution: COLLEGE_NAME,
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    score: `CGPA: ${CURRENT_CGPA}`,
    period: '2023 – 2026',
    location: 'Namakkal, India'
  },
  {
    institution: 'Excel Polytechnic College',
    degree: 'Diploma in Automobile Engineering',
    score: 'Percentage: 79%',
    period: '2018 – 2021',
    location: 'Namakkal, India'
  },
  {
    institution: 'Bharathiyar Matriculation School',
    degree: 'SSLC',
    score: 'Percentage: 76%',
    period: '2017 – 2018',
    location: 'Salem, India'
  }
];

export const certifications = [
  {
    title: 'Java Full Stack Development Certification',
    issuer: 'Besant Technologies',
    status: 'Completed',
    description:
      'Certified training in Java Full Stack Development with hands-on exposure to Core Java, Advanced Java, SQL, JDBC, web technologies, and Spring Boot.'
  },
  {
    title: 'Oracle Java Foundations Certification',
    issuer: 'Oracle',
    status: 'Completed',
    description:
      'Demonstrates foundational knowledge of Java programming and object-oriented programming concepts.'
  },
  {
    title: 'MySQL Certification',
    issuer: 'MySQL Training',
    status: 'Completed',
    description:
      'Hands-on knowledge of SQL queries, database design, CRUD operations, joins, subqueries, constraints, and data manipulation.'
  }
];

export const blogPosts = [
  {
    id: 'sse-queuewise-spring-boot',
    title: 'Real-Time Queue Updates in Spring Boot Using Server-Sent Events (SSE)',
    category: 'Java & Spring Boot',
    date: 'October 2026',
    readTime: '5 min read',
    tags: ['Spring Boot', 'SSE', 'REST APIs', 'QueueWise'],
    excerpt:
      'Why Server-Sent Events are a lightweight, reliable fit for one-way live queue dashboards compared to polling or full-duplex WebSockets—and how I wired SseEmitter with token lifecycle transitions.',
    sections: [
      {
        heading: 'The Problem with Polling a Waiting Queue',
        body: 'In a token-based queue system like QueueWise, lobby displays and counters need immediate visibility when a new token is issued, called, completed, or skipped. Repeatedly polling GET /api/tokens/waiting every second wastes database reads and introduces UI lag. Because updates flow strictly from server to client, Server-Sent Events (SSE) provide a clean HTTP-native streaming channel without WebSocket handshake overhead.'
      },
      {
        heading: 'Guarding Token Lifecycle Transitions',
        body: 'Before emitting an SSE event, the service layer enforces valid state transitions (for example, only a CALLED token can move to COMPLETED or SKIPPED). Missing token IDs or invalid transitions return structured HTTP 404 or 409/400 responses so clients never see inconsistent state broadcasts.'
      }
    ],
    codeTitle: 'QueueSseService.java (Conceptual Pattern)',
    codeLanguage: 'java',
    codeSnippet: `@GetMapping(value = "/api/tokens/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
public SseEmitter subscribeToQueue() {
    SseEmitter emitter = new SseEmitter(0L);
    emitters.add(emitter);
    emitter.onCompletion(() -> emitters.remove(emitter));
    emitter.onTimeout(() -> emitters.remove(emitter));
    return emitter;
}

public void broadcastQueueEvent(String eventName, TokenResponse payload) {
    for (SseEmitter emitter : emitters) {
        try {
            emitter.send(SseEmitter.event().name(eventName).data(payload));
        } catch (IOException ex) {
            emitters.remove(emitter);
        }
    }
}`
  },
  {
    id: 'layered-spring-boot-architecture',
    title: 'Structuring Maintainable Spring Boot APIs: Controller, Service & Repository Layers',
    category: 'Java & Spring Boot',
    date: 'October 2026',
    readTime: '4 min read',
    tags: ['Spring MVC', 'Spring Data JPA', 'Clean Code', 'Validation'],
    excerpt:
      'Lessons from building the Student Enquiry & Demo Booking System: keeping HTTP concerns in controllers, duplicate-booking rules in services, and persistence clean in JPA repositories.',
    sections: [
      {
        heading: 'Separation of Responsibilities',
        body: 'When APIs grow beyond simple CRUD—such as looking up a student by mobile number and blocking duplicate demo bookings—putting business rules inside controllers quickly turns endpoints into tangled code. Keeping controllers focused on request binding, Bean Validation, and HTTP status mapping leaves the service layer clean and testable.'
      },
      {
        heading: 'Preventing Duplicate Bookings Safely',
        body: 'In the Student Enquiry & Demo Booking System, mobile-based lookup checks whether an active demo booking already exists before persisting a new record. Combining service-level validation with MySQL constraints ensures consistency even under concurrent requests.'
      }
    ],
    codeTitle: 'BookingService.java (Validation & Lookup Flow)',
    codeLanguage: 'java',
    codeSnippet: `@Transactional
public DemoBookingResponse createBooking(DemoBookingRequest request) {
    Student student = studentRepository.findByMobile(request.getMobile())
        .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

    boolean alreadyBooked = bookingRepository
        .existsByStudentIdAndStatus(student.getId(), BookingStatus.SCHEDULED);

    if (alreadyBooked) {
        throw new DuplicateBookingException("Active demo booking already exists");
    }
    return toResponse(bookingRepository.save(DemoBooking.from(student, request)));
}`
  },
  {
    id: 'mysql-constraints-joins-backend',
    title: 'From MySQL Constraints to Spring Data JPA: Avoiding Data Integrity Bugs Early',
    category: 'Database & SQL',
    date: 'September 2026',
    readTime: '4 min read',
    tags: ['MySQL', 'SQL', 'Spring Data JPA', 'Database Design'],
    excerpt:
      'How relational schema design—NOT NULL, UNIQUE constraints, foreign keys, and targeted joins—acts as the final safety net behind Java backend services.',
    sections: [
      {
        heading: 'Let the Database Enforce Invariants',
        body: 'Application-level checks are essential for friendly API error messages, but database-level constraints (UNIQUE keys on mobile numbers or active token constraints, NOT NULL columns, and foreign-key relationships) guarantee data integrity regardless of which service or script writes to MySQL.'
      },
      {
        heading: 'Choosing Clean Queries for Counsellor Tracking',
        body: 'Understanding SQL joins, subqueries, and indexing directly improves how you design Spring Data JPA repository methods—avoiding unnecessary N+1 queries when fetching student enquiries alongside assigned counsellor tracking records.'
      }
    ],
    codeTitle: 'schema.sql (Relational Constraints Example)',
    codeLanguage: 'sql',
    codeSnippet: `CREATE TABLE students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    mobile VARCHAR(15) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE demo_bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    counsellor_name VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL,
    CONSTRAINT fk_booking_student FOREIGN KEY (student_id) REFERENCES students(id)
);`
  },
  {
    id: 'bridging-python-ml-flask',
    title: 'Bridging Python ML Models and Web Interfaces with Flask',
    category: 'Python & AI',
    date: 'August 2026',
    readTime: '4 min read',
    tags: ['Python', 'Flask', 'Machine Learning', 'AI & DS'],
    excerpt:
      'Takeaways from packaging predictive modeling into a usable web app for Heart Disease Prediction—and how AI & Data Science fundamentals complement backend engineering.',
    sections: [
      {
        heading: 'Turning Notebooks into Interactive Tools',
        body: 'A predictive model only becomes useful to end users when wrapped in a clear intake workflow. Using Flask, form inputs from HTML/CSS can be validated, ordered into the exact feature vector expected by the trained model, and returned as an understandable prediction result.'
      },
      {
        heading: 'Extending AI to Desktop Utility (P.L.U.T.O)',
        body: 'In P.L.U.T.O, integrating LLM responses into a Tkinter desktop UI reinforced a core principle from backend engineering: always decouple the UI event loop from model inference and handle malformed or empty inputs gracefully.'
      }
    ],
    codeTitle: 'app.py (Flask Inference Route Pattern)',
    codeLanguage: 'python',
    codeSnippet: `@app.route("/predict", methods=["POST"])
def predict():
    features = extract_patient_features(request.form)
    prediction = model.predict([features])[0]
    risk_label = "Elevated Risk" if prediction == 1 else "Low Risk"
    return render_template("result.html", prediction=risk_label)`
  }
];
