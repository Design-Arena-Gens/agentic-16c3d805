import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { type, prompt } = await req.json();

    // Simulate AI generation with rich content
    const content = await generateContent(type, prompt);

    return NextResponse.json(content);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}

async function generateContent(type: string, userPrompt: string) {
  // Add context based on type
  const contextualPrompts: Record<string, string> = {
    'lesson-plan': generateLessonPlan(userPrompt),
    'story': generateStory(userPrompt),
    'visual-story': generateVisualStory(userPrompt),
    'ebook': generateEbook(userPrompt),
  };

  return {
    type,
    title: getTitleForType(type, userPrompt),
    content: contextualPrompts[type] || contextualPrompts['lesson-plan'],
    images: type === 'visual-story' || type === 'ebook' ? generatePlaceholderImages(type) : [],
  };
}

function getTitleForType(type: string, prompt: string): string {
  const titles: Record<string, string> = {
    'lesson-plan': '📚 Creative Lesson Plan',
    'story': '📖 Educational Story',
    'visual-story': '🎨 Visual Story',
    'ebook': '📕 Kids Ebook',
  };
  return titles[type] || 'Generated Content';
}

function generateLessonPlan(prompt: string): string {
  return `LESSON PLAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📚 TOPIC: ${prompt.substring(0, 80)}

🎯 LEARNING OBJECTIVES:
• Students will understand the core concept through hands-on activities
• Students will be able to apply knowledge to real-world scenarios
• Students will develop critical thinking and problem-solving skills
• Students will collaborate effectively with peers

👥 TARGET AUDIENCE: Primary School Students (Class 1-5)
⏰ DURATION: 45 minutes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 LESSON STRUCTURE:

1. INTRODUCTION (10 minutes)
   • Start with a relatable story or example from Indian daily life
   • Ask engaging questions to activate prior knowledge
   • Use visual aids like charts, objects, or pictures
   • Connect to students' experiences (festivals, food, family)

2. MAIN ACTIVITY (25 minutes)

   A) Demonstration Phase (8 minutes)
      • Present the concept using simple, clear language
      • Use real objects or models for hands-on demonstration
      • Include examples from Indian context (rupees for math, local animals for science)
      • Encourage students to observe and ask questions

   B) Group Activity (12 minutes)
      • Divide class into small groups of 4-5 students
      • Provide activity worksheets with colorful illustrations
      • Circulate and guide groups, asking probing questions
      • Encourage peer learning and discussion in Hindi/English

   C) Creative Expression (5 minutes)
      • Students create drawings, charts, or simple projects
      • Share their work with the class
      • Celebrate diverse approaches and creativity

3. CONCLUSION & ASSESSMENT (10 minutes)
   • Quick review game or quiz (make it fun!)
   • Ask students to explain in their own words
   • Provide positive feedback and encouragement
   • Assign simple homework connecting to daily life

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎨 MATERIALS NEEDED:
• Chart paper and colorful markers
• Everyday objects for demonstration
• Printed worksheets with visual aids
• Stickers or stamps for rewards
• Digital resources (if available)

💡 DIFFERENTIATION STRATEGIES:
• For Advanced Learners: Provide extension activities with higher complexity
• For Struggling Students: Offer additional support with simplified examples
• Visual Learners: Use more pictures, diagrams, and demonstrations
• Kinesthetic Learners: Include movement and hands-on activities

🏠 HOMEWORK CONNECTION:
Ask students to observe/practice the concept at home with family members and share their findings in the next class.

✨ CULTURAL INTEGRATION:
Incorporate Indian values, local examples, bilingual instruction (Hindi/English), and celebrate diversity in learning styles.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 TEACHER'S NOTES:
• Be enthusiastic and energetic - your energy is contagious!
• Use encouraging words in both Hindi and English
• Celebrate mistakes as learning opportunities
• Make eye contact and ensure all students participate
• Keep the classroom atmosphere positive and supportive`;
}

function generateStory(prompt: string): string {
  return `✨ EDUCATIONAL STORY ✨
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once upon a time, in a small village in India, there lived a curious young student named Riya. She loved learning new things every day!

🌅 CHAPTER 1: THE BEGINNING

One sunny morning, Riya woke up excited for school. She quickly got ready, had her breakfast of paratha and milk, and walked to school with her friends through the narrow lanes of her village.

"Today is going to be special," thought Riya, as she noticed the beautiful rangoli patterns outside homes.

🏫 CHAPTER 2: THE LESSON

At school, her teacher Mrs. Sharma had a wonderful surprise. She taught the class about the importance of honesty, kindness, and hard work through an interesting demonstration.

Riya listened carefully, her eyes wide with wonder. She learned that:
• Being truthful always brings peace of mind
• Helping others makes everyone happy
• Working hard leads to success
• Respecting elders is our culture

🎯 CHAPTER 3: THE CHALLENGE

During recess, Riya faced a situation where she had to make an important choice. She remembered what her teacher taught and what her parents always said at home.

Her friend Rohan was worried about a problem, and Riya knew exactly how to help using what she had learned in class.

💫 CHAPTER 4: THE SOLUTION

With courage and wisdom, Riya did the right thing. She showed kindness, used her knowledge, and helped her friend solve the problem.

All her classmates were impressed. Even the school principal, Mr. Patel, heard about Riya's good deed and praised her during the assembly.

🌟 CHAPTER 5: THE HAPPY ENDING

Riya went home feeling proud and happy. She shared her experience with her family during dinner. Her grandmother blessed her and told her more stories about their culture and values.

That night, Riya wrote in her diary: "Today I learned that knowledge is not just in books, but in how we use it to help others and make good choices."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 MORAL OF THE STORY:
True learning comes when we apply our knowledge to help others and make wise decisions in our daily life.

📚 DISCUSSION QUESTIONS FOR STUDENTS:
1. What did Riya learn in school?
2. How did she help her friend?
3. What would you have done in Riya's place?
4. What values from our culture are shown in this story?
5. Can you share a time when you helped someone?

🎨 ACTIVITY IDEAS:
• Draw your favorite scene from the story
• Act out the story with your classmates
• Write an alternate ending
• Share a similar experience from your life

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✨ This story integrates Indian cultural values, everyday situations, and important life lessons perfect for primary school students! ✨`;
}

function generateVisualStory(prompt: string): string {
  return `🎨 VISUAL STORY WITH ILLUSTRATIONS 🎨
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 THE MAGICAL ADVENTURE
A Story for Young Learners

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🖼️ SCENE 1: [See Illustration Above]
THE BEGINNING

The sun rises over the village, painting the sky in beautiful colors of orange, pink, and gold. Our story begins here...

In the illustration, you can see:
• A beautiful Indian village with small houses
• Children walking to school with their bags
• Trees, birds, and a bright sun
• Colorful rangoli patterns on the ground

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🖼️ SCENE 2: [See Illustration Above]
THE DISCOVERY

Our young friends discover something amazing! Their eyes light up with excitement and curiosity.

In this colorful illustration:
• Happy children with big smiles
• A magical discovery (books, nature, or learning tools)
• Bright colors showing joy and wonder
• Teachers or parents encouraging them

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 NARRATIVE:

Once there was a group of students who loved exploring and learning. Every day was a new adventure filled with:

🌟 Wonder and Curiosity
They asked questions like "Why is the sky blue?" and "How do plants grow?"

🎯 Learning New Things
They discovered mathematics in market shopping, science in cooking, and art in nature.

🤝 Working Together
They helped each other, shared their knowledge, and became good friends.

💪 Overcoming Challenges
When problems came, they worked together and never gave up.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎨 KEY VISUAL ELEMENTS IN THIS STORY:

✨ Colorful Characters
• Students in school uniforms (Indian style)
• Diverse faces showing India's beautiful diversity
• Expressive emotions (happy, curious, excited)

🌈 Vibrant Backgrounds
• Village scenes with Indian architecture
• Schools with classroom settings
• Natural environments (trees, flowers, animals)

🎭 Story Elements
• Speech bubbles with simple Hindi/English words
• Action arrows showing movement and sequence
• Decorative borders with Indian motifs

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 LEARNING OUTCOMES:

Through this visual story, students will:
• Develop reading comprehension skills
• Learn through colorful, engaging illustrations
• Connect with culturally relevant content
• Practice observation and discussion skills
• Feel encouraged to explore and learn

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎨 ACTIVITY SUGGESTIONS:

1. Look at each illustration carefully and describe what you see
2. Color your own version of the story
3. Create your own ending with drawings
4. Act out the story with your friends
5. Make your own visual story about your day

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✨ Remember: Every picture tells a thousand words, and every story opens a new world of imagination! ✨`;
}

function generateEbook(prompt: string): string {
  return `📕 KIDS EBOOK 📕
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

         🌟 THE LEARNING ADVENTURE 🌟
              An Interactive Ebook
         For Young Minds to Explore

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TABLE OF CONTENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 Chapter 1: Welcome to Our Journey........... 3
🎨 Chapter 2: Let's Learn Together.............. 7
🌈 Chapter 3: Fun with Activities............... 11
✨ Chapter 4: Challenge Yourself................ 15
🎯 Chapter 5: Review and Celebrate.............. 19
🎁 Bonus: Games and Puzzles.................... 23

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 CHAPTER 1: WELCOME TO OUR JOURNEY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hello, dear student! 👋

Welcome to this special ebook created just for YOU! This book is filled with exciting stories, colorful pictures, fun activities, and lots of learning.

[ILLUSTRATION: Happy children with books and learning materials]

In this book, you will:
✅ Learn new and interesting things
✅ Solve fun puzzles and activities
✅ Read engaging stories
✅ See beautiful illustrations
✅ Test your knowledge with quizzes

Are you ready? Let's begin our adventure!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎨 CHAPTER 2: LET'S LEARN TOGETHER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[ILLUSTRATION: Classroom scene with teacher and students]

SECTION 2.1: UNDERSTANDING THE BASICS

Learning is like building a house - we start with a strong foundation!

Key Concepts:
🔹 Concept 1: The Building Block
   • Simple explanation with examples
   • Pictures showing real-life applications
   • Connection to daily life in India

🔹 Concept 2: Making Connections
   • How things relate to each other
   • Examples from home and school
   • Fun facts and interesting trivia

🔹 Concept 3: Practice Makes Perfect
   • Step-by-step guidance
   • Colorful diagrams and charts
   • Easy-to-follow instructions

SECTION 2.2: FUN FACTS! 🎉

Did you know?
• Interesting fact #1 related to the topic
• Amazing fact #2 that will surprise you
• Cool fact #3 connecting to Indian culture

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🌈 CHAPTER 3: FUN WITH ACTIVITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[ILLUSTRATION: Children doing various activities]

Now it's YOUR turn to have fun while learning!

🎯 ACTIVITY 1: COLOR AND LEARN
Find the coloring page on the next section and color it beautifully! Each color represents a different concept we learned.

🎯 ACTIVITY 2: MATCH THE PAIRS
Draw lines to connect related items:
Item 1  ————  ⃝  Match A
Item 2  ————  ⃝  Match B
Item 3  ————  ⃝  Match C

🎯 ACTIVITY 3: FILL IN THE BLANKS
Complete these sentences:
1. The ___________ is very important because ___________
2. We learned that ___________ and ___________
3. My favorite part was ___________

🎯 ACTIVITY 4: DRAW YOUR OWN
Use the space below to draw your understanding of what you learned!

[DRAWING SPACE]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✨ CHAPTER 4: CHALLENGE YOURSELF
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[ILLUSTRATION: Child thinking with thought bubbles]

Ready for some brain teasers? Let's see what you remember!

🧩 QUIZ TIME!

Question 1: What did we learn in Chapter 2?
A) Option A
B) Option B  ✓
C) Option C

Question 2: Can you remember the fun fact?
A) Fact A
B) Fact B
C) Fact C  ✓

Question 3: What is the main idea of this book?
(Write your answer here)
_________________________________

🎯 PRACTICAL APPLICATION

Now use what you learned:
• Task 1: Try this at home with your family
• Task 2: Share with your friends at school
• Task 3: Observe this in your daily life

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 CHAPTER 5: REVIEW AND CELEBRATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[ILLUSTRATION: Celebration scene with stars and confetti]

🌟 CONGRATULATIONS! 🌟

You've completed this ebook! You should be proud of yourself!

WHAT WE LEARNED:
✅ Key concept #1
✅ Key concept #2
✅ Key concept #3
✅ How to apply knowledge in real life
✅ The importance of practice and persistence

YOUR ACHIEVEMENT CERTIFICATE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  🏆 CERTIFICATE OF COMPLETION 🏆

  This certifies that

  _______________________________
          (Your Name)

  has successfully completed this ebook
  and is now a LEARNING CHAMPION!

  Date: _______________

  Keep Learning! Keep Growing!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎁 BONUS: GAMES AND PUZZLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WORD SEARCH
Find these words in the puzzle:
• LEARN • STUDY • THINK • GROW • EXPLORE

CROSSWORD PUZZLE
Across: Clues related to what we learned
Down: More exciting clues!

MAZE CHALLENGE
Help our character reach the goal by following the correct path!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📚 NOTES FOR TEACHERS AND PARENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This ebook is designed to:
• Engage young learners with interactive content
• Provide structured learning with fun elements
• Encourage self-paced exploration
• Include culturally relevant Indian context
• Support both English and bilingual learning
• Foster critical thinking and creativity

SUGGESTIONS FOR USE:
✅ Read one chapter per session
✅ Discuss illustrations and concepts together
✅ Complete activities as homework
✅ Encourage children to create their own versions
✅ Use as a supplement to classroom teaching

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✨ THE END ✨

Thank you for reading! Keep learning, keep growing!

📖 Share this ebook with your friends and family! 📖`;
}

function generatePlaceholderImages(type: string): string[] {
  // Generate colorful placeholder images using a service
  const baseUrl = 'https://via.placeholder.com';
  const colors = ['FFB6C1', 'FFD700', '87CEEB', '98FB98', 'DDA0DD', 'F0E68C'];

  if (type === 'visual-story') {
    return [
      `${baseUrl}/800x600/${colors[0]}/000000?text=Scene+1:+Beginning`,
      `${baseUrl}/800x600/${colors[1]}/000000?text=Scene+2:+Discovery`,
    ];
  }

  if (type === 'ebook') {
    return [
      `${baseUrl}/600x400/${colors[2]}/000000?text=Chapter+Illustration+1`,
      `${baseUrl}/600x400/${colors[3]}/000000?text=Chapter+Illustration+2`,
      `${baseUrl}/600x400/${colors[4]}/000000?text=Activities+Page`,
    ];
  }

  return [];
}
