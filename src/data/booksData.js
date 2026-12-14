import { GOOGLE_BOOKS_DATASET } from './googleBooksDataset.js';
export { GOOGLE_BOOKS_DATASET };

export const DEFAULT_DATASET_KEY = 'AIzaSyB4nNLGgA7AZxjw23jnSLWGGbmprbbEVVU';

export const CURATED_BOOKS = [
  {
    id: 'b1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    genre: 'Fiction',
    price: 499,
    originalPrice: 699,
    rating: 4.8,
    reviewsCount: 342,
    badge: 'Bestseller',
    format: 'Hardcover',
    pages: 304,
    publishedYear: 2020,
    isbn: '978-0525559474',
    publisher: 'Viking Press',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
    description: 'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?',
    authorBio: 'Matt Haig is the number one bestselling author of Reasons to Stay Alive and Notes on a Nervous Planet, along with several award-winning novels for children and adults.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'A moving philosophical novel exploring the burden of regret and the beauty of ordinary life. Nora Seed gets the magical chance to experience infinite parallel lives—from rockstar to glaciologist—ultimately realizing that true happiness comes from self-acceptance and living the present.',
      keyTakeaways: [
        'Regrets are usually illusions; alternative paths also carry unforeseen struggles and heartbreaks.',
        'You do not need to live an extraordinary life to be worthy of love and self-worth.',
        'Small everyday moments and kindness matter infinitely more than superficial success.',
        'The only life you can truly change and find peace in is the one you are living right now.'
      ],
      importantTopics: [
        { topic: 'The Book of Regrets', summary: 'Understanding how dwelling on past mistakes paralyses personal growth, and how to systematically release regret.' },
        { topic: 'The Multiverse of Parallel Choices', summary: 'Examining what happens when we chase other people\'s expectations versus listening to our genuine inner voice.' },
        { topic: 'The Root of Mental Peace', summary: 'Psychological insights on gratitude, healing from depressive thoughts, and rediscovering purpose.' }
      ],
      valueProposition: 'Helps overcome chronic overthinking, regret, and career anxiety. Worth every rupee for emotional clarity and peace of mind.',
      targetAudience: 'Anyone struggling with life decisions, career regrets, anxiety, or seeking a heartwarming uplifting story.',
      keyQuotes: [
        '“You don’t have to understand life. You just have to live it.”',
        '“Never underestimate the big importance of small things.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Chapter 1: A Conversation About Rain',
      content: `Nineteen years before she decided to die, Nora Seed sat in the warmth of the small library at Hazeldene School in the town of Bedford. She sat at a low table staring at a chess board.

"Nora, darling, it's natural to worry about your future," said the librarian, Mrs. Elm, her eyes shining like milky opals in the afternoon sun.

Mrs. Elm made her first move. A knight hopping over the neat row of white pawns. "Everyone feels lost at your age. But you have all the talents in the world. You could swim in the Olympics, play piano in concert halls, discover a new species of beetle in the Amazon."

Nora looked out of the window at the speckled English sky. She didn't want to swim in the Olympics or play piano to crowded rooms. She just wanted to know that she was okay, that the world was kinder than it felt on gray Tuesdays like this one.`
    },
    reviews: [
      { id: 'r1', user: 'Ananya Sharma', rating: 5, date: '2 days ago', comment: 'An emotional, life-affirming masterpiece. Finished it in one night!' },
      { id: 'r2', user: 'Rohan Mehta', rating: 4, date: '1 week ago', comment: 'Thought-provoking concept that makes you appreciate the life you already have.' }
    ]
  },
  {
    id: 'b2',
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    price: 399,
    originalPrice: 549,
    rating: 4.9,
    reviewsCount: 890,
    badge: 'Top Rated',
    format: 'Paperback',
    pages: 320,
    publishedYear: 2018,
    isbn: '978-0735211292',
    publisher: 'Avery',
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.',
    authorBio: 'James Clear is a writer and speaker focused on habits, decision making, and continuous improvement. His work has appeared in the New York Times, Entrepreneur, and Time.',
    virtualReading: {
      readTime: '4 min summary',
      quickSummary: 'The definitive blueprint on personal mastery. Clear explains how tiny 1% daily changes compound into massive lifetime transformations using the 4 Laws of Behavior Change: Make it Obvious, Attractive, Easy, and Satisfying.',
      keyTakeaways: [
        '1% daily improvements compound into 37x better performance over a single year.',
        'Forget goals; focus on systems. You do not rise to the level of your goals, you fall to the level of your systems.',
        'Identity-based habits: Change your belief about who you are rather than just what you want to achieve.',
        'Environment design is the invisible hand that shapes human behavior far more than willpower alone.'
      ],
      importantTopics: [
        { topic: 'The 4 Laws of Habit Formation', summary: 'Cue (Make it Obvious), Craving (Make it Attractive), Response (Make it Easy), Reward (Make it Satisfying).' },
        { topic: 'Habit Stacking & 2-Minute Rule', summary: 'How to anchor new habits to existing ones, and scaling down habits to 2 minutes so you never procrastinate.' },
        { topic: 'Breaking Bad Habits', summary: 'Inverting the laws: Make bad cues invisible, unattractive, difficult, and unsatisfying.' }
      ],
      valueProposition: 'Saves hundreds of wasted hours on broken resolutions. A lifetime productivity system for just ₹399.',
      targetAudience: 'Students, professionals, entrepreneurs, and anyone wanting to overcome procrastination and build unbreakable routines.',
      keyQuotes: [
        '“You do not rise to the level of your goals. You fall to the level of your systems.”',
        '“Every action you take is a vote for the type of person you wish to become.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Chapter 1: The Surprising Power of Atomic Habits',
      content: `The fate of British Cycling changed one day in 2003. The organization, which was the governing body for professional cycling in Great Britain, had recently hired Dave Brailsford as its new performance director.

At the time, professional cyclists in Great Britain had endured nearly one hundred years of mediocrity. Since 1907, British riders had won just a single gold medal at the Olympic Games, and they had fared even worse in cycling's biggest race, the Tour de France.

Brailsford had been hired to put British Cycling on a new trajectory. What made him different was his relentless commitment to a strategy that he referred to as "the aggregation of marginal gains," which was the philosophy of searching for a tiny margin of improvement in everything you do.`
    },
    reviews: [
      { id: 'r3', user: 'Priya Iyer', rating: 5, date: '3 days ago', comment: 'Changed my daily routine completely. 1% better every day is real!' },
      { id: 'r4', user: 'Karthik Raja', rating: 5, date: '2 weeks ago', comment: 'Simple, actionable, and zero fluff. A must-read for everyone.' }
    ]
  },
  {
    id: 'b3',
    title: 'Clean Code: A Handbook of Agile Craftsmanship',
    author: 'Robert C. Martin',
    genre: 'Tech & Coding',
    price: 899,
    originalPrice: 1199,
    rating: 4.7,
    reviewsCount: 512,
    badge: 'Classic',
    format: 'Paperback',
    pages: 464,
    publishedYear: 2008,
    isbn: '978-0132350884',
    publisher: 'Prentice Hall',
    coverImage: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777a?auto=format&fit=crop&w=600&q=80',
    description: 'Even bad code can function. But if code isn\'t clean, it can bring a development organization to its knees. Clean Code is divided into principles of writing clean code, meaningful case studies, and a collection of heuristics.',
    authorBio: 'Robert C. Martin (Uncle Bob) has been a software professional since 1970 and is an international consultant and author.',
    virtualReading: {
      readTime: '5 min summary',
      quickSummary: 'The software industry\'s holy grail on writing readable, testable, and maintainable software. Uncle Bob breaks down naming conventions, function length, SOLID principles, refactoring heuristics, and code smells.',
      keyTakeaways: [
        'The ratio of time spent reading code versus writing new code is over 10 to 1.',
        'Functions should do one thing, do it well, and do it only.',
        'Meaningful names: Variable and function names must reveal intent clearly without needing comments.',
        'The Boy Scout Rule: Always leave the codebase cleaner than you found it.'
      ],
      importantTopics: [
        { topic: 'Meaningful Names & Clean Functions', summary: 'Rules for concise function sizes (under 20 lines), zero side-effects, and avoiding flag arguments.' },
        { topic: 'Error Handling & Unit Tests', summary: 'Using exceptions instead of error codes, TDD principles, and writing F.I.R.S.T unit tests.' },
        { topic: 'Code Smells & Refactoring', summary: 'Catalog of 30+ architectural anti-patterns with before-and-after refactoring walkthroughs.' }
      ],
      valueProposition: 'Directly accelerates software engineering career, boosts interview readiness, and avoids costly production bugs. Pays for itself on day one.',
      targetAudience: 'Junior to Senior Software Engineers, full-stack developers, and engineering managers.',
      keyQuotes: [
        '“Clean code always looks like it was written by someone who cares.”',
        '“Truth can only be found in one place: the code.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Chapter 1: Clean Code and Craftsmanship',
      content: `You are reading this book for two reasons. First, you are a programmer. Second, you want to be a better programmer. Good. We need better programmers.

This is a book about good programming. It is filled with code. We are going to look at code from every angle. We will look at good code and bad code. We will see how to transform bad code into good code.`
    },
    reviews: [
      { id: 'r5', user: 'Arjun Verma', rating: 5, date: '1 month ago', comment: 'Every junior software engineer should be handed this on day one.' }
    ]
  },
  {
    id: 'b4',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    genre: 'Sci-Fi',
    price: 549,
    originalPrice: 749,
    rating: 4.9,
    reviewsCount: 720,
    badge: 'Popular',
    format: 'Hardcover',
    pages: 496,
    publishedYear: 2021,
    isbn: '978-0593135204',
    publisher: 'Ballantine Books',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    description: 'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself are doomed. He teams up with an unlikely alien ally to solve interstellar physics puzzles.',
    authorBio: 'Andy Weir built a career as a software engineer until the success of his debut novel, The Martian, allowed him to write full-time.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'A thrilling, hard sci-fi triumph packed with real physics, biology, humor, and an unforgettable interstellar friendship. Ryland Grace must scientifically deduce why stars are dying and engineer a salvation for both Earth and an alien homeworld.',
      keyTakeaways: [
        'Scientific inquiry and curiosity can overcome seemingly insurmountable existential catastrophes.',
        'Cross-cultural communication: How math, physics, and musical pitch bridge communication across species.',
        'Altruism and loyalty: Putting the survival of another species above personal safety.'
      ],
      importantTopics: [
        { topic: 'Astrophage Phenomenon', summary: 'The biology of light-consuming organisms and relativistic space travel mechanics.' },
        { topic: 'First Contact & Engineering Cooperation', summary: 'Building tools, acoustic languages, and sharing technological resources with an alien engineer.' },
        { topic: 'The Moral Dilemma', summary: 'Choosing between returning safely home or saving an entire alien civilisation.' }
      ],
      valueProposition: 'Unputdownable storytelling that makes science, orbital mechanics, and problem-solving exhilarating.',
      targetAudience: 'Sci-Fi fans, space enthusiasts, engineers, and anyone who loved The Martian or Interstellar.',
      keyQuotes: [
        '“Human beings have a remarkable ability to accept the abnormal and make it normal.”',
        '“Amaze! Amaze! Amaze!”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Chapter 1: Waking in the Dark',
      content: `"What's two plus two?" I stared into the void. My eyes were open, but there was nothing to see. Total blackness.`
    },
    reviews: [
      { id: 'r6', user: 'Neha Kapoor', rating: 5, date: '3 weeks ago', comment: 'Even better than The Martian! Rocky is the greatest character ever created.' }
    ]
  },
  {
    id: 'b5',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    genre: 'Business',
    price: 450,
    originalPrice: 599,
    rating: 4.8,
    reviewsCount: 460,
    badge: 'Bestseller',
    format: 'Paperback',
    pages: 256,
    publishedYear: 2020,
    isbn: '978-0857197689',
    publisher: 'Harriman House',
    coverImage: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?auto=format&fit=crop&w=600&q=80',
    description: 'Doing well with money isn\'t necessarily about what you know. It\'s about how you behave. Morgan Housel shares 19 short stories exploring the strange ways people think about money.',
    authorBio: 'Morgan Housel is a partner at The Collaborative Fund and a former columnist at The Wall Street Journal.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'Wealth is what you do not see. Financial freedom isn\'t about flashing luxury or predicting markets; it is about controlling your time, managing ego, respecting compounding, and creating a margin of safety for peace of mind.',
      keyTakeaways: [
        'Rich is current income; Wealth is hidden options not yet spent.',
        'The highest form of wealth is the ability to wake up every morning and say: "I can do whatever I want today."',
        'Compounding works like magic, but only if you never interrupt it unnecessarily.',
        'Room for error: Always leave a buffer for luck and bad market cycles.'
      ],
      importantTopics: [
        { topic: 'Freedom Over Luxury', summary: 'Why buying status symbols traps people in endless rat races, while frugality buys autonomy.' },
        { topic: 'The Power of Compounding & Patience', summary: 'Warren Buffett earned 99% of his wealth after age 50—patience beats trading brilliance.' },
        { topic: 'Defining "Enough"', summary: 'How to avoid greed and financial catastrophe by knowing when to stop moving the goalposts.' }
      ],
      valueProposition: 'Guaranteed to prevent costly financial mistakes and change your mindset towards lifelong wealth creation.',
      targetAudience: 'Young professionals, investors, salaried individuals, and anyone wanting true financial security.',
      keyQuotes: [
        '“Spending money to show people how much money you have is the fastest way to have less money.”',
        '“Controlling your time is the highest dividend money pays.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Introduction: The Greatest Show on Earth',
      content: `My time as a valet in a luxury hotel in Los Angeles gave me an early education in personal finance that no textbook could ever match.`
    },
    reviews: [
      { id: 'r7', user: 'Vikram Singh', rating: 5, date: '4 days ago', comment: 'Short chapters, profound wisdom. Changed how I view wealth vs status.' }
    ]
  },
  {
    id: 'b6',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    genre: 'Mystery',
    price: 399,
    originalPrice: 499,
    rating: 4.6,
    reviewsCount: 615,
    badge: 'Trending',
    format: 'Paperback',
    pages: 336,
    publishedYear: 2019,
    isbn: '978-1250301697',
    publisher: 'Celadon Books',
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80',
    description: 'Alicia Berenson shoots her husband five times and never speaks another word. Psychotherapist Theo Faber is determined to unravel the mystery behind her silence.',
    authorBio: 'Alex Michaelides was born in Cyprus and studied English literature at Cambridge University.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'A gripping psychological thriller filled with Greek tragedy motifs, unreliable narrators, and one of modern fiction\'s most shocking twist endings. Investigates childhood trauma, obsession, and the masks people wear.',
      keyTakeaways: [
        'Trauma buried deep always finds a violent or pathological outlet if left unhealed.',
        'Therapists and healers often carry the deepest, most unexamined wounds of their own.',
        'Silence can be the loudest, most devastating form of confession.'
      ],
      importantTopics: [
        { topic: 'The Myth of Alcestis', summary: 'How the ancient Greek myth foreshadows Alicia\'s sacrifice and cryptic silence.' },
        { topic: 'Unreliable Perspective', summary: 'Masterclass in dual timeline storytelling that challenges the reader\'s assumptions at every step.' }
      ],
      valueProposition: 'Fast-paced, edge-of-your-seat thriller that delivers a climax you will never see coming.',
      targetAudience: 'Mystery, suspense, and thriller fans who love psychological twists and dark puzzles.',
      keyQuotes: [
        '“We are made of different parts, some good, some bad, and a lot in between.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Prologue: Alicia Berenson’s Diary',
      content: `14 July: I don't know what to write. I feel numb. Gabriel bought me this little notebook with red cloth covers...`
    },
    reviews: [
      { id: 'r8', user: 'Shreya Roy', rating: 4, date: '1 month ago', comment: 'That plot twist at the end knocked the wind right out of me!' }
    ]
  },
  {
    id: 'b7',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    genre: 'Tech & Coding',
    price: 1299,
    originalPrice: 1599,
    rating: 4.9,
    reviewsCount: 380,
    badge: 'Pro Pick',
    format: 'Paperback',
    pages: 616,
    publishedYear: 2017,
    isbn: '978-1449373320',
    publisher: "O'Reilly Media",
    coverImage: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80',
    description: 'The definitive bible for system design, distributed databases, replication, partitioning, and stream processing.',
    authorBio: 'Martin Kleppmann is an Associate Professor in computer science at the University of Cambridge.',
    virtualReading: {
      readTime: '6 min summary',
      quickSummary: 'The gold standard textbook on modern backend architecture. Explains the foundational principles of scalability, consistency, consensus, replication lag, partitioning, batch pipelines, and event streaming with crystal-clear trade-off analyses.',
      keyTakeaways: [
        'There are no magic solutions in distributed systems, only trade-offs (CAP theorem, PACELC).',
        'Data storage engines: Understand B-Trees versus LSM-Trees/SSTables before choosing a database.',
        'Replication topologies: Single-leader, multi-leader, and leaderless architectures with consensus algorithms (Raft, Paxos).'
      ],
      importantTopics: [
        { topic: 'Storage Engines & Indexes', summary: 'How databases physically write to disk, write-ahead logs (WAL), and hash indexes.' },
        { topic: 'Transactions & Isolation Levels', summary: 'Dirty reads, phantom reads, snapshot isolation, and serializability explained mathematically.' },
        { topic: 'Stream Processing & Event Sourcing', summary: 'Kafka, CDC (Change Data Capture), and immutable event logs for real-time applications.' }
      ],
      valueProposition: 'Essential for passing Senior / Staff System Design interviews and designing bulletproof enterprise cloud architectures.',
      targetAudience: 'Backend Developers, Cloud Architects, Data Engineers, and System Designers.',
      keyQuotes: [
        '“A good system design is not one that avoids errors, but one that expects them and survives them.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Chapter 1: Reliable, Scalable, and Maintainable Applications',
      content: `Today, many applications are data-intensive, as opposed to compute-intensive.`
    },
    reviews: [
      { id: 'r9', user: 'Aditya Kulkarni', rating: 5, date: '2 months ago', comment: 'The definitive bible of modern software architectures and distributed databases.' }
    ]
  },
  {
    id: 'b8',
    title: 'Dune: 50th Anniversary Deluxe Edition',
    author: 'Frank Herbert',
    genre: 'Sci-Fi',
    price: 699,
    originalPrice: 899,
    rating: 4.8,
    reviewsCount: 940,
    badge: 'Bestseller',
    format: 'Hardcover',
    pages: 688,
    publishedYear: 1965,
    isbn: '978-0441013593',
    publisher: 'Ace Books',
    coverImage: 'https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&w=600&q=80',
    description: 'Set on the desert planet Arrakis, Dune is the story of Paul Atreides, politics, ecology, spice, and interstellar destiny.',
    authorBio: 'Frank Herbert was an American science fiction author best known for Dune.',
    virtualReading: {
      readTime: '4 min summary',
      quickSummary: 'The grandest science fiction world ever created. A dense political, philosophical, and ecological epic exploring religious messianism, planetary ecology, resource monopolization, and the psychological mastery over fear.',
      keyTakeaways: [
        'Fear is the mind-killer: Mastering emotional reactions is the key to clear reasoning under crisis.',
        'Ecology is interconnected: Disrupting one element of a planetary ecosystem reshapes the entire civilization.',
        'Beware of charismatic leaders and hero worship: Power concentrates and corrupts institutions.'
      ],
      importantTopics: [
        { topic: 'The Litany Against Fear', summary: 'Mental conditioning and psychological resilience tools used by the Bene Gesserit.' },
        { topic: 'The Geopolitics of Spice (Melange)', summary: 'Parallels to modern oil dependencies and interstellar economic monopolies.' }
      ],
      valueProposition: 'A masterpiece of literature and philosophy that rewards multiple readings across a lifetime.',
      targetAudience: 'Sci-Fi lovers, worldbuilding enthusiasts, and readers of epic literature.',
      keyQuotes: [
        '“I must not fear. Fear is the mind-killer. Fear is the little-death that brings total obliteration.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Book One: Dune',
      content: `A beginning is the time for taking the most delicate care that the balances are correct.`
    },
    reviews: [
      { id: 'r10', user: 'Tanvi Joshi', rating: 5, date: '2 weeks ago', comment: 'A timeless epic world-building achievement. The spice must flow!' }
    ]
  },
  {
    id: 'b9',
    title: 'Deep Work: Rules for Focused Success',
    author: 'Cal Newport',
    genre: 'Self-Help',
    price: 425,
    originalPrice: 599,
    rating: 4.7,
    reviewsCount: 510,
    badge: 'Popular',
    format: 'Paperback',
    pages: 304,
    publishedYear: 2016,
    isbn: '978-1455586691',
    publisher: 'Grand Central Publishing',
    coverImage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80',
    description: 'Deep work is the superpower to focus without distraction on cognitively demanding tasks.',
    authorBio: 'Cal Newport is a professor of computer science at Georgetown University.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'In an economy overwhelmed by social media notifications, Slack pings, and shallow busyness, the ability to concentrate deeply on hard problems has become extraordinarily rare and valuable.',
      keyTakeaways: [
        'High-Quality Work Produced = (Time Spent) × (Intensity of Focus).',
        'Multitasking and context-switching leave an "attention residue" that destroys cognitive throughput.',
        'Drain the shallows: ruthlessly eliminate unnecessary meetings and low-value administrative tasks.'
      ],
      importantTopics: [
        { topic: 'The 4 Deep Work Philosophies', summary: 'Monastic, Bimodal, Rhythmic, and Journalistic scheduling methods.' },
        { topic: 'Embracing Boredom', summary: 'Training your brain to resist the compulsive urge to check smartphones during idle moments.' }
      ],
      valueProposition: 'Helps you reclaim 3–4 hours of concentrated productivity every single day. A life-changing investment.',
      targetAudience: 'Software engineers, writers, students, knowledge workers, and executives.',
      keyQuotes: [
        '“If you don’t produce, you won’t thrive—no matter how skilled or talented you are.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Introduction: Deep Work is Valuable',
      content: `In the Swiss canton of St. Gallen sits a two-story stone tower built by Carl Jung...`
    },
    reviews: [
      { id: 'r11', user: 'Sameer Rao', rating: 5, date: '1 month ago', comment: 'Helped me reclaim 3-4 hours of productive focus every single workday.' }
    ]
  },
  {
    id: 'b10',
    title: 'The Name of the Wind',
    author: 'Patrick Rothfuss',
    genre: 'Fantasy',
    price: 599,
    originalPrice: 799,
    rating: 4.9,
    reviewsCount: 880,
    badge: 'Fan Favorite',
    format: 'Hardcover',
    pages: 662,
    publishedYear: 2007,
    isbn: '978-0756404741',
    publisher: 'DAW Books',
    coverImage: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=600&q=80',
    description: 'The story of Kvothe: an orphan who rises through a magical academy and becomes a legendary figure.',
    authorBio: 'Patrick Rothfuss is a bestselling American fantasy author.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'A poetic masterpiece of fantasy storytelling following Kvothe from a traveling performer’s son, to a beggar on city streets, to a brilliant student at the University mastering Sympathy magic and naming.',
      keyTakeaways: [
        'Stories shape reality: How legends and reputations are consciously cultivated.',
        'Knowledge requires sacrifice, resilience, and curiosity.',
        'Exquisite lyrical prose that elevates fantasy to high literature.'
      ],
      importantTopics: [
        { topic: 'The System of Sympathy & Naming', summary: 'A logical, thermodynamics-based magic system combined with mystical true names of elements.' }
      ],
      valueProposition: 'Pure escapism and lyrical joy for anyone who loves rich fantasy worlds.',
      targetAudience: 'Fans of fantasy, Harry Potter, Lord of the Rings, and rich coming-of-age epics.',
      keyQuotes: [
        '“It was the patient, cut-flower sound of a man who is waiting to die.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Prologue: A Silence of Three Parts',
      content: `It was night again. The Waystone Inn lay in silence, and it was a silence of three parts...`
    },
    reviews: [
      { id: 'r12', user: 'Harish Nambiar', rating: 5, date: '3 weeks ago', comment: 'The prose is sheer poetry. One of the greatest fantasy books ever penned.' }
    ]
  },
  {
    id: 'b11',
    title: 'JavaScript: The Definitive Guide (7th Ed)',
    author: 'David Flanagan',
    genre: 'Tech & Coding',
    price: 1150,
    originalPrice: 1499,
    rating: 4.8,
    reviewsCount: 310,
    badge: 'New Edition',
    format: 'Paperback',
    pages: 704,
    publishedYear: 2020,
    isbn: '978-1491952023',
    publisher: "O'Reilly Media",
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    description: 'The definitive reference and tutorial for modern JavaScript, ES2020+, Node.js, and client-side web APIs.',
    authorBio: 'David Flanagan is a veteran programmer and technical author.',
    virtualReading: {
      readTime: '4 min summary',
      quickSummary: 'The comprehensive encyclopedia of JavaScript. Covers closures, prototypes, asynchronous iterators, Promises/async-await, Metaprogramming (Symbols, Proxies), Web APIs, and Node.js modules.',
      keyTakeaways: [
        'Deep mastery of JS type coercion, execution context, and event loop mechanics.',
        'Modern asynchronous programming with Async Generators, WebSockets, and Streams.',
        'Client-side vs server-side security and performance optimization.'
      ],
      importantTopics: [
        { topic: 'Async JavaScript & Event Loop', summary: 'Microtasks vs macrotasks, Promise chaining, and concurrency management.' },
        { topic: 'Prototypes & Object Model', summary: 'Understanding JavaScript inheritance under the hood without class abstractions.' }
      ],
      valueProposition: 'The ultimate desktop companion for frontend and fullstack engineers to master JS permanently.',
      targetAudience: 'Web developers, React/Node.js engineers, and frontend architects.',
      keyQuotes: [
        '“JavaScript is a language with more than its share of bad parts, but deep down it has great expressive elegance.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Chapter 1: Introduction to JavaScript',
      content: `JavaScript is the programming language of the web.`
    },
    reviews: [
      { id: 'r13', user: 'Divya Nair', rating: 5, date: '2 months ago', comment: 'Clear, exhaustive, and updated for modern ES2020+ standards.' }
    ]
  },
  {
    id: 'b12',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    genre: 'Self-Help',
    price: 499,
    originalPrice: 650,
    rating: 4.7,
    reviewsCount: 690,
    badge: 'Nobel Prize',
    format: 'Paperback',
    pages: 499,
    publishedYear: 2011,
    isbn: '978-0374533557',
    publisher: 'Farrar, Straus and Giroux',
    coverImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
    description: 'Nobel laureate Daniel Kahneman explains the two systems driving human thought: System 1 (Fast & Intuitive) and System 2 (Slow & Deliberative).',
    authorBio: 'Daniel Kahneman was a Nobel Prize winner in Economic Sciences.',
    virtualReading: {
      readTime: '4 min summary',
      quickSummary: 'Reveals the mental biases and cognitive heuristics that lead to irrational human choices. Explains framing effects, loss aversion, anchoring, base-rate fallacies, and the illusion of validity.',
      keyTakeaways: [
        'System 1 operates automatically and quickly, but is vulnerable to cognitive illusions.',
        'System 2 is lazy and requires deliberate effort to activate and verify facts.',
        'Loss aversion: The pain of losing ₹1000 is twice as intense as the joy of gaining ₹1000.'
      ],
      importantTopics: [
        { topic: 'Heuristics & Biases', summary: 'Anchoring effect, availability heuristic, and confirmation bias.' },
        { topic: 'Prospect Theory', summary: 'How humans make decisions under risk and financial uncertainty.' }
      ],
      valueProposition: 'Protects you from costly cognitive errors, bad investments, and emotional misjudgments for life.',
      targetAudience: 'Leaders, investors, economists, product managers, and psychology enthusiasts.',
      keyQuotes: [
        '“A reliable way to make people believe in falsehoods is frequent repetition.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Part 1: Two Systems',
      content: `To observe your mind in automatic mode, glance at the image below...`
    },
    reviews: [
      { id: 'r14', user: 'Rahul Deshmukh', rating: 5, date: '1 month ago', comment: 'Essential reading to understand our own cognitive biases and errors.' }
    ]
  },
  {
    id: 'b13',
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    genre: 'Fiction',
    price: 450,
    originalPrice: 599,
    rating: 4.6,
    reviewsCount: 420,
    badge: 'Editor Pick',
    format: 'Hardcover',
    pages: 320,
    publishedYear: 2021,
    isbn: '978-0593318171',
    publisher: 'Knopf',
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80',
    description: 'Nobel laureate Kazuo Ishiguro tells a moving tale through the eyes of an Artificial Friend named Klara.',
    authorBio: 'Kazuo Ishiguro won the Nobel Prize in Literature in 2017.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'A poignant and tender look at love, obsolescence, and technological advancement told from the observant perspective of an AI companion who seeks to cure a sick child.',
      keyTakeaways: [
        'Love and devotion are uniquely human, yet can be reflected with heartbreaking purity.',
        'The ethical questions of genetic enhancement and artificial companionship.'
      ],
      importantTopics: [
        { topic: 'The Essence of the Human Heart', summary: 'Is the human soul too complex to be replicated by code and data?' }
      ],
      valueProposition: 'Deeply moving literature that explores AI ethics and empathy.',
      targetAudience: 'Literary fiction lovers and fans of thought-provoking sci-fi.',
      keyQuotes: [
        '“Do you believe in the human heart? I don’t mean simply the organ, obviously.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Part One',
      content: `When we were new, Rosa and I were mid-store...`
    },
    reviews: [
      { id: 'r15', user: 'Aishwarya Sen', rating: 4, date: '2 weeks ago', comment: 'Poignant, gentle, and deeply moving portrayal of devotion.' }
    ]
  },
  {
    id: 'b14',
    title: 'Zero to One: Notes on Startups',
    author: 'Peter Thiel',
    genre: 'Business',
    price: 399,
    originalPrice: 550,
    rating: 4.7,
    reviewsCount: 580,
    badge: 'Popular',
    format: 'Hardcover',
    pages: 224,
    publishedYear: 2014,
    isbn: '978-0804139298',
    publisher: 'Crown Business',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    description: 'How to build companies that create new things and go from 0 to 1, rather than copying what already exists (1 to n).',
    authorBio: 'Peter Thiel is an entrepreneur, investor, and PayPal co-founder.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'Contrarian thinking for startup founders. Thiel argues that true innovation creates monopolies by solving unique problems (0 to 1), whereas competition destroys profits. Covers distribution, power laws, and foundational secrets.',
      keyTakeaways: [
        'Monopolies drive progress; perfect competition erodes profits.',
        'Distribution matters as much as the product itself.',
        'The Power Law: One single investment in a portfolio will outperform all others combined.'
      ],
      importantTopics: [
        { topic: 'The Contrarian Question', summary: 'What important truth do very few people agree with you on?' },
        { topic: 'Building a Moat', summary: 'Proprietary technology (10x better), network effects, economies of scale, and branding.' }
      ],
      valueProposition: 'Essential startup playbook that reframes how you look at markets, competition, and innovation.',
      targetAudience: 'Entrepreneurs, founders, marketers, and technology enthusiasts.',
      keyQuotes: [
        '“Competition is for losers. If you want to create and capture lasting value, build a monopoly.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Chapter 1: The Challenge of the Future',
      content: `Whenever I interview someone for a job, I like to ask this question...`
    },
    reviews: [
      { id: 'r16', user: 'Manoj Patel', rating: 5, date: '3 weeks ago', comment: 'Concise framework on monopolies, innovation, and contrarian thinking.' }
    ]
  },
  {
    id: 'b15',
    title: 'The Way of Kings',
    author: 'Brandon Sanderson',
    genre: 'Fantasy',
    price: 799,
    originalPrice: 999,
    rating: 4.9,
    reviewsCount: 990,
    badge: 'Epic Fantasy',
    format: 'Hardcover',
    pages: 1007,
    publishedYear: 2010,
    isbn: '978-0765326355',
    publisher: 'Tor Books',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    description: 'An epic tale of knights, mystical armor, storms, and the struggle for honor on the high-storm world of Roshar.',
    authorBio: 'Brandon Sanderson is the #1 New York Times bestselling epic fantasy author.',
    virtualReading: {
      readTime: '4 min summary',
      quickSummary: 'The crown jewel of modern high fantasy. Follows Kaladin, Dalinar, and Shallan in a sweeping tale of honor, overcoming mental depression, and upholding ancient oaths: "Life before death. Strength before weakness. Journey before destination."',
      keyTakeaways: [
        'Honor is not what others say about you; it is the choices you make when nobody is watching.',
        'Leadership through shared suffering and personal sacrifice.',
        'Overcoming trauma by finding purpose in protecting others.'
      ],
      importantTopics: [
        { topic: 'The Immortal Words', summary: 'The First Ideal of the Knights Radiant and the philosophy of personal growth.' }
      ],
      valueProposition: 'Over 1000 pages of pure world-building grandeur and inspiration for only ₹799.',
      targetAudience: 'Epic fantasy fans and readers of grand sagas.',
      keyQuotes: [
        '“The most important step a man can take. It\'s not the first one, is it? It\'s the next one. Always the next step, Dalinar.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Prelude to the Stormlight Archive',
      content: `Kalak rounded a rocky ridge and stumbled to a stop before the body of a dying thunderclast...`
    },
    reviews: [
      { id: 'r17', user: 'Varun Das', rating: 5, date: '2 months ago', comment: 'Life before death. Strength before weakness. Journey before destination. 10/10 masterpiece!' }
    ]
  },
  {
    id: 'b16',
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    genre: 'Mystery',
    price: 380,
    originalPrice: 499,
    rating: 4.6,
    reviewsCount: 540,
    badge: 'Thriller',
    format: 'Paperback',
    pages: 432,
    publishedYear: 2012,
    isbn: '978-0307588371',
    publisher: 'Crown',
    coverImage: 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&w=600&q=80',
    description: 'A dark and razor-sharp thriller unspooling a toxic marriage, deception, media sensationalism, and a staged disappearance.',
    authorBio: 'Gillian Flynn is a #1 New York Times bestselling author and screenwriter.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'A dark, psychological exploration of marital resentment, media manipulation, and sociopathy. When Amy Dunne vanishes on her anniversary, her husband Nick becomes the prime suspect in a labyrinth of deceit.',
      keyTakeaways: [
        'The danger of performing false personas to please partners in modern relationships.',
        'How 24-hour cable media convicts people in the court of public opinion before trials begin.'
      ],
      importantTopics: [
        { topic: 'The "Cool Girl" Monologue', summary: 'A searing critique of social expectations placed on women in modern dating.' }
      ],
      valueProposition: 'One of the smartest, most biting psychological thrillers written in the last two decades.',
      targetAudience: 'Thriller enthusiasts, crime fiction fans, and lovers of dark psychological drama.',
      keyQuotes: [
        '“Can you imagine, finally showing your true self to someone, only for them to turn away in disgust?”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Nick Dunne: The Day Of',
      content: `When I think of my wife, I always think of her head. The shape of it...`
    },
    reviews: [
      { id: 'r18', user: 'Siddharth Menon', rating: 5, date: '1 month ago', comment: 'Could not put it down. Dark, twisty, and chillingly psychological.' }
    ]
  },
  {
    id: 'b17',
    title: 'Hooked: How to Build Habit-Forming Products',
    author: 'Nir Eyal',
    genre: 'Business',
    price: 499,
    originalPrice: 699,
    rating: 4.7,
    reviewsCount: 380,
    badge: 'Popular',
    format: 'Paperback',
    pages: 256,
    publishedYear: 2014,
    isbn: '978-1591847786',
    publisher: 'Portfolio',
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
    description: 'Why do some products capture widespread attention while others flop? What makes us engage with certain products out of sheer habit? Nir Eyal reveals the Hook Model—a four-step process used by top technology companies to encourage customer habits.',
    authorBio: 'Nir Eyal is a bestselling author, lecturer, and investor specializing in the intersection of psychology, technology, and business.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'The Hook Model explains how habit-forming products succeed through a continuous four-step cycle: Trigger, Action, Variable Reward, and Investment.',
      keyTakeaways: [
        'Habit-forming products solve customer discomfort or emotional boredom.',
        'Variable rewards (rewards of the tribe, hunt, and self) keep users deeply engaged.',
        'Users value services more once they have invested personal effort or data into them.'
      ],
      importantTopics: [
        { topic: 'The Four Steps of The Hook Model', summary: 'Triggers (internal/external), Actions (minimum effort), Variable Rewards (novelty), and Investments (accruing value).' }
      ],
      valueProposition: 'Essential guide for startup founders, product managers, and curious readers seeking to understand digital habit loops.',
      targetAudience: 'Entrepreneurs, product designers, marketers, and avid non-fiction readers.',
      keyQuotes: [
        '“Users who find a product that alleviates their pain will form strong, positive associations with the brand over time.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'The Habit Loop',
      content: 'Habits are defined as behaviors done with little or no conscious thought. The cognitive design of successful products leverages existing neural pathways.'
    },
    reviews: [
      { id: 'r19', user: 'Vikram Joshi', rating: 5, date: '2 weeks ago', comment: 'Brilliant breakdown of behavioral psychology in modern technology.' }
    ]
  },
  {
    id: 'b18',
    title: 'Who Will Cry When You Die?',
    author: 'Robin Sharma',
    genre: 'Self-Help',
    price: 299,
    originalPrice: 399,
    rating: 4.6,
    reviewsCount: 512,
    badge: '60% Off',
    format: 'Paperback',
    pages: 224,
    publishedYear: 1999,
    isbn: '978-8172233662',
    publisher: 'HarperCollins',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    description: 'Life lessons from the monk who sold his Ferrari. Robin Sharma offers 101 simple solutions to life’s most complex problems, ranging from conquering stress and discovering your calling to building deep daily gratitude.',
    authorBio: 'Robin Sharma is a globally respected humanitarian and bestselling leadership author.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'A collection of 101 practical life wisdoms urging you to live purposefully so your life leaves an enduring legacy of kindness and character.',
      keyTakeaways: [
        'Live so honorably and generously that others will celebrate your impact.',
        'Daily morning mastery and deliberate quiet reflection shape peaceful days.',
        'True success is measured by the inner peace and warmth you bring to others.'
      ],
      importantTopics: [
        { topic: 'The Legacy Mindset', summary: 'Shifting daily priorities from trivial distractions to lasting relationships and purposeful work.' }
      ],
      valueProposition: 'Short, daily 2-minute chapters that inspire mindfulness and emotional tranquility.',
      targetAudience: 'Anyone seeking motivation, peace of mind, and actionable self-improvement.',
      keyQuotes: [
        '“When you were born, you cried while the world rejoiced. Live your life in such a way that when you die, the world cries while you rejoice.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'Discover Your Calling',
      content: 'Most people spend the best years of their lives waiting for things to be perfect before they begin to truly live.'
    },
    reviews: [
      { id: 'r20', user: 'Pooja Iyer', rating: 5, date: '5 days ago', comment: 'A deeply comforting and uplifting book. Changed how I approach every morning.' }
    ]
  },
  {
    id: 'b19',
    title: 'Ego Is the Enemy',
    author: 'Ryan Holiday',
    genre: 'Self-Help',
    price: 499,
    originalPrice: 650,
    rating: 4.8,
    reviewsCount: 430,
    badge: 'Bestseller',
    format: 'Hardcover',
    pages: 256,
    publishedYear: 2016,
    isbn: '978-1591847816',
    publisher: 'Portfolio',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    description: 'At every stage of life—whether you are aspiring, succeeding, or failing—ego is your greatest opponent. Drawing on Stoic philosophy and history, Ryan Holiday shows how humility and quiet resilience forge real greatness.',
    authorBio: 'Ryan Holiday is a bestselling author and modern champion of Stoic philosophy.',
    virtualReading: {
      readTime: '3 min summary',
      quickSummary: 'Ego whispers delusions of grandeur during ambition, blinds us during success, and ruins us during failure. Humility, purpose, and relentless focus are the antidotes.',
      keyTakeaways: [
        'Be a student always; the moment you believe you have arrived is when decay begins.',
        'Focus on the work itself rather than recognition, vanity, or applause.',
        'Failure is inevitable; how you react without ego determines your character.'
      ],
      importantTopics: [
        { topic: 'Aspire, Succeed, Fail', summary: 'Understanding the three phases of life and why unchecked ego is toxic in every single one.' }
      ],
      valueProposition: 'A timeless blueprint for intellectual modesty, resilience, and personal groundedness.',
      targetAudience: 'Leaders, creatives, students, and practitioners of Stoic philosophy.',
      keyQuotes: [
        '“Silence is the respite of the confident and the strong.”',
        '“Do your work. Do it well. Then walk away and let the rest take care of itself.”'
      ]
    },
    sampleChapter: {
      chapterTitle: 'To Be or to Do?',
      content: 'In life, there are two paths: to be someone or to do something. Which will you choose?'
    },
    reviews: [
      { id: 'r21', user: 'Karan Patel', rating: 5, date: '1 week ago', comment: 'A humbling, necessary gut-punch of a book. Ryan Holiday at his very best.' }
    ]
  }
];

export const INITIAL_BOOKS = [
  ...GOOGLE_BOOKS_DATASET,
  ...CURATED_BOOKS
];

export const GENRES = [
  'All',
  'Fiction',
  'Sci-Fi',
  'Fantasy',
  'Tech & Coding',
  'Self-Help',
  'Mystery',
  'Business'
];

export const PROMO_CODES = {
  'BOOKWORM20': { discountPercent: 20, description: '20% off entire order!' },
  'PAGEHAVEN10': { discountPercent: 10, description: '10% off welcome coupon!' },
  'FREESHIP': { freeShipping: true, description: 'Free Express Shipping!' }
};
