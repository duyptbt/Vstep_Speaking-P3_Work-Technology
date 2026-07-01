import { Topic, FrameworkStep, AnswerSet } from './types';

export const TOPICS: Topic[] = [
  {
    id: 0,
    label: "Working from home",
    mindmap_centre: "REMOTE WORK",
    statement: "Topic: Working from home has more advantages than disadvantages.",
    mindmap: ["Flexible schedule", "Saving commuting time", "Better work-life balance"],
    followup: [
      "How popular is remote work in Vietnam now?",
      "What kinds of jobs are most suitable for working from home?",
      "Do you think remote work will become the new normal?"
    ]
  },
  {
    id: 1,
    label: "Artificial intelligence",
    mindmap_centre: "AI IN WORKPLACE",
    statement: "Topic: Artificial intelligence will change the way we work in the future.",
    mindmap: ["Automating repetitive tasks", "Creating new job types", "Requiring new skills"],
    followup: [
      "Which jobs do you think are most at risk from AI?",
      "What skills should people develop to stay relevant in an AI-driven world?",
      "Do you think AI is more of a threat or an opportunity?"
    ]
  },
  {
    id: 2,
    label: "Social media",
    mindmap_centre: "SOCIAL MEDIA",
    statement: "Topic: Social media does more harm than good to society.",
    mindmap: ["Spreading misinformation", "Increasing mental health problems", "Reducing privacy"],
    followup: [
      "How much time do people in Vietnam typically spend on social media?",
      "What do you think are the biggest risks of social media for young people?",
      "Should governments regulate social media more strictly?"
    ]
  },
  {
    id: 3,
    label: "Job satisfaction",
    mindmap_centre: "JOB SATISFACTION",
    statement: "Topic: Job satisfaction is more important than a high salary.",
    mindmap: ["Mental wellbeing", "Long-term motivation", "Better performance"],
    followup: [
      "What factors make people feel satisfied at work?",
      "Do most people in Vietnam prioritise salary or job satisfaction when choosing a career?",
      "What can employers do to improve job satisfaction?"
    ]
  },
  {
    id: 4,
    label: "Entrepreneurship",
    mindmap_centre: "ENTREPRENEURSHIP",
    statement: "Topic: Young people should be encouraged to start their own businesses.",
    mindmap: ["Economic growth", "Solving social problems", "Personal development"],
    followup: [
      "Is entrepreneurship becoming more popular among young Vietnamese?",
      "What are the biggest obstacles to starting a business in Vietnam?",
      "What skills are most important for a successful entrepreneur?"
    ]
  },
  {
    id: 5,
    label: "Technology addiction",
    mindmap_centre: "TECH ADDICTION",
    statement: "Topic: People are becoming too dependent on technology in their daily lives.",
    mindmap: ["Reduced problem-solving skills", "Weaker social connections", "Health problems"],
    followup: [
      "Which technology do you think people depend on most?",
      "What are the signs that someone is too dependent on technology?",
      "What can individuals do to reduce their dependence on technology?"
    ]
  },
  {
    id: 6,
    label: "Automation",
    mindmap_centre: "AUTOMATION",
    statement: "Topic: Automation and robots will create more unemployment in the future.",
    mindmap: ["Replacing manual jobs", "Shifting required skills", "Widening inequality"],
    followup: [
      "Which industries in Vietnam do you think will be most affected by automation?",
      "Do you think governments should slow down automation to protect workers?",
      "How should education systems respond to the rise of automation?"
    ]
  },
  {
    id: 7,
    label: "Digital privacy",
    mindmap_centre: "DIGITAL PRIVACY",
    statement: "Topic: People should be more careful about protecting their personal data online.",
    mindmap: ["Risk of data theft", "Lack of awareness", "Pressure from apps and platforms"],
    followup: [
      "How aware do you think people in Vietnam are about online privacy?",
      "What personal data do you think is most at risk?",
      "What should companies do to better protect users' data?"
    ]
  }
];

export const FRAMEWORK: FrameworkStep[] = [
  {
    num: "T",
    name: "Topic statement",
    tag: "State position + outline 3 points",
    purpose: "Mở đầu bằng một câu nêu rõ lập trường và giới thiệu luôn cả 3 ý từ sơ đồ tư duy. Không cần câu văn hoa — chỉ cần nói thẳng bạn nghĩ gì và bài nói sẽ đi theo 3 hướng nào.",
    phrases: [
      "Honestly, I think… and there are three reasons: …, …, and …",
      "Yeah, for me it comes down to three things: …, …, and …",
      "I'd say… — and the case for that covers …, …, and …",
      "I think… and it shows up in three ways: …, …, and …"
    ],
    key: "seg1",
    color: "bg-blue-50/70 border-blue-100 hover:bg-blue-100/50",
    textColor: "text-blue-800 dark:text-blue-700",
    borderColor: "border-blue-300",
    badgeBg: "bg-blue-100 text-blue-800"
  },
  {
    num: "P1",
    name: "Point 1",
    tag: "Develop first mind map idea",
    purpose: "Phát triển đầy đủ ý thứ nhất từ sơ đồ tư duy. Không chỉ nhắc lại — hãy giải thích, đưa ví dụ cụ thể, và nói rõ tại sao ý này quan trọng.",
    phrases: [
      "The first thing — … — is probably the most …",
      "Starting with …: …",
      "On the … side: …",
      "Take … first. …",
      "… is the most immediate one, actually. …"
    ],
    key: "seg2",
    color: "bg-lime-50/70 border-lime-100 hover:bg-lime-100/50",
    textColor: "text-lime-800 dark:text-lime-700",
    borderColor: "border-lime-300",
    badgeBg: "bg-lime-100 text-lime-800"
  },
  {
    num: "P2",
    name: "Point 2",
    tag: "Develop second mind map idea",
    purpose: "Phát triển đầy đủ ý thứ hai. Dùng connector để chuyển ý tự nhiên. Mỗi ý nên có giải thích hoặc ví dụ riêng — không dùng lại ví dụ từ P1.",
    phrases: [
      "And then there's …, which I think is equally important.",
      "The … piece is where it gets interesting.",
      "… is the second reason, and it's …",
      "Moving on to …: …",
      "Then … — and this one's …"
    ],
    key: "seg3",
    color: "bg-amber-50/70 border-amber-100 hover:bg-amber-100/50",
    textColor: "text-amber-800 dark:text-amber-700",
    borderColor: "border-amber-300",
    badgeBg: "bg-amber-100 text-amber-800"
  },
  {
    num: "P3",
    name: "Point 3",
    tag: "Develop third mind map idea",
    purpose: "Phát triển đầy đủ ý thứ ba. Đây thường là ý ít rõ ràng nhất — hãy giải thích rõ tại sao nó quan trọng không kém hai ý trên.",
    phrases: [
      "And finally, …",
      "The third thing — and maybe the most overlooked — is …",
      "… rounds it out.",
      "Last but not least, …",
      "And … completes the picture because …"
    ],
    key: "seg4",
    color: "bg-purple-50/70 border-purple-100 hover:bg-purple-100/50",
    textColor: "text-purple-800 dark:text-purple-700",
    borderColor: "border-purple-300",
    badgeBg: "bg-purple-100 text-purple-800"
  },
  {
    num: "C",
    name: "Conclusion",
    tag: "Wrap up with your personal view",
    purpose: "Kết thúc ngắn gọn bằng quan điểm cá nhân. Không cần tóm tắt lại cả 3 ý — chỉ cần một câu kết tự nhiên để bài nói nghe hoàn chỉnh.",
    phrases: [
      "So yeah, for me …",
      "So overall, I'd say …",
      "At the end of the day, …",
      "So personally, …",
      "I guess the bottom line is …"
    ],
    key: "seg5",
    color: "bg-orange-50/70 border-orange-100 hover:bg-orange-100/50",
    textColor: "text-orange-800 dark:text-orange-700",
    borderColor: "border-orange-300",
    badgeBg: "bg-orange-100 text-orange-800"
  }
];

export const ANSWERS_B1: Record<number, AnswerSet> = {
  0: {
    seg1: "I think working from home has more advantage because it give worker three benefit: flexible schedule, they save commuting time, and they can have better work-life balance.",
    seg2: " First, working from home give worker flexible schedule. They can start work when they feel ready and take break when they need. They do not need to follow strict time like in office.",
    seg3: " Second, they save a lot of commuting time. In big city like Ho Chi Minh City, travelling to work can take one or two hour. If people work from home, they save this time every day.",
    seg4: " Third, work-life balance become better. When you work from home, you have more time for family and personal activity. You do not feel as tire as when you travel to office every day.",
    seg5: " So I think company should let worker choose to work from home when their job allow it.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:

1. Lỗi Số nhiều & Danh từ đếm được (Noun Plurals & Countability):
- "has more advantage" -> "has more advantages" (Sau "more" đi kèm danh từ đếm được số nhiều).
- "three benefit" -> "three benefits" (Sau số đếm lớn hơn 1 phải dùng danh từ số nhiều).
- "flexible schedule" -> "a flexible schedule" (Danh từ số ít đếm được "schedule" bắt buộc có mạo từ "a").
- "take break" -> "take breaks" hoặc "take a break" (Collocation đúng: "take a break").
- "In big city" -> "In a big city" hoặc "In big cities" (Thiếu mạo từ hoặc số nhiều).
- "one or two hour" -> "one or two hours" (Danh từ "hour" chỉ số lượng > 1 phải thêm "s").
- "personal activity" -> "personal activities" (Danh từ chỉ hoạt động cá nhân nói chung phải ở số nhiều).
- "travel to office" -> "travel to the office" (Cần mạo từ "the" trước "office" để xác định không gian làm việc).

2. Lỗi Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement):
- "it give worker" -> "it gives workers" (Chủ ngữ "it" thuộc ngôi thứ 3 số ít, động từ "give" phải chia thêm "s". Danh từ chỉ đối tượng "worker" nên dùng số nhiều "workers" để chỉ chung).
- "working from home give" -> "working from home gives" (Danh động từ "working..." làm chủ ngữ số ít, động từ chia thêm "s").
- "work-life balance become" -> "work-life balance becomes" (Chủ ngữ số ít cần động từ thêm "s").

3. Lỗi Tính từ phân từ (Participle Adjectives):
- "feel as tire as" -> "feel as tired as" (Để miêu tả trạng thái cảm xúc của con người, bắt buộc dùng tính từ phân từ bị động đuôi "-ed" là "tired", không được dùng động từ nguyên thể "tire").

4. Nhận xét học thuật: Lối hành văn bị lặp cấu trúc "Subject + Verb" rất đơn giản, thiếu các liên từ phụ thuộc phức tạp (complex connectors) và từ đệm tự nhiên của văn nói. Các ý giải thích chỉ ở mức liệt kê bề nổi, chưa đào sâu phân tích nguyên nhân - kết quả.`
  },
  1: {
    seg1: "I think AI will change the way we work in three important way: it automate repetitive task, it create new kind of job, and people need to learn new skill to work with it.",
    seg2: " First, AI can automate many repetitive task. Job like data entry, checking document, and answering simple question can now be done by AI. This save time for worker to do more important work.",
    seg3: " Second, AI create new kind of job. We need people to build, train, and manage AI system. New job like AI trainer or data analyst become more popular because of AI technology.",
    seg4: " Third, people need to learn new skill because of AI. Old skill may not be useful anymore. People must learn how to work with AI tool and technology to stay relevant in their career.",
    seg5: " So I think AI bring both opportunity and challenge. People and company must prepare well to benefit from AI.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:

1. Lỗi Số nhiều & Danh từ đếm được (Noun Plurals & Countability):
- "three important way" -> "three important ways" (Danh từ sau số đếm "three" phải thêm "s").
- "repetitive task", "many repetitive task" -> "repetitive tasks", "many repetitive tasks" (Danh từ sau "many" và danh từ chỉ chung phải ở dạng số nhiều).
- "new kind of job" -> "new kinds of jobs" (Nên dùng số nhiều chỉ sự đa dạng các thể loại công việc).
- "learn new skill", "Old skill" -> "learn new skills", "Old skills" (Kỹ năng nói chung cần chia số nhiều).
- "checking document" -> "checking documents" (Tài liệu đếm được cần thêm "s" khi nói chung).
- "answering simple question" -> "answering simple questions" (Câu hỏi đếm được cần thêm "s").
- "AI system" -> "AI systems" (Hệ thống AI nói chung).
- "New job like AI trainer or data analyst" -> "New jobs like AI trainers or data analysts" (Cần đồng nhất chia số nhiều cho cả danh từ chính và danh từ ví dụ).
- "AI tool and technology" -> "AI tools and technologies" (Công cụ và công nghệ nói chung).
- "in their career" -> "in their careers" (Chủ ngữ "people" số nhiều, danh từ "careers" cũng phải số nhiều tương ứng).

2. Lỗi Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement):
- "it automate" -> "it automates" (Chủ ngữ "it" yêu cầu động từ thêm "s").
- "it create" / "AI create" -> "it creates" / "AI creates" (Chủ ngữ số ít cần động từ chia thêm "s").
- "This save time" -> "This saves time" (Đại từ chỉ định "This" làm chủ ngữ số ít, động từ chia thêm "s").

3. Nhận xét học thuật: Bài nói mắc lỗi hệ thống nghiêm trọng về việc bỏ quên đuôi số nhiều của danh từ đếm được chỉ đối tượng chung (generalization). Vốn từ vựng tương đối đơn điệu và cấu trúc câu lặp đi lặp lại dạng đơn giản (Chủ ngữ + can/must + Động từ nguyên mẫu).`
  },
  2: {
    seg1: "I think social media does more harm than good because it spread misinformation, it cause mental health problem, and it reduce people privacy in dangerous way.",
    seg2: " First, social media spread misinformation very fast. People share fake news without checking if it is true. This make many people believe wrong information about health, politics, and other important topic.",
    seg3: " Second, social media cause mental health problem, especially for young people. They compare their life with others and feel unhappy. They spend too much time on social media and feel anxious and depressed.",
    seg4: " Third, social media reduce privacy. Company collect our personal data without we know it. They use this data to advertise to us and can also sell it to other company.",
    seg5: " So I think people should use social media less and government should make stricter rule to control it.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:

1. Lỗi Số nhiều & Danh từ đếm được (Noun Plurals & Countability):
- "mental health problem" -> "mental health problems" (Vấn đề tâm lý nói chung cần dùng dạng số nhiều).
- "in dangerous way" -> "in a dangerous way" hoặc "in dangerous ways" (Thiếu mạo từ "a" trước danh từ đếm được số ít "way").
- "other important topic" -> "other important topics" (Sau "other" đi kèm danh từ đếm được phải dùng dạng số nhiều).
- "compare their life" -> "compare their lives" (Chủ ngữ "They" số nhiều thì danh từ "life" phải chuyển sang số nhiều "lives" tương ứng).
- "Company collect" -> "Companies collect" (Danh từ chỉ chung phải ở số nhiều, động từ chia nguyên mẫu).
- "other company" -> "other companies" (Danh từ sau "other" phải ở dạng số nhiều).

2. Lỗi Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement):
- "it spread" / "social media spread" -> "it spreads" / "social media spreads" ("social media" là danh từ không đếm được/tập hợp số ít, động từ cần chia thêm "s").
- "it cause" / "social media cause" -> "it causes" / "social media causes" (Động từ cần chia thêm "s").
- "it reduce" / "social media reduce" -> "it reduces" / "social media reduces" (Động từ chia ngôi thứ 3 số ít).
- "This make" -> "This makes" (Chủ ngữ "This" số ít cần động từ chia thêm "s").

3. Lỗi Sở hữu cách (Possessive Noun):
- "people privacy" -> "people's privacy" (Sử dụng sở hữu cách "people's" để bổ nghĩa cho "privacy" - sự riêng tư của con người).

4. Lỗi Cấu trúc sau giới từ (Prepositional Structure):
- "without we know it" -> "without us knowing it" hoặc "without our knowledge" (Sau giới từ "without" phải dùng cấu trúc V-ing hoặc cụm danh từ).

5. Nhận xét học thuật: Người nói gặp vấn đề liên tục với việc chia động từ cho "social media" và lạm dụng việc dịch trực tiếp từng từ từ tiếng Việt (Vietlish) như "without we know it". Diễn đạt luận điểm còn đơn giản, thiếu vốn từ vựng phong phú để mô tả sâu sắc các cơ chế vận hành mạng xã hội.`
  },
  3: {
    seg1: "I think job satisfaction is more important than salary because it give better mental wellbeing, it help worker have long-term motivation, and it lead to better performance at work.",
    seg2: " First, job satisfaction give better mental wellbeing. When you like your job, you feel happy and not stress at work. Your mental health is better and you can enjoy your life more.",
    seg3: " Second, satisfaction at work give long-term motivation. If you love your job, you want to work hard and improve every day. Salary can motivate at first, but it is not enough for long time.",
    seg4: " Third, when worker are satisfied, they perform better. They put more effort and care into their work. The result is higher quality work and more success in their career.",
    seg5: " So I believe people should try to find work they enjoy, not just work that pay well.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:

1. Lỗi Số nhiều & Danh từ đếm được (Noun Plurals & Countability):
- "it help worker" -> "it helps workers" (Cần dùng danh từ số nhiều "workers" để chỉ chung lực lượng lao động).
- "when worker are" -> "when workers are" (Động từ "are" số nhiều yêu cầu chủ ngữ phải chuyển sang số nhiều "workers").
- "in their career" -> "in their careers" (Chủ ngữ "their" số nhiều tương ứng danh từ "careers" số nhiều).
- "for long time" -> "for a long time" (Collocation cố định bắt buộc phải có mạo từ "a").

2. Lỗi Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement):
- "it give" / "job satisfaction give" -> "it gives" / "job satisfaction gives" (Chủ ngữ ngôi thứ 3 số ít yêu cầu động từ thêm "s").
- "it help" -> "it helps" (Động từ chia ngôi thứ 3 số ít).
- "it lead" -> "it leads" (Động từ chia số ít).

3. Lỗi Tính từ phân từ (Participle Adjectives):
- "feel happy and not stress" -> "feel happy and not stressed" (Mô tả cảm xúc, trạng thái tinh thần bị căng thẳng của con người bắt buộc phải dùng tính từ phân từ bị động "-ed" là "stressed").

4. Lỗi Thiếu tân ngữ (Missing Direct Object):
- "Salary can motivate at first" -> "Salary can motivate you/us at first" ("motivate" là một ngoại động từ, bắt buộc phải có tân ngữ đứng sau).

5. Nhận xét học thuật: Bài nói mắc lỗi cơ bản về sự hòa hợp giữa chủ ngữ và động từ, đồng thời quên tân ngữ của động từ "motivate" và mạo từ trong cụm "for a long time". Lập luận tương đối tuyến tính, chưa chỉ ra được chiều sâu của việc giảm sút giá trị thúc đẩy của tiền bạc theo thời gian (hedonic treadmill).`
  },
  4: {
    seg1: "I think young people should be encouraged to start their own business because it help the economy grow, they can solve social problem, and they develop themselves through the experience.",
    seg2: " First, young entrepreneur help the economy. When they start business, they create job for other people and pay tax. More business mean stronger economy for the country.",
    seg3: " Second, young people can use business to solve social problem. Some entrepreneur create company to help poor people, protect environment, or improve education. Business can bring positive change to society.",
    seg4: " Third, starting business help young people develop themselves. Even if they fail, they learn important skill like how to manage money, lead people, and handle difficult situation.",
    seg5: " So I think government and school should support young people who want to start their own business.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:

1. Lỗi Số nhiều & Danh từ đếm được (Noun Plurals & Countability):
- "start their own business" -> "start their own businesses" (Chủ ngữ "young people" số nhiều khởi nghiệp các doanh nghiệp khác nhau).
- "solve social problem" -> "solve social problems" (Danh từ chỉ các vấn đề xã hội nói chung phải ở số nhiều).
- "young entrepreneur help" -> "young entrepreneurs help" (Cần thêm "s" vào "entrepreneurs" để làm chủ ngữ số nhiều, đồng nhất với động từ nguyên mẫu "help").
- "create job" -> "create jobs" (Tạo ra công ăn việc làm nói chung phải dùng số nhiều "jobs").
- "More business mean" -> "More businesses mean" (Danh từ sau "More" đếm được phải dùng số nhiều, động từ "mean" đi với chủ ngữ số nhiều giữ nguyên).
- "stronger economy" -> "a stronger economy" (Danh từ đếm được số ít "economy" bắt buộc phải có mạo từ "a").
- "Some entrepreneur create company" -> "Some entrepreneurs create companies" (Sau "Some" là danh từ số nhiều, và các công ty được tạo ra cũng ở dạng số nhiều).
- "important skill" / "difficult situation" -> "important skills" / "difficult situations" (Nên dùng số nhiều để chỉ các loại kỹ năng và các tình huống thực tế nói chung).

2. Lỗi Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement):
- "it help" -> "it helps" (Chủ ngữ "it" yêu cầu động từ thêm "s").
- "starting business help" -> "starting a business helps" (Cụm V-ing làm chủ ngữ được tính là số ít, động từ "help" phải chia "helps").

3. Lỗi Thiếu mạo từ xác định (Missing Definite Article):
- "protect environment" -> "protect the environment" (Cụm từ chỉ môi trường sống tự nhiên luôn đi kèm mạo từ xác định "the").

4. Nhận xét học thuật: Bài nói mắc lỗi bỏ quên đuôi số nhiều lặp lại liên tục ở hầu hết các danh từ đếm được ("business", "job", "problem", "skill", "situation"). Người nói chưa làm quen được với tư duy dùng số nhiều để khái quát hóa (generalization) trong tiếng Anh, đồng thời thiếu phân tích đa chiều về độ trễ và tỷ lệ thất bại của doanh nghiệp trẻ.`
  },
  5: {
    seg1: "I think people depend on technology too much today and this cause three problem: our problem-solving skill become weaker, our social connection become less deep, and it cause health problem.",
    seg2: " First, depending on technology make problem-solving skill weaker. When we always use GPS for direction or calculator for number, we stop thinking by ourselves. Our brain become lazy.",
    seg3: " Second, technology make social connection weaker. People spend more time on phone than talking to real person. Relationship become less deep and people feel more lonely even they have many online friend.",
    seg4: " Third, too much technology use cause health problem. Looking at screen too long hurt our eye. Sitting with phone also cause back pain. And using phone before sleep make us sleep badly.",
    seg5: " So I think everyone should try to use technology less and spend more time in real life activity.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:

1. Lỗi Số nhiều & Danh từ đếm được (Noun Plurals & Countability):
- "three problem" -> "three problems" (Danh từ sau số đếm "three" phải ở số nhiều).
- "problem-solving skill", "social connection" -> "problem-solving skills", "social connections" (Kỹ năng giải quyết vấn đề và các mối liên kết xã hội nói chung nên dùng dạng số nhiều).
- "calculator for number" -> "calculators for numbers" (Công cụ tính toán và con số nói chung cần dạng số nhiều).
- "Our brain become" -> "Our brains become" (Nhóm đối tượng "we" thì có nhiều bộ não "brains" tương ứng).
- "spend more time on phone" -> "spend more time on their phones" (Cần tính từ sở hữu và danh từ số nhiều chỉ điện thoại của họ).
- "talking to real person" -> "talking to real people" (Giao tiếp với mọi người nói chung phải dùng danh từ tập hợp số nhiều "people").
- "Relationship become" -> "Relationships become" (Các mối quan hệ nói chung cần chia số nhiều).
- "many online friend" -> "many online friends" (Sau "many" bắt buộc là danh từ số nhiều).
- "Looking at screen" / "hurt our eye" -> "Looking at screens" / "hurts our eyes" (Nhìn vào các màn hình, và làm hại đến đôi mắt của chúng ta - số nhiều).

2. Lỗi Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement):
- "this cause" / "it cause" -> "this causes" / "it causes" (Chủ ngữ số ít yêu cầu động từ chia thêm "s").
- "depending on technology make" / "technology make" -> "depending on technology makes" / "technology makes" (Danh động từ V-ing làm chủ ngữ và danh từ không đếm được là số ít, động từ phải thêm "s").
- "Looking at screen... hurt" / "using phone... make" -> "Looking at screens... hurts" / "using a phone... makes" (Cụm chủ ngữ V-ing yêu cầu động từ chia số ít).

3. Lỗi Sử dụng Liên từ (Conjunction usage):
- "even they have" -> "even though they have" ("even" là phó từ nhấn mạnh, không thể đóng vai trò liên từ nối hai mệnh đề độc lập; bắt buộc phải dùng liên từ nhượng bộ "even though" hoặc "although").

4. Nhận xét học thuật: Bài nói mắc lỗi dày đặc về danh từ số nhiều đếm được và sự hòa hợp chủ-vị của danh động từ (Gerund). Người nói dịch word-by-word từ tiếng Việt "thậm chí" thành "even" dẫn đến sai ngữ pháp liên từ nghiêm trọng trong tiếng Anh.`
  },
  6: {
    seg1: "I think automation will create more unemployment because machine replace many manual job, worker need new skill that they do not have, and the gap between rich and poor will become bigger.",
    seg2: " First, automation replace many manual job. Factory worker, cashier, and delivery person may lose job because robot and machine can do the same work faster and cheaper.",
    seg3: " Second, worker who lose job need to learn completely new skill. But many worker, especially older worker, find it very difficult to learn new thing. They may not be able to find new job.",
    seg4: " Third, automation make inequality worse. The company that own the machine become richer, but the worker who lose job become poorer. The gap between rich and poor become bigger.",
    seg5: " So I think government must help worker who lose job because of automation by giving them training and financial support.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:

1. Lỗi Số nhiều & Danh từ đếm được (Noun Plurals & Countability):
- "machine replace many manual job" -> "machines replace many manual jobs" (Cần dùng danh từ số nhiều cho cả "machines" và "jobs" sau "many" để chỉ khái niệm chung).
- "worker need new skill" -> "workers need new skills" (Danh từ "workers" số nhiều làm chủ ngữ, "skills" số nhiều).
- "Factory worker, cashier, and delivery person" -> "Factory workers, cashiers, and delivery people" (Khi liệt kê các nghề nghiệp nói chung, bắt buộc phải dùng danh từ dạng số nhiều).
- "lose job" -> "lose their jobs" (Cụm từ thông dụng: "lose their jobs").
- "robot and machine" -> "robots and machines" (Dùng số nhiều để chỉ máy móc nói chung).
- "many worker, especially older worker" -> "many workers, especially older workers" (Sau "many" bắt buộc là danh từ số nhiều, cấu trúc ví dụ "older workers" cũng phải đồng dạng).
- "learn new thing" / "find new job" -> "learn new things" / "find a new job" hoặc "find new jobs".
- "The company that own the machine become" -> "The companies that own the machines become" (Sử dụng số nhiều đồng bộ cho các công ty sở hữu máy móc).

2. Lỗi Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement):
- "automation replace" / "automation make" -> "automation replaces" / "automation makes" (Chủ ngữ "automation" không đếm được là số ít, động từ cần chia "s/es").
- "The gap... become" -> "The gap... becomes" (Chủ ngữ chính là "The gap" số ít, động từ phải chia "becomes").

3. Lỗi Thiếu Mạo từ cho Danh từ Tập hợp (Missing Article for Collective Nouns):
- "between rich and poor" -> "between the rich and the poor" (Trong tiếng Anh, cấu trúc "the + Adjective" được dùng để chỉ một nhóm người tập hợp trong xã hội. Ví dụ: the rich - người giàu, the poor - người nghèo).

4. Nhận xét học thuật: Bài nói mắc lỗi lặp từ và quên chia danh từ số nhiều cực kỳ nghiêm trọng, làm giảm đáng kể điểm tiêu chí ngữ pháp (Grammatical Range and Accuracy). Người nói chưa nắm vững cấu trúc mệnh đề quan hệ với sự hòa hợp chủ-vị phức tạp và mạo từ xác định cho nhóm người "the rich/the poor".`
  },
  7: {
    seg1: "I think people should be more careful about their personal data online because there is risk of data theft, many people are not aware of the danger, and app and platform put pressure on people to share too much.",
    seg2: " First, personal data can be stolen by hacker. If your password is weak or you click on wrong link, hacker can get your personal information and use it to steal money or your identity.",
    seg3: " Second, many people do not know how dangerous it is to share personal data online. They do not read privacy policy and they do not understand how company use their data.",
    seg4: " Third, app and platform are designed to make people share more data. The default setting always share maximum data. It is very difficult to find privacy setting to protect yourself.",
    seg5: " So people should learn to protect their data better, and company should also be more transparent about how they use personal information.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:

1. Lỗi Số nhiều & Danh từ đếm được (Noun Plurals & Countability):
- "there is risk of data theft" -> "there is a risk of data theft" (Danh từ "risk" đếm được số ít phải có mạo từ "a").
- "app and platform" -> "apps and platforms" (Các ứng dụng và nền tảng nói chung cần chia số nhiều để làm chủ ngữ tương thích với động từ "are" và "put").
- "stolen by hacker", "hacker can get" -> "stolen by hackers", "hackers can get" (Danh từ chỉ chung hacker cần ở số nhiều).
- "click on wrong link" -> "click on the wrong link" (Danh từ "link" có tính từ "wrong" bổ nghĩa cần mạo từ xác định "the").
- "read privacy policy" -> "read privacy policies" (Đọc các chính sách bảo mật nói chung cần dùng số nhiều "policies").
- "how company use" -> "how companies use" (Danh từ "companies" số nhiều chỉ các công ty công nghệ nói chung, đi với động từ nguyên mẫu "use").
- "find privacy setting" -> "find privacy settings" (Trình cài đặt riêng tư luôn ở số nhiều "settings").

2. Lỗi Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement):
- "The default setting always share" -> "The default setting always shares" (Chủ ngữ số ít cần chia động từ thêm "s", hoặc dùng dạng số nhiều "The default settings always share").

3. Nhận xét học thuật: Người nói quên hầu hết mạo từ ("a risk", "the wrong link") và đuôi số nhiều của danh từ đếm được ("apps", "platforms", "hackers", "policies"). Cấu trúc câu diễn đạt còn tương đối thô sơ, chưa sử dụng được các cấu trúc giả định (Conditionals) để phân tích tác động rủi ro bảo mật một cách thuyết phục.`
  }
};

export const ANSWERS_B2: Record<number, AnswerSet> = {
  0: {
    seg1: "To be honest, I think working from home has more advantages overall. For me, it really comes down to three main things: a flexible schedule, the time saved on commuting, and of course, a better work-life balance.",
    seg2: " First off, on flexibility, when I worked remotely, I could organize my day around when I actually work best. Like, doing focused tasks in the morning and leaving meetings for the afternoon. In a normal office, that's usually just not possible, you know? That alignment makes a massive difference.",
    seg3: " And then there's the time saved on commuting, which is absolutely huge. In a busy city like Ho Chi Minh City, that can easily add up to ninety minutes a day—time that goes right back to you for sleep, exercise, cooking, or just hanging out with family.",
    seg4: " On top of that, your work-life balance definitely improves. Since you don't have to commute, you don't have that physical boundary between work and home anymore, so you have to create your own. And people who do this well really benefit a lot.",
    seg5: " So on balance, I'd say working from home is a really positive trend—but it works best when you're super intentional about setting clear boundaries.",
    note: "B2",
    note_b1: "So với B1: B2 dùng ngữ pháp đúng, giải thích tại sao flexibility có giá trị và phân tích rõ nét cơ chế của work-life balance.",
    note_c1: "So với C1: C1 phân tích sâu hơn về peak performance alignment và nuance của việc thiết lập ranh giới công việc."
  },
  1: {
    seg1: "Yeah, I think AI is genuinely changing the way we work, and three major effects we should keep an eye on are the automation of boring, repetitive tasks, the creation of brand new jobs, and the new skills we all need to learn to stay relevant.",
    seg2: " Starting with automation, tasks that used to take whole teams—like drafting standard reports, sorting data, or answering basic questions—can now be done in minutes. Honestly, I think that's a great thing because it frees people up from boring work.",
    seg3: " Then, we've got new types of jobs showing up alongside the ones disappearing—like AI prompt engineers, quality checkers, and integration specialists. But you see, the transition takes time, and people trying to adapt might find it pretty tough at first.",
    seg4: " Last but not least, these new skill requirements apply to almost every field, not just tech. Being able to work alongside AI tools and double-check their outputs is quickly becoming a basic expectation for everyone nowadays.",
    seg5: " Overall, I'd say AI is a very exciting and positive development. But we definitely need to support workers during this transition so the benefits reach everyone, not just a select few.",
    note: "B2",
    note_b1: "So với B1: B2 giải thích automation dưới góc nhìn 'giải phóng sức lao động', phân tích được độ trễ chuyển đổi (transition lag), và có câu kết tích cực.",
    note_c1: "So với C1: C1 phân tích sâu hơn luận điểm 'tái định hình thay vì loại bỏ' thông qua ví dụ ngành chẩn đoán hình ảnh và câu hỏi về phân phối chi phí xã hội."
  },
  2: {
    seg1: "Well, I believe social media has both great benefits and serious drawbacks, and we have to look at both side-by-side. For me, the three biggest concerns are the spread of fake news, the impact on young people's mental health, and the constant loss of privacy.",
    seg2: " To start with, fake news is a massive problem. These platforms are designed to maximize user engagement, so content that triggers strong emotions spreads like wildfire, whether it's actually true or not. It's a real issue built right into the system.",
    seg3: " And then there's the mental health side of things. The constant comparison with other people's perfect lives and waiting for likes creates a lot of anxiety, especially for teenagers who are still trying to figure out who they are.",
    seg4: " On top of that, online privacy is something most of us have just given up on without really understanding the consequences. I think we need much better digital education so people can make smarter choices about their data.",
    seg5: " So yeah, I'm not saying we should ban social media altogether. But with better platform design, clearer rules, and some real digital literacy, it can definitely be a force for good.",
    note: "B2",
    note_b1: "So với B1: B2 dùng từ vựng và ngữ pháp đa dạng, giải thích misinformation theo cơ chế vận hành của mạng xã hội, có thái độ khách quan.",
    note_c1: "So với C1: C1 mổ xẻ sâu hơn về mô hình kinh tế nền tảng (attention economy) và cấu trúc lại câu hỏi cốt lõi ở phần kết luận."
  },
  3: {
    seg1: "To be honest, I truly believe job satisfaction is way more important than a fat paycheck, and this shows up in three ways: how it affects your mental health, how it keeps you motivated over the years, and how it directly boosts your performance.",
    seg2: " First, when it comes to mental wellbeing, work takes up most of our waking hours. If you spend all that time doing something you hate or find pointless, it really drains your energy. Money brings security, sure, but it can't buy daily happiness.",
    seg3: " Second, for long-term motivation, a high salary is great at first, but that feeling tends to fade. What actually keeps you going year after year is whether you care about the work itself. When you love what you do, you naturally want to grow and improve.",
    seg4: " And finally, the connection to performance is super interesting. When people are happy with their jobs, they get better at them much faster and take more initiative. In the end, that often leads to better results, and honestly, better pay too!",
    seg5: " So my advice is always to look for work that matches your strengths and interests. The financial side usually takes care of itself more often than you'd expect.",
    note: "B2",
    note_b1: "So với B1: B2 lập luận logic mạch lạc, chỉ ra sự suy giảm tác dụng của lương theo thời gian và có tính khuyên răn thực tế.",
    note_c1: "So với C1: C1 phân tích triết lý hơn về động lực nội tại (intrinsic motivation) và hiệu ứng tích lũy (compounding) lên hiệu suất dài hạn."
  },
  4: {
    seg1: "I think encouraging young people to start their own businesses is a wonderful idea. The case for this rests on three things: the economic boost it brings, the chance to solve real-world problems, and the incredible personal growth you get—even if things don't work out.",
    seg2: " First of all, on economic growth, successful startups are the ones creating jobs, bringing fresh ideas, and driving innovation that massive corporations can't. The overall impact is hugely positive, even if a lot of individual businesses don't survive.",
    seg3: " And then, solving social problems is where it gets really exciting. We're seeing so many creative solutions in education, healthcare, and green tech coming from young founders who have the courage to try completely new things.",
    seg4: " Most importantly, the personal growth you get from building a business is unmatched. Making tough decisions, managing teams, and learning how to bounce back from failure develop real-world skills that you can never learn in a classroom.",
    seg5: " So we should absolutely encourage young founders, but we also need to be realistic with them. It's an incredible journey to grow as a person, regardless of whether the business makes millions or not.",
    note: "B2",
    note_b1: "So với B1: B2 nhìn nhận thẳng thắn tỷ lệ thất bại của startup, giải thích đóng góp kinh tế ở tầng vĩ mô và nhấn mạnh bài học từ vấp ngã.",
    note_c1: "So với C1: C1 sử dụng thuật ngữ cao cấp hơn ('cultivate', 'ecosystem') và phân biệt rõ nét giá trị trải nghiệm so với kiến thức hàn lâm."
  },
  5: {
    seg1: "To be honest, I think we're becoming far too dependent on technology, and there are three main warning signs: it weakens our independent problem-solving skills, it makes our friendships feel shallower, and it causes subtle health issues that creep up on us.",
    seg2: " Starting with problem-solving, whenever we face the slightest question, our instant reflex is to Google it or check our phones. The issue isn't that these tools exist, but that we rely on them for everything, which slowly makes our brains a bit lazy.",
    seg3: " And then there's the quality of our social connections. Sure, we're constantly 'connected' online, but those interactions are often just quick text replies and double-taps. Real, deep relationships need face-to-face attention, which screens can easily distract us from.",
    seg4: " Finally, health problems can build up very quietly. We're talking about ruined sleep from late-night scrolling, terrible posture, and a short attention span. None of these seem bad on a single day, but over time, they really harm our wellbeing.",
    seg5: " At the end of the day, tech itself isn't evil. It's all about mindful usage—making sure it's actually adding value to your life instead of replacing the things that truly matter.",
    note: "B2",
    note_b1: "So với B1: B2 phản biện tinh tế (GPS/calculator tốt nhưng lạm dụng thì có hại), phân biệt rõ sự kết nối ảo và sự gắn kết sâu sắc ngoài đời.",
    note_c1: "So với C1: C1 đi sâu vào phân tích tâm lý học nhận thức khi đối mặt với sự bất định (uncertainty) và quá trình bào mòn sức khỏe từ từ."
  },
  6: {
    seg1: "I'd say automation is bound to shake up the job market big time. Whether this causes long-term crises really depends on three key factors: which jobs disappear, how fast workers can learn new skills, and how fairly the benefits are shared.",
    seg2: " First off, the jobs that are going to feel the heat first are the highly repetitive and predictable ones—like factory work, cashiering, or basic data entry. These transitions are tough for the people affected, and they need real support to find new pathways.",
    seg3: " And that brings us to training, which is the most urgent challenge. Traditional schools are built for slow, gradual changes, but entire industries can shift overnight. We need major investments in rapid, practical retraining programs for adults.",
    seg4: " On top of that, we have to make sure the wealth created by automation doesn't just go to the tech owners. Good government policies can help redistribute some of these gains into retraining and stronger safety nets for displaced workers.",
    seg5: " So in my view, automation isn't inherently good or bad. It's a powerful tool, and its ultimate impact depends entirely on how we choose to manage it.",
    note: "B2",
    note_b1: "So với B1: B2 chia nhóm loại hình công việc cụ thể bị tác động, bàn luận về tốc độ đào tạo lệch pha với tốc độ công nghệ, và kêu gọi chính sách điều tiết.",
    note_c1: "So với C1: C1 phân tích sâu sắc hơn về 'timing mismatch' (độ trễ thời gian) và khái niệm 'force multiplier' thúc đẩy năng suất."
  },
  7: {
    seg1: "Yeah, I think we all need to be a lot more careful about our digital data, and there are three big reasons: the very real threat of identity theft, our general lack of awareness, and the sneaky way apps are designed to make us share everything.",
    seg2: " To begin with, data theft has serious real-life consequences. Phishing attacks and data breaches are so common now that anyone can get hit. Taking basic steps like using password managers and avoiding fishy links can save you a mountain of headache.",
    seg3: " Then, there's the massive awareness gap, which honestly isn't entirely our fault. Privacy agreements are written in dense legalese that's impossible to read. How can we give 'informed consent' when we can't even understand what we're signing?",
    seg4: " And worst of all, app interfaces are deliberately designed to trick us. Default settings almost always opt you into maximum data sharing, and finding the 'opt-out' switches can feel like a treasure hunt. They make sharing data the easiest path.",
    seg5: " So while we should definitely take personal precautions, the real game-changer would be laws that force companies to protect our privacy by default, rather than putting all the blame on the user.",
    note: "B2",
    note_b1: "So với B1: B2 chỉ rõ các hình thức đe dọa (phishing, breaches), cảm thông với người dùng vì các điều khoản quá phức tạp, và lên án thiết kế giao diện thao túng.",
    note_c1: "So với C1: C1 bàn luận về 'bất cân xứng thông tin có chủ đích' (structural asymmetry) và đề xuất can thiệp pháp lý ở mức độ hệ thống."
  }
};

export const ANSWERS_C1: Record<number, AnswerSet> = {
  0: {
    seg1: "Honestly, working from home is a massive win for a lot of professionals. But in my view, the three biggest perks—a flexible schedule, the hours saved on commuting, and the boost to work-life balance—aren't automatic. They entirely depend on how you manage them.",
    seg2: " When it comes to flexibility, the real value isn't just about rolling out of bed late. It's about aligning your core working hours with your personal peak energy. Personally, when I work remotely, I tackle my most demanding, focused tasks in the morning when my mind is sharpest, and leave meetings for the afternoon. In a rigid office, that kind of customization is practically impossible, yet it's what drives true quality.",
    seg3: " The time saved on commuting is a massive bonus. Getting back ninety minutes a day in Ho Chi Minh City traffic is a game-changer. That's time you can directly reinvest in getting enough sleep, working out, or making home-cooked meals. These aren't just 'nice-to-haves'; they're what keep us healthy and productive.",
    seg4: " As for work-life balance, it's actually the trickiest part. Leaving a physical office creates a natural psychological boundary—once you walk out, you're done. When your home is your office, that boundary vanishes. If you aren't deliberate about shutting down your laptop, work will slowly bleed into your personal life.",
    seg5: " So overall, remote work is a fantastic option—but it really demands high self-discipline and clear boundaries. The flexibility is wonderful, but you have to actively protect your personal space to make it work.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp cơ bản, từ vựng hạn chế, giải thích rất ngắn, không có ví dụ hay phân tích chiều sâu.",
    note_c1: "C1 — Điểm cao vì: từ vựng phong phú, tự nhiên ('alignment', 'nuanced', 'deliberate'), phân tích sâu về hiệu quả làm việc theo nhịp sinh học (peak performance alignment), giải thích cấu trúc ranh giới tâm lý (boundary mechanism) của work-life balance."
  },
  1: {
    seg1: "AI is completely restructuring the modern workplace. In my opinion, the three main developments—the automation of repetitive tasks, the creation of fresh job roles, and the rapid shift in skill requirements—are incredibly exciting, mostly because they're all colliding at once.",
    seg2: " Starting with automation, the crucial thing to understand is that AI is reshaping jobs rather than just wiping them out. Take radiologists, for example—they aren't being replaced by AI. Instead, a radiologist who knows how to collaborate with AI diagnostics is going to outperform and outpace one who doesn't. It's about augmentation, not total replacement.",
    seg3: " As old roles fade, we're seeing fascinating new careers emerge, like AI prompt designers and ethics regulators. But the real bottleneck is the speed mismatch. While a university degree takes four years to complete, entire industries can pivot in two. That leaves even the most eager workers facing a stressful skills gap.",
    seg4: " Furthermore, these new skill demands aren't restricted to tech geeks. Knowing how to leverage AI tools and critically evaluate their outputs is quickly becoming a foundational literacy across almost every single industry today.",
    seg5: " So, at the end of the day, I'm highly optimistic about AI. But we can't just leave workers to sink or swim; we must build robust retraining pathways to ensure the benefits are shared by the entire workforce.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp hệ thống, giải thích nông và lặp ý.",
    note_c1: "C1 — Điểm cao vì: Đưa ra ví dụ thực tế cực kỳ đắt giá (ngành chẩn đoán hình ảnh - radiologist), lập luận biện chứng về quan hệ giữa con người và máy móc, và cấu trúc câu chuyển tiếp vô cùng mượt mà."
  },
  2: {
    seg1: "It's undeniable that social media has introduced some deep-seated issues to our society. While it has its bright spots, the three primary areas of concern—the spread of misinformation, the mental health crisis among youth, and the slow erosion of privacy—are incredibly pressing.",
    seg2: " First, when we look at misinformation, the root of the problem is structural. These platforms thrive on the attention economy, meaning their algorithms are fine-tuned to boost engagement. Since sensationalized fake news triggers intense emotional reactions, it spreads lightyears faster than nuanced, factual reporting. It's a feature of the business model, not a bug.",
    seg3: " Secondly, the psychological impact on teenagers is well-documented and deeply worrying. Growing up in an environment of constant social comparison and dopamine-fueled feedback loops is incredibly toxic, especially for adolescents who are still in the fragile process of forming their self-identity.",
    seg4: " Lastly, the erosion of our privacy has happened so gradually that most of us have just shrugged and accepted it. We routinely click 'Agree' on privacy policies written in confusing legal jargon. I believe we desperately need systemic transparency and much stronger public digital literacy.",
    seg5: " Now, I'm not advocating for a complete ban on social media, because it does foster incredible communities. But we have to ask ourselves: what would these platforms look like if they were designed to prioritize human wellbeing rather than maximizing screen time?",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi diễn đạt vụng, thiếu các kết nối logic phức hợp giữa các vế câu.",
    note_c1: "C1 — Điểm cao vì: Sử dụng từ vựng phân tích học thuật ('structural', 'engagement amplification', 'erosion of privacy'), lập luận sắc sảo về mô hình kinh tế chú ý (attention economy), kết bài mở ra chiều kích tư duy phản biện cao."
  },
  3: {
    seg1: "I'm a firm believer that finding fulfillment in your work is infinitely more valuable than just chasing a high salary. The proof lies in three major dimensions: your daily mental wellbeing, your motivation over a decades-long career, and the fascinating way satisfaction actually drives performance.",
    seg2: " To start with mental wellbeing, we spend the vast majority of our waking lives at work. If you're dedicating those precious hours to something you find soul-crushing or meaningless, the psychological toll will eventually bleed into your health and relationships. A high salary might buy comfort, but it cannot buy back your daily peace of mind.",
    seg3: " Furthermore, money as a motivator has a very short shelf-life. A raise gives you a temporary high, but it quickly becomes the new baseline. What keeps you driven over a thirty-year career is intrinsic motivation—the genuine feeling that your work matters and that you're constantly growing.",
    seg4: " And the performance side is where the magic happens. Employees who are genuinely engaged in their roles naturally take more initiative, learn faster, and deliver superior results. Ironically, this high performance often leads to rapid promotions and better financial rewards anyway, so it's rarely a straight choice between the two.",
    seg5: " My ultimate advice is to seek out careers where your natural talents overlap with what you care about. If you focus on mastery and satisfaction first, the financial rewards have a funny way of following.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi chia động từ, lặp từ vựng đơn giản quá nhiều.",
    note_c1: "C1 — Điểm cao vì: cấu trúc lập luận đa chiều (bác bỏ giả định lưỡng phân - false dichotomy), phân tích sâu về hiệu ứng kép của động lực tự thân và năng lực chủ động (intrinsic initiative)."
  },
  4: {
    seg1: "Cultivating an entrepreneurial spirit among the youth is one of the most impactful things a country can do. In my view, the core arguments for this are the massive economic momentum it creates, the unique solutions it brings to social crises, and the unparalleled personal growth it offers—even in the face of failure.",
    seg2: " Let's be realistic: startup failure rates are incredibly high. However, the handful of ventures that do survive become powerful engines for job creation, tax revenue, and disruptive innovation that slow-moving corporations simply can't match. Vietnam's vibrant startup ecosystem is a perfect testament to this creative destruction.",
    seg3: " Beyond economics, what excites me most is social entrepreneurship. We're seeing young founders tackle systemic issues in education, clean energy, and sustainable farming by combining cutting-edge tech with a genuine desire to uplift their communities.",
    seg4: " But the most honest argument is personal growth. Building a business from scratch under real-world pressure teaches you leadership, emotional resilience, and how to look failure in the eye and learn from it. Those are invaluable competencies that no textbook or lecture hall can ever cultivate.",
    seg5: " So we should absolutely encourage young dreamers, but we must frame it correctly. It's not a golden ticket to easy wealth; it's a rigorous masterclass in self-development. And that experience is priceless, regardless of the business's eventual outcome.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: ngữ pháp bồi, ý tưởng ngây ngô thiếu thực chứng.",
    note_c1: "C1 — Điểm cao vì: phân tích sâu bằng tư duy hệ thống (phân tách kết quả cá thể vs tác động hệ sinh thái vĩ mô), lập luận nhân văn và chân thực về thất bại như một phòng thí nghiệm năng lực."
  },
  5: {
    seg1: "Our growing dependence on technology is a silent epidemic that we need to address immediately. For me, the three most critical areas of concern are the degradation of our independent critical thinking, the shallowing of our interpersonal relationships, and the long-term physical health consequences.",
    seg2: " On critical thinking, the danger isn't the technology itself, but our cognitive offloading. The second we hit a minor snag or question, we reflexively ask an AI or search engine. By bypassing the discomfort of not knowing, we're starving our brains of the very exercise required to build deep problem-solving skills and intellectual stamina.",
    seg3: " Secondly, we're suffering from a paradox of connection. We're hyper-connected digitally, yet deeply isolated emotionally. True intimacy and deep human bonds require sustained, undistracted attention. When every conversation is constantly interrupted by buzzing notifications, our relationships naturally become superficial.",
    seg4: " And physically, the damage accumulates in the background—chronic sleep deprivation from blue light exposure, posture issues, and a fragmented attention span. Individually, these seem minor, but collectively, they're severely eroding our quality of life.",
    seg5: " The solution isn't to become tech-hating hermits, but to practice digital mindfulness. We have to take back control of our attention and actively decide when technology is serving us, and when we are serving it.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi liên từ, diễn đạt rời rạc và các ví dụ rập khuôn tẻ nhạt.",
    note_c1: "C1 — Điểm cao vì: luận điểm độc đáo về mặt tri thức học ('encountering uncertainty' - đối mặt với sự bất định), phân biệt thông minh giữa 'connectedness' và 'intimacy', giải pháp thiết thực hướng về lối sống tỉnh thức."
  },
  6: {
    seg1: "Automation is set to radically redefine the global labor landscape in the coming years. Whether this transition leads to widespread prosperity or economic crisis depends entirely on three things: which sectors we automate, how quickly we can retrain workers, and how we distribute the massive productivity gains.",
    seg2: " First, we have to recognize that routine, predictable jobs are the first in line for automation. While this improves efficiency for companies, it displaces real human beings who have bills to pay. We can't just treat these workers as collateral damage; we have to build visible, dignified transition paths for them.",
    seg3: " The real crisis point, however, is the educational lag. Our academic institutions are designed for a slower era—it takes years to update a curriculum, while industries can revolutionize in months. We need to completely transition from a 'one-and-done' degree model to a system of lifelong, rapid-response adult micro-credentials.",
    seg4: " Furthermore, automation acts as a massive wealth multiplier for capital owners while squeezing labor. Without active policy intervention—like tax incentives for employee retraining or robust social safety nets—we risk widening the wealth gap to a dangerous degree.",
    seg5: " Technological progress is inevitable, but its social outcomes are not. We aren't helpless observers; we have full agency to shape policies that make automation work for humanity, not against it.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi danh từ số nhiều, diễn dịch ý quá đơn giản.",
    note_c1: "C1 — Điểm cao vì: vạch rõ bài toán lệch pha chu kỳ (timing mismatch) của giáo dục và sự biến động thị trường, nhấn mạnh vai trò kiến tạo của chính sách công thay vì chấp nhận công nghệ như định mệnh."
  },
  7: {
    seg1: "Digital privacy is one of the defining civil rights issues of the twenty-first century. If we want to protect ourselves, we have to understand the three distinct angles of this threat: the sophisticated risk of data theft, the pervasive public apathy around personal data, and the manipulative designs of modern platforms.",
    seg2: " On a personal level, data security breaches have devastating, real-world consequences, ranging from financial ruin to complete identity theft. While basic practices like using multi-factor authentication and encrypted managers are vital, they're merely individual shields against a massive, coordinated threat.",
    seg3: " The broader issue is the asymmetry of information. Tech giants intentionally draft incredibly long, complex privacy agreements to obscure how they harvest and monetize our lives. Expecting average users to give 'informed consent' under these deceptive conditions is completely unrealistic.",
    seg4: " This is compounded by 'dark patterns' in UI design. Platforms deliberately construct their interfaces to make data-sharing the default, frictionless setting, while hiding privacy controls behind confusing menus. They make it exhausting for users to defend their own data.",
    seg5: " Ultimately, while personal vigilance is important, it's not enough. We need to move away from blaming the victim and instead enact sweeping legislation that mandates privacy-by-design as a non-negotiable legal standard.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi mạo từ, dùng từ vụng về và câu cú bị cắt vụn thiếu tính liên tục.",
    note_c1: "C1 — Điểm cao vì: phân tích sâu sắc khái niệm 'thiết kế mặc định' (privacy by default) chống lại cấu trúc giao diện thao túng, lập luận vượt ra ngoài trách nhiệm cá nhân hướng đến trách nhiệm doanh nghiệp."
  }
};
