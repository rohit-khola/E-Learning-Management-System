// Original demo users and course content.
export const users = {
  "students": [
    {
      "id": "student1",
      "name": "Harshdeep Singh",
      "email": "harshdeep.singh@student.edu",
      "password": "student123",
      "role": "student",
      "avatar": "HS",
      "class": "Class AML1-A",
      "enrolledSubjects": [
        "math",
        "science",
        "english"
      ]
    },
    {
      "id": "student2",
      "name": "Vishal Khatri",
      "email": "vishal.khatri@student.edu",
      "password": "student123",
      "role": "student",
      "avatar": "VK",
      "class": "Class AML2-B",
      "enrolledSubjects": [
        "math",
        "science",
        "english"
      ]
    },
    {
      "id": "student3",
      "name": "Raj Gupta",
      "email": "raj.gupta@student.edu",
      "password": "student123",
      "role": "student",
      "avatar": "RG",
      "class": "Class AML1-B",
      "enrolledSubjects": [
        "math",
        "science"
      ]
    }
  ],
  "teachers": [
    {
      "id": "teacher1",
      "name": "Er. Navjot Singh Talwandi",
      "email": "navjot_talwandi@teacher.edu",
      "password": "teacher123",
      "role": "teacher",
      "avatar": "NS",
      "subjects": [
        "math"
      ],
      "classes": [
        "Class AML1-A",
        "Class AML1-B",
        "Class AML2-B"
      ]
    },
    {
      "id": "teacher2",
      "name": "Prof. Sant Kumar Maurya",
      "email": "sant_maurya@teacher.edu",
      "password": "teacher123",
      "role": "teacher",
      "avatar": "SK",
      "subjects": [
        "science"
      ],
      "classes": [
        "Class AML1-A",
        "Class AML1-B",
        "Class AML2-B"
      ]
    },
    {
      "id": "teacher3",
      "name": "Prof. Jaswinder Singh",
      "email": "jaswinder_singh@teacher.edu",
      "password": "teacher123",
      "role": "teacher",
      "avatar": "JS",
      "subjects": [
        "english"
      ],
      "classes": [
        "Class AML1-A",
        "Class AML2-B"
      ]
    }
  ],
  "admins": [
    {
      "id": "admin1",
      "name": "Rohit Khola",
      "email": "admin@lms.edu",
      "password": "admin123",
      "role": "admin",
      "avatar": "RK"
    }
  ]
};
export const subjects = [
  {
    "id": "math",
    "name": "Mathematics",
    "description": "Explore algebra, geometry, calculus and more",
    "icon": "Calculator",
    "color": "#3b82f6",
    "teacherId": "teacher1",
    "chapters": [
      {
        "id": "math-ch1",
        "title": "Introduction to Algebra",
        "order": 1,
        "content": "\n          <h1>Introduction to Algebra</h1>\n          <p>Algebra is a branch of mathematics that deals with symbols and the rules for manipulating those symbols. In algebra, those symbols represent quantities without fixed values, known as variables.</p>\n          \n          <h2>What is Algebra?</h2>\n          <p>Algebra uses letters and symbols to represent numbers and quantities in formulas and equations. The basic operations of algebra include addition, subtraction, multiplication, and division.</p>\n          \n          <h2>Variables and Constants</h2>\n          <p><strong>Variables</strong> are symbols (usually letters) that represent unknown values. For example, in the equation x + 5 = 10, x is a variable.</p>\n          <p><strong>Constants</strong> are fixed values that do not change. In the equation above, 5 and 10 are constants.</p>\n          \n          <h2>Basic Algebraic Expressions</h2>\n          <p>An algebraic expression is a combination of variables, constants, and operations. Examples include:</p>\n          <ul>\n            <li>3x + 2</li>\n            <li>5y - 7</li>\n            <li>2a + 3b - c</li>\n          </ul>\n          \n          <h2>Key Concepts</h2>\n          <ol>\n            <li><strong>Terms:</strong> Parts of an expression separated by + or - signs</li>\n            <li><strong>Coefficients:</strong> Numbers that multiply variables (e.g., 3 in 3x)</li>\n            <li><strong>Like Terms:</strong> Terms with the same variable raised to the same power</li>\n          </ol>\n          \n          <h2>Practice Problems</h2>\n          <p>Try simplifying these expressions:</p>\n          <ol>\n            <li>2x + 3x = ?</li>\n            <li>5y - 2y + 4 = ?</li>\n            <li>3a + 2b + a - b = ?</li>\n          </ol>\n        ",
        "estimatedTime": 30
      },
      {
        "id": "math-ch2",
        "title": "Linear Equations",
        "order": 2,
        "content": "\n          <h1>Linear Equations</h1>\n          <p>A linear equation is an algebraic equation in which each term is either a constant or the product of a constant and a single variable.</p>\n          \n          <h2>What is a Linear Equation?</h2>\n          <p>Linear equations can be written in the form ax + b = c, where a, b, and c are constants and x is the variable we want to solve for.</p>\n          \n          <h2>Solving Linear Equations</h2>\n          <p>To solve a linear equation, we need to isolate the variable on one side of the equation.</p>\n          \n          <h3>Example 1: Solve 2x + 5 = 11</h3>\n          <ol>\n            <li>Subtract 5 from both sides: 2x = 6</li>\n            <li>Divide both sides by 2: x = 3</li>\n          </ol>\n          \n          <h3>Example 2: Solve 3x - 7 = 14</h3>\n          <ol>\n            <li>Add 7 to both sides: 3x = 21</li>\n            <li>Divide both sides by 3: x = 7</li>\n          </ol>\n          \n          <h2>Properties Used in Solving Equations</h2>\n          <ul>\n            <li><strong>Addition Property:</strong> If a = b, then a + c = b + c</li>\n            <li><strong>Subtraction Property:</strong> If a = b, then a - c = b - c</li>\n            <li><strong>Multiplication Property:</strong> If a = b, then ac = bc</li>\n            <li><strong>Division Property:</strong> If a = b and c ≠ 0, then a/c = b/c</li>\n          </ul>\n        ",
        "estimatedTime": 45
      },
      {
        "id": "math-ch3",
        "title": "Quadratic Equations",
        "order": 3,
        "content": "\n          <h1>Quadratic Equations</h1>\n          <p>A quadratic equation is a second-degree polynomial equation in a single variable x, with the general form ax² + bx + c = 0.</p>\n          \n          <h2>Standard Form</h2>\n          <p>The standard form of a quadratic equation is: <strong>ax² + bx + c = 0</strong></p>\n          <p>Where a ≠ 0, and a, b, c are constants.</p>\n          \n          <h2>Methods of Solving Quadratic Equations</h2>\n          \n          <h3>1. Factoring</h3>\n          <p>If the quadratic can be factored, we can solve it by setting each factor equal to zero.</p>\n          <p>Example: x² - 5x + 6 = 0 factors to (x - 2)(x - 3) = 0</p>\n          <p>So x = 2 or x = 3</p>\n          \n          <h3>2. Quadratic Formula</h3>\n          <p>For any quadratic equation ax² + bx + c = 0:</p>\n          <p><strong>x = (-b ± √(b² - 4ac)) / 2a</strong></p>\n          \n          <h3>3. Completing the Square</h3>\n          <p>Transform the equation into a perfect square trinomial.</p>\n          \n          <h2>The Discriminant</h2>\n          <p>The discriminant is b² - 4ac and determines the nature of roots:</p>\n          <ul>\n            <li>If b² - 4ac > 0: Two distinct real roots</li>\n            <li>If b² - 4ac = 0: One repeated real root</li>\n            <li>If b² - 4ac < 0: No real roots (two complex roots)</li>\n          </ul>\n        ",
        "estimatedTime": 60
      },
      {
        "id": "math-ch4",
        "title": "Geometry Basics",
        "order": 4,
        "content": "\n          <h1>Geometry Basics</h1>\n          <p>Geometry is the branch of mathematics concerned with the properties and relations of points, lines, surfaces, and solids.</p>\n          \n          <h2>Points, Lines, and Planes</h2>\n          <p><strong>Point:</strong> A location in space with no dimension (no length, width, or height).</p>\n          <p><strong>Line:</strong> A straight path that extends infinitely in both directions.</p>\n          <p><strong>Plane:</strong> A flat surface that extends infinitely in all directions.</p>\n          \n          <h2>Angles</h2>\n          <p>An angle is formed when two rays share a common endpoint (vertex).</p>\n          <ul>\n            <li><strong>Acute Angle:</strong> Less than 90°</li>\n            <li><strong>Right Angle:</strong> Exactly 90°</li>\n            <li><strong>Obtuse Angle:</strong> Between 90° and 180°</li>\n            <li><strong>Straight Angle:</strong> Exactly 180°</li>\n          </ul>\n          \n          <h2>Triangles</h2>\n          <p>A triangle is a polygon with three sides and three angles.</p>\n          <h3>By Sides:</h3>\n          <ul>\n            <li><strong>Equilateral:</strong> All sides equal</li>\n            <li><strong>Isosceles:</strong> Two sides equal</li>\n            <li><strong>Scalene:</strong> No sides equal</li>\n          </ul>\n          \n          <h3>By Angles:</h3>\n          <ul>\n            <li><strong>Acute:</strong> All angles less than 90°</li>\n            <li><strong>Right:</strong> One angle equals 90°</li>\n            <li><strong>Obtuse:</strong> One angle greater than 90°</li>\n          </ul>\n        ",
        "estimatedTime": 40
      },
      {
        "id": "math-ch5",
        "title": "Trigonometry Introduction",
        "order": 5,
        "content": "\n          <h1>Introduction to Trigonometry</h1>\n          <p>Trigonometry is the study of relationships between the sides and angles of triangles.</p>\n          \n          <h2>Right Triangle Trigonometry</h2>\n          <p>In a right triangle, we define three primary trigonometric ratios:</p>\n          \n          <h3>The Three Basic Ratios</h3>\n          <ul>\n            <li><strong>Sine (sin):</strong> Opposite / Hypotenuse</li>\n            <li><strong>Cosine (cos):</strong> Adjacent / Hypotenuse</li>\n            <li><strong>Tangent (tan):</strong> Opposite / Adjacent</li>\n          </ul>\n          \n          <h2>SOH-CAH-TOA</h2>\n          <p>A helpful mnemonic to remember these ratios:</p>\n          <ul>\n            <li><strong>SOH:</strong> Sin = Opposite / Hypotenuse</li>\n            <li><strong>CAH:</strong> Cos = Adjacent / Hypotenuse</li>\n            <li><strong>TOA:</strong> Tan = Opposite / Adjacent</li>\n          </ul>\n          \n          <h2>Common Angle Values</h2>\n          <table border=\"1\" style=\"border-collapse: collapse; width: 100%;\">\n            <tr><th>Angle</th><th>Sin</th><th>Cos</th><th>Tan</th></tr>\n            <tr><td>0°</td><td>0</td><td>1</td><td>0</td></tr>\n            <tr><td>30°</td><td>1/2</td><td>√3/2</td><td>1/√3</td></tr>\n            <tr><td>45°</td><td>√2/2</td><td>√2/2</td><td>1</td></tr>\n            <tr><td>60°</td><td>√3/2</td><td>1/2</td><td>√3</td></tr>\n            <tr><td>90°</td><td>1</td><td>0</td><td>undefined</td></tr>\n          </table>\n        ",
        "estimatedTime": 50
      }
    ]
  },
  {
    "id": "science",
    "name": "Science",
    "description": "Discover biology, chemistry, and physics concepts",
    "icon": "FlaskConical",
    "color": "#10b981",
    "teacherId": "teacher2",
    "chapters": [
      {
        "id": "science-ch1",
        "title": "Cell Biology",
        "order": 1,
        "content": "\n          <h1>Cell Biology</h1>\n          <p>Cells are the basic structural and functional units of all living organisms. This chapter explores the fascinating world of cellular biology.</p>\n          \n          <h2>What is a Cell?</h2>\n          <p>A cell is the smallest unit of life that can replicate independently. All living things are made up of cells - from single-celled bacteria to complex organisms with trillions of cells.</p>\n          \n          <h2>Types of Cells</h2>\n          <h3>1. Prokaryotic Cells</h3>\n          <ul>\n            <li>No true nucleus (genetic material free in cytoplasm)</li>\n            <li>No membrane-bound organelles</li>\n            <li>Examples: Bacteria, Archaea</li>\n          </ul>\n          \n          <h3>2. Eukaryotic Cells</h3>\n          <ul>\n            <li>True nucleus containing DNA</li>\n            <li>Membrane-bound organelles</li>\n            <li>Examples: Animals, Plants, Fungi</li>\n          </ul>\n          \n          <h2>Cell Organelles</h2>\n          <ul>\n            <li><strong>Nucleus:</strong> Control center containing DNA</li>\n            <li><strong>Mitochondria:</strong> Powerhouse - produces energy (ATP)</li>\n            <li><strong>Ribosomes:</strong> Protein synthesis factories</li>\n            <li><strong>Endoplasmic Reticulum:</strong> Transport system</li>\n            <li><strong>Golgi Apparatus:</strong> Packaging and shipping center</li>\n            <li><strong>Cell Membrane:</strong> Protective boundary</li>\n          </ul>\n        ",
        "estimatedTime": 35
      },
      {
        "id": "science-ch2",
        "title": "Photosynthesis",
        "order": 2,
        "content": "\n          <h1>Photosynthesis</h1>\n          <p>Photosynthesis is the process by which plants, algae, and some bacteria convert light energy into chemical energy stored in glucose.</p>\n          \n          <h2>The Basic Equation</h2>\n          <p><strong>6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂</strong></p>\n          <p>Carbon dioxide + Water + Light → Glucose + Oxygen</p>\n          \n          <h2>Where Does It Happen?</h2>\n          <p>Photosynthesis occurs in the <strong>chloroplasts</strong>, specifically in structures called <strong>thylakoids</strong>.</p>\n          \n          <h2>Two Stages of Photosynthesis</h2>\n          \n          <h3>1. Light-Dependent Reactions</h3>\n          <ul>\n            <li>Occur in the thylakoid membranes</li>\n            <li>Require light directly</li>\n            <li>Water is split, releasing oxygen</li>\n            <li>ATP and NADPH are produced</li>\n          </ul>\n          \n          <h3>2. Light-Independent Reactions (Calvin Cycle)</h3>\n          <ul>\n            <li>Occur in the stroma</li>\n            <li>Do not directly require light</li>\n            <li>CO₂ is fixed into glucose</li>\n            <li>Uses ATP and NADPH from light reactions</li>\n          </ul>\n          \n          <h2>Importance of Photosynthesis</h2>\n          <ol>\n            <li>Produces oxygen for respiration</li>\n            <li>Creates food (glucose) for plants</li>\n            <li>Base of most food chains</li>\n            <li>Removes CO₂ from atmosphere</li>\n          </ol>\n        ",
        "estimatedTime": 40
      },
      {
        "id": "science-ch3",
        "title": "Forces and Motion",
        "order": 3,
        "content": "\n          <h1>Forces and Motion</h1>\n          <p>Understanding how objects move and what causes them to move is fundamental to physics.</p>\n          \n          <h2>What is Force?</h2>\n          <p>A force is a push or pull that can change an object's motion, shape, or direction. Forces are measured in Newtons (N).</p>\n          \n          <h2>Newton's Laws of Motion</h2>\n          \n          <h3>First Law (Law of Inertia)</h3>\n          <p>An object at rest stays at rest, and an object in motion stays in motion with the same speed and direction, unless acted upon by an unbalanced force.</p>\n          \n          <h3>Second Law (F = ma)</h3>\n          <p>The acceleration of an object depends on the net force acting on it and its mass.</p>\n          <p><strong>Force = Mass × Acceleration</strong></p>\n          \n          <h3>Third Law (Action-Reaction)</h3>\n          <p>For every action, there is an equal and opposite reaction.</p>\n          \n          <h2>Types of Forces</h2>\n          <ul>\n            <li><strong>Gravity:</strong> Pulls objects toward Earth</li>\n            <li><strong>Friction:</strong> Opposes motion between surfaces</li>\n            <li><strong>Normal Force:</strong> Support force perpendicular to surface</li>\n            <li><strong>Applied Force:</strong> Force applied by a person or object</li>\n            <li><strong>Tension:</strong> Force transmitted through a rope or string</li>\n          </ul>\n        ",
        "estimatedTime": 45
      },
      {
        "id": "science-ch4",
        "title": "Chemical Reactions",
        "order": 4,
        "content": "\n          <h1>Chemical Reactions</h1>\n          <p>A chemical reaction occurs when substances interact to form new substances with different properties.</p>\n          \n          <h2>Signs of a Chemical Reaction</h2>\n          <ul>\n            <li>Color change</li>\n            <li>Gas production (bubbles)</li>\n            <li>Temperature change</li>\n            <li>Precipitate formation</li>\n            <li>Light emission</li>\n          </ul>\n          \n          <h2>Types of Chemical Reactions</h2>\n          \n          <h3>1. Synthesis (Combination)</h3>\n          <p>Two or more substances combine to form a new compound.</p>\n          <p>A + B → AB</p>\n          \n          <h3>2. Decomposition</h3>\n          <p>A compound breaks down into simpler substances.</p>\n          <p>AB → A + B</p>\n          \n          <h3>3. Single Replacement</h3>\n          <p>One element replaces another in a compound.</p>\n          <p>A + BC → AC + B</p>\n          \n          <h3>4. Double Replacement</h3>\n          <p>Elements in two compounds switch places.</p>\n          <p>AB + CD → AD + CB</p>\n          \n          <h3>5. Combustion</h3>\n          <p>A substance reacts with oxygen, releasing energy.</p>\n          <p>Fuel + O₂ → CO₂ + H₂O + Energy</p>\n          \n          <h2>Balancing Equations</h2>\n          <p>The law of conservation of mass states that matter cannot be created or destroyed. Chemical equations must be balanced to reflect this.</p>\n        ",
        "estimatedTime": 50
      }
    ]
  },
  {
    "id": "english",
    "name": "English",
    "description": "Master grammar, writing, and literature",
    "icon": "BookOpen",
    "color": "#f59e0b",
    "teacherId": "teacher3",
    "chapters": [
      {
        "id": "english-ch1",
        "title": "Parts of Speech",
        "order": 1,
        "content": "\n          <h1>Parts of Speech</h1>\n          <p>Understanding the parts of speech is fundamental to mastering English grammar. Every word in the English language belongs to one of eight parts of speech.</p>\n          \n          <h2>The Eight Parts of Speech</h2>\n          \n          <h3>1. Nouns</h3>\n          <p>Words that name people, places, things, or ideas.</p>\n          <p>Examples: teacher, Paris, book, freedom</p>\n          \n          <h3>2. Pronouns</h3>\n          <p>Words that replace nouns.</p>\n          <p>Examples: he, she, it, they, who, which</p>\n          \n          <h3>3. Verbs</h3>\n          <p>Words that express action or state of being.</p>\n          <p>Examples: run, think, is, become</p>\n          \n          <h3>4. Adjectives</h3>\n          <p>Words that describe or modify nouns.</p>\n          <p>Examples: beautiful, tall, interesting, blue</p>\n          \n          <h3>5. Adverbs</h3>\n          <p>Words that modify verbs, adjectives, or other adverbs.</p>\n          <p>Examples: quickly, very, well, often</p>\n          \n          <h3>6. Prepositions</h3>\n          <p>Words that show relationships between nouns/pronouns and other words.</p>\n          <p>Examples: in, on, at, between, under</p>\n          \n          <h3>7. Conjunctions</h3>\n          <p>Words that connect words, phrases, or clauses.</p>\n          <p>Examples: and, but, or, because, although</p>\n          \n          <h3>8. Interjections</h3>\n          <p>Words that express strong emotion.</p>\n          <p>Examples: Wow! Ouch! Hey! Congratulations!</p>\n        ",
        "estimatedTime": 30
      },
      {
        "id": "english-ch2",
        "title": "Sentence Structure",
        "order": 2,
        "content": "\n          <h1>Sentence Structure</h1>\n          <p>Understanding sentence structure helps you write clearly and effectively.</p>\n          \n          <h2>Basic Sentence Components</h2>\n          <ul>\n            <li><strong>Subject:</strong> Who or what the sentence is about</li>\n            <li><strong>Predicate:</strong> What the subject does or is</li>\n            <li><strong>Object:</strong> Receives the action of the verb</li>\n          </ul>\n          \n          <h2>Types of Sentences by Structure</h2>\n          \n          <h3>1. Simple Sentence</h3>\n          <p>Contains one independent clause.</p>\n          <p>Example: The cat sleeps on the couch.</p>\n          \n          <h3>2. Compound Sentence</h3>\n          <p>Contains two or more independent clauses joined by a conjunction.</p>\n          <p>Example: The cat sleeps, and the dog plays outside.</p>\n          \n          <h3>3. Complex Sentence</h3>\n          <p>Contains one independent clause and at least one dependent clause.</p>\n          <p>Example: When it rains, the cat sleeps on the couch.</p>\n          \n          <h3>4. Compound-Complex Sentence</h3>\n          <p>Contains multiple independent clauses and at least one dependent clause.</p>\n          <p>Example: When it rains, the cat sleeps on the couch, and the dog stays inside.</p>\n          \n          <h2>Types of Sentences by Purpose</h2>\n          <ul>\n            <li><strong>Declarative:</strong> Makes a statement (ends with .)</li>\n            <li><strong>Interrogative:</strong> Asks a question (ends with ?)</li>\n            <li><strong>Imperative:</strong> Gives a command (ends with . or !)</li>\n            <li><strong>Exclamatory:</strong> Expresses strong emotion (ends with !)</li>\n          </ul>\n        ",
        "estimatedTime": 35
      },
      {
        "id": "english-ch3",
        "title": "Essay Writing",
        "order": 3,
        "content": "\n          <h1>Essay Writing</h1>\n          <p>An essay is a piece of writing that presents your ideas on a specific topic in an organized manner.</p>\n          \n          <h2>Essay Structure</h2>\n          \n          <h3>1. Introduction</h3>\n          <ul>\n            <li>Hook: Grab the reader's attention</li>\n            <li>Background: Provide context</li>\n            <li>Thesis Statement: State your main argument</li>\n          </ul>\n          \n          <h3>2. Body Paragraphs</h3>\n          <p>Each paragraph should focus on one main idea that supports your thesis.</p>\n          <ul>\n            <li>Topic Sentence: Introduces the paragraph's main idea</li>\n            <li>Supporting Evidence: Facts, examples, quotes</li>\n            <li>Analysis: Explain how evidence supports your point</li>\n            <li>Transition: Connect to the next paragraph</li>\n          </ul>\n          \n          <h3>3. Conclusion</h3>\n          <ul>\n            <li>Restate thesis (in different words)</li>\n            <li>Summarize main points</li>\n            <li>End with a memorable final thought</li>\n          </ul>\n          \n          <h2>Types of Essays</h2>\n          <ol>\n            <li><strong>Narrative:</strong> Tells a story</li>\n            <li><strong>Descriptive:</strong> Describes something in detail</li>\n            <li><strong>Expository:</strong> Explains or informs</li>\n            <li><strong>Persuasive:</strong> Convinces the reader</li>\n            <li><strong>Argumentative:</strong> Presents and defends a position</li>\n          </ol>\n          \n          <h2>Writing Tips</h2>\n          <ul>\n            <li>Plan before you write</li>\n            <li>Use clear, specific language</li>\n            <li>Vary sentence structure</li>\n            <li>Edit and revise your work</li>\n          </ul>\n        ",
        "estimatedTime": 45
      }
    ]
  }
];
