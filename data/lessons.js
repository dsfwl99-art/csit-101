/*
 * CSIT-101 Chapter 1 – lesson content.
 * Source: the course slides (CSIT-101 Chapter 1, slides 13–68). Do not add facts that are not in the slides.
 *
 * Each lesson has:
 *   id        – lesson number (1–9)
 *   title     – lesson title
 *   short     – one-line description for the home page
 *   slides    – which slides the lesson comes from
 *   summary   – HTML for the Summary tab
 *   glossary  – key terms. Every glossary term is also a flashcard.
 *               { term, def, ar, arNote (optional: short Arabic explanation for difficult terms) }
 */
window.COURSE = {
  code: "CSIT-101",
  name: "Introduction to Artificial Intelligence",
  /* Chapters. Chapter 2 is added by data/lessons-ch2.js. */
  chapters: [
    { id: 1, title: "Introduction to Artificial Intelligence", short: "What AI is, its history, types, benefits, risks, and real-world uses." }
  ],
  /* Every lesson has a unique id. Chapter 1 lessons are 1–9 (chapter: 1). */
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 1,
      title: "What is Artificial Intelligence?",
      short: "Intelligence, the types of intelligence, and what AI means.",
      slides: "Slides 16–23",
      summary: `
<h3>What is intelligence?</h3>
<p><strong>Intelligence</strong> is the ability to <strong>get</strong> knowledge and skills and <strong>use</strong> them. With intelligence we can:</p>
<ul>
  <li>solve problems</li>
  <li>adapt to new situations</li>
  <li>understand complex ideas</li>
  <li>learn from experience</li>
</ul>
<p>Intelligence involves <strong>reasoning</strong> (thinking in a logical way), <strong>perception</strong> (understanding what we see and hear), <strong>planning</strong>, and <strong>decision-making</strong>.</p>

<h3>What is human intelligence?</h3>
<p><strong>Human intelligence</strong> is the <strong>cognitive</strong> (thinking) ability of humans to think, learn, reason, solve problems, understand abstract ideas, and adapt to changing environments.</p>
<p>It includes many mental abilities: <strong>memory, creativity, emotional understanding, and social skills</strong>. These abilities work together. They help humans interact with the world and change it.</p>

<h3>Types of intelligence (Howard Gardner)</h3>
<p>Psychologists, especially <strong>Howard Gardner</strong>, say there are <strong>many types of intelligence</strong>. Common types are:</p>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Type</th><th scope="col">Simple meaning</th></tr></thead>
  <tbody>
    <tr><th scope="row">Logical-Mathematical</th><td>Problem-solving, reasoning, and number skills.</td></tr>
    <tr><th scope="row">Linguistic</th><td>Using language well to communicate.</td></tr>
    <tr><th scope="row">Spatial</th><td>Seeing objects in your mind (in space) and moving them around.</td></tr>
    <tr><th scope="row">Musical</th><td>Being sensitive to rhythm, sound, and music.</td></tr>
    <tr><th scope="row">Bodily-Kinesthetic</th><td>Controlling body movements; physical skills.</td></tr>
    <tr><th scope="row">Interpersonal</th><td>Understanding other people and working well with them.</td></tr>
    <tr><th scope="row">Intrapersonal</th><td>Knowing yourself and understanding your own emotions.</td></tr>
    <tr><th scope="row">Naturalistic</th><td>Recognizing and grouping things in the natural world.</td></tr>
  </tbody>
</table></div>
<p class="tip"><strong>Memory trick:</strong> <em>Inter</em>personal = <em>between</em> you and other people. <em>Intra</em>personal = <em>inside</em> yourself.</p>

<h3>Modern views: EQ and AI</h3>
<ul>
  <li><strong>Emotional Intelligence (EQ)</strong>: recognizing, understanding, and managing emotions.</li>
  <li><strong>Artificial Intelligence (AI)</strong>: the simulation (copy) of human-like intelligence by machines.</li>
</ul>

<h3>What is Artificial Intelligence (AI)?</h3>
<p><strong>Artificial Intelligence (AI)</strong> is a <strong>field of computer science</strong>. It builds systems that can do tasks that usually need <strong>human intelligence</strong>, such as learning, reasoning, and self-development. AI is also called <strong>"Machine Intelligence"</strong>.</p>
<p>Apps and devices with AI can:</p>
<ul>
  <li>see and identify objects</li>
  <li>understand and respond to human language</li>
  <li>learn from new information and experience</li>
  <li>make detailed recommendations to users and experts</li>
  <li>act independently, without human help. A classic example is a <strong>self-driving car</strong>.</li>
</ul>

<h3>Key aspects of AI</h3>
<ul>
  <li><strong>Mimicking human intelligence:</strong> AI tries to build systems that do tasks which normally need human thinking.</li>
  <li><strong>Learning and adaptation:</strong> AI learns from data, adapts to new information, and gets better over time.</li>
  <li><strong>Problem-solving and decision-making:</strong> AI studies complex situations and makes informed decisions based on data and patterns.</li>
  <li><strong>Wide range of applications:</strong> AI is used in many fields, such as healthcare, finance, transportation, and entertainment.</li>
</ul>

<h3>AI and data</h3>
<p>Modern organizations <strong>collect large amounts of data</strong> from many sources: smart sensors, human-generated content, monitoring tools, and system logs. AI <strong>analyzes the data and uses it</strong> to help the business. For example, AI can:</p>
<ul>
  <li>respond to people in customer support conversations</li>
  <li>create original images and text for marketing</li>
  <li>make smart suggestions for analytics</li>
</ul>
<p class="key-point">In the end, AI is about making <strong>software smarter</strong> for customized user interactions and complex problem-solving.</p>
`,
      glossary: [
        { term: "Intelligence", def: "The ability to get knowledge and skills and use them to solve problems, adapt to new situations, understand complex ideas, and learn from experience.", ar: "الذكاء" },
        { term: "Human Intelligence", def: "The thinking ability of humans to learn, reason, solve problems, understand abstract ideas, and adapt to change. It includes memory, creativity, emotional understanding, and social skills.", ar: "الذكاء البشري" },
        { term: "Logical-Mathematical Intelligence", def: "Problem-solving, reasoning, and number skills.", ar: "الذكاء المنطقي الرياضي" },
        { term: "Linguistic Intelligence", def: "The ability to use language well to communicate.", ar: "الذكاء اللغوي" },
        { term: "Spatial Intelligence", def: "The ability to see objects in your mind and move them in space.", ar: "الذكاء المكاني", arNote: "القدرة على تخيّل الأشياء وتحريكها في الفراغ (ثلاثي الأبعاد)." },
        { term: "Musical Intelligence", def: "Being sensitive to rhythm, sound, and music.", ar: "الذكاء الموسيقي" },
        { term: "Bodily-Kinesthetic Intelligence", def: "Control of body movements and physical skills.", ar: "الذكاء الجسدي الحركي", arNote: "التحكم في حركة الجسم والمهارات البدنية." },
        { term: "Interpersonal Intelligence", def: "Understanding other people and interacting well with them.", ar: "الذكاء الاجتماعي (بين الأشخاص)", arNote: "Inter = مع الآخرين: فهم الناس والتعامل معهم بشكل جيد." },
        { term: "Intrapersonal Intelligence", def: "Self-awareness and understanding your own emotions.", ar: "الذكاء الذاتي (داخل الشخص)", arNote: "Intra = داخل النفس: أن تفهم نفسك ومشاعرك." },
        { term: "Naturalistic Intelligence", def: "The ability to recognize and group (categorize) things in the natural world.", ar: "الذكاء الطبيعي" },
        { term: "Emotional Intelligence (EQ)", def: "Recognizing, understanding, and managing emotions.", ar: "الذكاء العاطفي" },
        { term: "Artificial Intelligence (AI)", def: "A computer science field that builds systems that can do tasks that usually need human intelligence, such as learning, reasoning, and self-development.", ar: "الذكاء الاصطناعي" },
        { term: "Machine Intelligence", def: "Another name for Artificial Intelligence (AI).", ar: "ذكاء الآلة" },
        { term: "Mimicking Human Intelligence", def: "A key aspect of AI: building systems that do tasks which normally need human thinking abilities.", ar: "محاكاة الذكاء البشري", arNote: "Mimic = يقلّد / يحاكي." },
        { term: "Learning and Adaptation", def: "A key aspect of AI: AI learns from data, adapts to new information, and improves its performance over time.", ar: "التعلّم والتكيّف" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 2,
      title: "History and Evolution of AI",
      short: "From artificial neurons in 1943 to ChatGPT in 2022, including the AI winters.",
      slides: "Slides 24–28",
      summary: `
<h3>Where did AI start?</h3>
<p>In his <strong>1950</strong> paper <strong>"Computing Machinery and Intelligence"</strong>, <strong>Alan Turing</strong> asked whether machines could think. The slides say that in this paper Turing <strong>first coined the term "artificial intelligence"</strong> and presented it as a theoretical and philosophical idea.</p>
<aside class="note" role="note"><strong>Note:</strong> Many other sources say the term "artificial intelligence" was first used by <strong>John McCarthy in 1956</strong>. For this course and the exam, use the slides' answer: <strong>Alan Turing, 1950</strong>.</aside>
<p>But AI as we know it today is the result of the <strong>work of many scientists and engineers over several decades</strong>.</p>

<h3>Timeline</h3>
<ol class="timeline">
  <li class="tl-era">1940 – 1980</li>
  <li class="tl-item">
    <span class="tl-date">1943</span>
    <div class="tl-body"><h4>Artificial neurons</h4>
    <p><strong>Warren McCulloch</strong> and <strong>Walter Pitts</strong> proposed a model of <strong>artificial neurons</strong>. This was the foundation of <strong>neural networks</strong>, the core technology in AI.</p></div>
  </li>
  <li class="tl-item">
    <span class="tl-date">1950</span>
    <div class="tl-body"><h4>The Turing Test</h4>
    <p><strong>Alan Turing</strong> published "Computing Machinery and Intelligence". It introduced the <strong>Turing Test</strong> to assess (measure) machine intelligence.</p></div>
  </li>
  <li class="tl-item">
    <span class="tl-date">1951–1969</span>
    <div class="tl-body"><h4>First neural nets and chatbots</h4>
    <ul>
      <li><strong>SNARC</strong>: the first neural net machine, built by graduate students <strong>Marvin Minsky</strong> and <strong>Dean Edmonds</strong>.</li>
      <li><strong>Perceptron</strong>: one of the earliest neural network models, developed by <strong>Frank Rosenblatt</strong>.</li>
      <li><strong>ELIZA</strong>: one of the first chatbots, created by <strong>Joseph Weizenbaum</strong>. It acted like a Rogerian psychotherapist (a type of therapist).</li>
    </ul></div>
  </li>
  <li class="tl-item tl-winter">
    <span class="tl-date">1969–1979</span>
    <div class="tl-body"><h4>❄ The first AI winter</h4>
    <p><strong>Marvin Minsky</strong> showed the <strong>limitations of neural networks</strong>, so neural network research went down for a time. The first <strong>"AI winter"</strong> happened because of <strong>reduced funding</strong> and <strong>hardware and computing limits</strong>.</p></div>
  </li>

  <li class="tl-era">1980 – 2006</li>
  <li class="tl-item">
    <span class="tl-date">1980s</span>
    <div class="tl-body"><h4>Expert systems and new interest</h4>
    <p>Interest came back, with <strong>government funding</strong> for AI research, mainly in <strong>translation and transcription</strong>.</p>
    <ul>
      <li><strong>Expert systems</strong>, like <strong>MYCIN</strong>, became popular. They copied human decision-making in specific areas, like <strong>medicine</strong>.</li>
      <li>Neural networks came back. <strong>David Rumelhart</strong> and <strong>John Hopfield</strong> published papers on <strong>deep learning</strong> techniques. They showed that computers could <strong>learn from experience</strong>.</li>
    </ul></div>
  </li>
  <li class="tl-item tl-winter">
    <span class="tl-date">1987–1997</span>
    <div class="tl-body"><h4>❄ The second AI winter</h4>
    <p>Because of other <strong>socio-economic factors</strong> and the <strong>dot-com boom</strong>, a second AI winter started. AI research became <strong>fragmented</strong> (split into small parts): teams solved domain-specific problems for different use cases.</p></div>
  </li>
  <li class="tl-item">
    <span class="tl-date">1997–2006</span>
    <div class="tl-body"><h4>Big achievements</h4>
    <ul>
      <li><strong>IBM's Deep Blue</strong> chess software defeated world chess champion <strong>Garry Kasparov</strong>.</li>
      <li><strong>Judea Pearl</strong> published a book that brought <strong>probability and decision theory</strong> into AI research.</li>
      <li><strong>Geoffrey Hinton</strong> and others made <strong>deep learning</strong> popular. Neural networks came back strongly.</li>
    </ul>
    <p>However, <strong>commercial interest remained limited</strong>.</p></div>
  </li>

  <li class="tl-era">2007 – Present</li>
  <li class="tl-item">
    <span class="tl-date">2007–2018</span>
    <div class="tl-body"><h4>Cloud computing and deep learning</h4>
    <p><strong>Cloud computing</strong> made computing power and AI infrastructure easier to get. This led to more adoption, innovation, and progress in <strong>machine learning</strong>.</p>
    <ul>
      <li><strong>AlexNet</strong>: a <strong>convolutional neural network (CNN)</strong> made by Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton. It won the <strong>ImageNet</strong> competition and showed the power of deep learning in <strong>image recognition</strong>.</li>
      <li><strong>Google's AlphaZero</strong> mastered chess, shogi, and Go <strong>without human data</strong>. It learned by <strong>self-play</strong> (playing against itself).</li>
    </ul></div>
  </li>
  <li class="tl-item">
    <span class="tl-date">2022</span>
    <div class="tl-body"><h4>ChatGPT</h4>
    <p><strong>OpenAI's ChatGPT</strong>, a chatbot that uses AI and <strong>natural language processing (NLP)</strong> to have human-like conversations and complete tasks, became widely known. This renewed interest and development in AI.</p></div>
  </li>
</ol>

<h3>The two AI winters at a glance</h3>
<div class="table-wrap"><table>
  <thead><tr><th scope="col"></th><th scope="col">When</th><th scope="col">Why</th></tr></thead>
  <tbody>
    <tr><th scope="row">First AI winter</th><td>1969–1979</td><td>Minsky showed the limits of neural networks; reduced funding; hardware and computing limits.</td></tr>
    <tr><th scope="row">Second AI winter</th><td>1987–1997</td><td>Socio-economic factors and the dot-com boom; research became fragmented.</td></tr>
  </tbody>
</table></div>
`,
      glossary: [
        { term: "Computing Machinery and Intelligence", def: "Alan Turing's 1950 paper. It asked whether machines could think and introduced the Turing Test. The slides say it first coined the term \"artificial intelligence\".", ar: "الآلات الحاسبة والذكاء (ورقة تورنغ البحثية)" },
        { term: "Turing Test", def: "A test introduced by Alan Turing in 1950 to assess (measure) machine intelligence.", ar: "اختبار تورنغ" },
        { term: "Artificial Neuron", def: "A model proposed by McCulloch and Pitts in 1943. It was the foundation of neural networks.", ar: "خلية عصبية اصطناعية" },
        { term: "Neural Network", def: "The core technology within AI. It is built from artificial neurons.", ar: "شبكة عصبية", arNote: "نظام حاسوبي مستوحى من طريقة عمل خلايا الدماغ." },
        { term: "SNARC", def: "The first neural net machine, built by graduate students Marvin Minsky and Dean Edmonds.", ar: "سنارك (أول آلة شبكة عصبية)" },
        { term: "Perceptron", def: "One of the earliest models of a neural network, developed by Frank Rosenblatt.", ar: "البيرسيبترون" },
        { term: "ELIZA", def: "One of the first chatbots, created by Joseph Weizenbaum. It acted like a Rogerian psychotherapist.", ar: "إليزا (من أوائل روبوتات المحادثة)" },
        { term: "AI Winter", def: "A time when AI research and funding went down. The first was 1969–1979; the second was 1987–1997.", ar: "شتاء الذكاء الاصطناعي", arNote: "فترة تراجع فيها الاهتمام والتمويل لأبحاث الذكاء الاصطناعي." },
        { term: "Expert System", def: "A system that copies human decision-making in a specific area, like medicine. MYCIN is an example from the 1980s.", ar: "نظام خبير" },
        { term: "Deep Learning", def: "Techniques that show computers can learn from experience. Geoffrey Hinton and others made it popular. It is a subset of machine learning.", ar: "التعلّم العميق" },
        { term: "Deep Blue", def: "IBM's chess software that defeated world chess champion Garry Kasparov (1997).", ar: "ديب بلو (برنامج الشطرنج من IBM)" },
        { term: "Cloud Computing", def: "Technology that, from 2007 to 2018, made computing power and AI infrastructure more accessible.", ar: "الحوسبة السحابية" },
        { term: "AlexNet", def: "A convolutional neural network (CNN) by Krizhevsky, Sutskever, and Hinton. It won the ImageNet competition and showed the power of deep learning in image recognition.", ar: "أليكس نت (شبكة عصبية التفافية)", arNote: "CNN = الشبكة العصبية الالتفافية، تُستخدم كثيراً للتعرّف على الصور." },
        { term: "AlphaZero", def: "Google's AI that mastered chess, shogi, and Go without human data, by self-play.", ar: "ألفا زيرو", arNote: "Self-play = اللعب الذاتي: يتعلّم باللعب ضد نفسه." },
        { term: "Natural Language Processing (NLP)", def: "AI that works with human language. Chatbots like ChatGPT (2022) use AI and NLP to have human-like conversations.", ar: "معالجة اللغة الطبيعية" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 3,
      title: "Types of AI",
      short: "Weak AI vs Strong AI, and the 4 types: reactive, limited memory, theory of mind, self-aware.",
      slides: "Slides 30–31",
      summary: `
<h3>Why do we have types of AI?</h3>
<p>Researchers defined <strong>types of AI</strong> to describe its <strong>level of complexity and sophistication</strong>. A useful way to group AI is by <strong>what the machine can do</strong>.</p>

<h3>Weak AI vs Strong AI</h3>
<div class="table-wrap"><table>
  <thead><tr><th scope="col"></th><th scope="col">Weak AI</th><th scope="col">Strong AI</th></tr></thead>
  <tbody>
    <tr><th scope="row">Other names</th><td><strong>Narrow AI</strong></td><td><strong>Artificial General Intelligence (AGI)</strong>, <strong>General AI</strong></td></tr>
    <tr><th scope="row">What it does</th><td>Does <strong>one specific task</strong> or a set of tasks.</td><td>Understands, learns, and uses knowledge across a <strong>wide range of tasks</strong>, at a level <strong>equal to or better than</strong> human intelligence.</td></tr>
    <tr><th scope="row">Does it exist today?</th><td><strong>Yes</strong></td><td><strong>No.</strong> It is only <strong>theoretical</strong>. No known AI system comes close.</td></tr>
    <tr><th scope="row">Examples</th><td>Amazon's Alexa, Apple's Siri, a social media chatbot, the self-driving cars promised by Tesla</td><td>None yet</td></tr>
  </tbody>
</table></div>
<p>Researchers say that <strong>if AGI is even possible</strong>, it needs <strong>major increases in computing power</strong>. Even with recent progress, the <strong>self-aware AI of science fiction</strong> stays in science fiction.</p>

<h3>The 4 main types of AI</h3>
<p>AI can also be organized by <strong>stages of development</strong>. Four stages are commonly recognized:</p>
<div class="type-grid">
  <div class="type-card">
    <span class="type-num">1</span>
    <h4>Reactive machines</h4>
    <p>Limited AI that only <strong>reacts to stimuli</strong> (inputs) using <strong>preprogrammed rules</strong>. It does <strong>not use memory</strong>, so it <strong>cannot learn</strong> from new data.</p>
    <p class="type-ex"><strong>Example:</strong> IBM's <strong>Deep Blue</strong>, which beat chess champion Garry Kasparov in 1997.</p>
    <span class="badge badge-yes">Exists today</span>
  </div>
  <div class="type-card">
    <span class="type-num">2</span>
    <h4>Limited memory</h4>
    <p><strong>Most modern AI</strong> is limited memory. It <strong>uses memory to improve over time</strong> by being trained with new data, usually through an artificial neural network or another training model.</p>
    <p class="type-ex"><strong>Example:</strong> <strong>Deep learning</strong> (a subset of machine learning) is limited memory AI.</p>
    <span class="badge badge-yes">Exists today</span>
  </div>
  <div class="type-card">
    <span class="type-num">3</span>
    <h4>Theory of mind</h4>
    <p>AI that can <strong>emulate (copy) the human mind</strong>, with decision-making equal to a human. It could <strong>recognize and remember emotions</strong> and <strong>react in social situations</strong> like a human.</p>
    <p class="type-ex">Research about it is ongoing.</p>
    <span class="badge badge-no">Does NOT exist yet</span>
  </div>
  <div class="type-card">
    <span class="type-num">4</span>
    <h4>Self-aware</h4>
    <p>A <strong>step above theory of mind</strong>. A <strong>mythical machine</strong> that is <strong>aware of its own existence</strong> and has the intellectual and emotional abilities of a human.</p>
    <p class="type-ex">Like theory of mind AI, it is not real today.</p>
    <span class="badge badge-no">Does NOT exist yet</span>
  </div>
</div>

<h3>Quick comparison of the 4 types</h3>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Type</th><th scope="col">Uses memory / learns?</th><th scope="col">Exists today?</th><th scope="col">Example</th></tr></thead>
  <tbody>
    <tr><th scope="row">Reactive machines</th><td>No</td><td>Yes</td><td>Deep Blue</td></tr>
    <tr><th scope="row">Limited memory</th><td>Yes</td><td>Yes (most modern AI)</td><td>Deep learning</td></tr>
    <tr><th scope="row">Theory of mind</th><td>—</td><td>No</td><td>—</td></tr>
    <tr><th scope="row">Self-aware</th><td>—</td><td>No</td><td>—</td></tr>
  </tbody>
</table></div>
`,
      glossary: [
        { term: "Weak AI", def: "AI that is designed to do a specific task or a set of tasks. Examples: Alexa, Siri, a social media chatbot.", ar: "الذكاء الاصطناعي الضعيف" },
        { term: "Narrow AI", def: "Another name for Weak AI: AI made for a specific task or set of tasks.", ar: "الذكاء الاصطناعي الضيّق (المحدود)" },
        { term: "Strong AI", def: "AI that can understand, learn, and apply knowledge across a wide range of tasks at a level equal to or better than humans. It is only theoretical today.", ar: "الذكاء الاصطناعي القوي" },
        { term: "Artificial General Intelligence (AGI)", def: "Another name for Strong AI (also called General AI). If it is possible, it needs major increases in computing power.", ar: "الذكاء الاصطناعي العام" },
        { term: "Reactive Machines", def: "Limited AI that only reacts to stimuli using preprogrammed rules. It has no memory and cannot learn. Example: Deep Blue.", ar: "الآلات التفاعلية (آلات رد الفعل)" },
        { term: "Stimuli", def: "Things (inputs) that a system reacts to. Reactive machines react to different kinds of stimuli.", ar: "المحفّزات / المثيرات" },
        { term: "Preprogrammed Rules", def: "Rules written into a system before it is used. Reactive machines follow these rules.", ar: "قواعد مبرمجة مسبقاً" },
        { term: "Limited Memory AI", def: "AI that uses memory to improve over time by training with new data. Most modern AI, including deep learning, is limited memory.", ar: "ذكاء اصطناعي ذو ذاكرة محدودة" },
        { term: "Theory of Mind AI", def: "AI that could copy the human mind: recognize and remember emotions and react in social situations like a human. It does not exist yet.", ar: "ذكاء اصطناعي بنظرية العقل", arNote: "ذكاء يفهم مشاعر الناس ويتصرّف اجتماعياً مثل الإنسان — غير موجود حالياً." },
        { term: "Self-Aware AI", def: "A mythical machine, one step above theory of mind, that is aware of its own existence and has human intellectual and emotional abilities. It does not exist.", ar: "ذكاء اصطناعي واعٍ بذاته", arNote: "آلة تعرف أنها موجودة ولها مشاعر وعقل مثل الإنسان — خيالية وغير موجودة." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 4,
      title: "Artificial Intelligence vs Augmented Intelligence",
      short: "AI that replaces human work vs AI that helps humans work better.",
      slides: "Slides 32–35",
      summary: `
<h3>Two different approaches</h3>
<p><strong>Artificial Intelligence (AI)</strong> and <strong>Augmented Intelligence (AuI)</strong> are two different ways that humans work with and use AI:</p>
<ul>
  <li><strong>AI</strong> tries to build systems that do tasks <strong>autonomously</strong> (on their own). It may <strong>replace human roles</strong>.</li>
  <li><strong>Augmented Intelligence</strong> uses AI to <strong>enhance (improve) human abilities</strong>. Humans and machines <strong>work together</strong> as partners.</li>
</ul>

<h3>What is augmented intelligence?</h3>
<ul>
  <li>It is a concept where AI <strong>enhances human intelligence instead of replacing it</strong>.</li>
  <li>Its <strong>main goal</strong> is to <strong>improve decision-making and actions</strong> by using advanced AI technologies.</li>
  <li>Traditional AI often tries to <strong>automate tasks completely</strong>. Augmented intelligence focuses on <strong>human-machine collaboration</strong> to get better results.</li>
  <li>Think of it as a <strong>virtual co-pilot</strong>: it helps with information and tasks and gives the needed data, but it <strong>does not make decisions on its own</strong>.</li>
  <li>It is a <strong>supportive tool</strong> in the workplace that improves <strong>employee efficiency and job performance</strong>.</li>
  <li>It helps <strong>innovation and business growth</strong> in sectors such as <strong>healthcare, banking, and social media</strong>.</li>
  <li>It <strong>amplifies</strong> (increases) human intelligence through good <strong>data access and data collection</strong>. This makes it valuable in today's data-driven world.</li>
</ul>

<h3>Comparison table</h3>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Feature</th><th scope="col">Artificial Intelligence (AI)</th><th scope="col">Augmented Intelligence</th></tr></thead>
  <tbody>
    <tr><th scope="row">Goal</th><td>Automate tasks</td><td>Enhance human capabilities</td></tr>
    <tr><th scope="row">Human involvement</th><td>Minimal</td><td>High</td></tr>
    <tr><th scope="row">Decision-making</th><td>Autonomous</td><td>Collaborative</td></tr>
    <tr><th scope="row">Examples</th><td>Self-driving cars, chatbots</td><td>Decision support systems, virtual assistants</td></tr>
  </tbody>
</table></div>
<p class="tip"><strong>Easy way to remember:</strong> AI = the machine works <em>instead of</em> you. Augmented Intelligence = the machine works <em>with</em> you.</p>
`,
      glossary: [
        { term: "Augmented Intelligence (AuI)", def: "Using AI to enhance human abilities, not replace them. Humans and machines work together.", ar: "الذكاء المعزَّز", arNote: "Augment = يعزّز / يزيد. الآلة تساعد الإنسان ولا تحلّ محله." },
        { term: "Autonomous", def: "Working on its own, without a human. AI decision-making is autonomous.", ar: "مستقل / ذاتي التشغيل" },
        { term: "Automate", def: "To make a task happen by a machine, without people. The goal of AI in the table is to automate tasks.", ar: "أتمتة (جعل العمل آلياً)" },
        { term: "Enhance", def: "To make something better or stronger. Augmented intelligence enhances human capabilities.", ar: "يعزّز / يحسّن" },
        { term: "Human-Machine Collaboration", def: "Humans and machines working together. This is the focus of augmented intelligence.", ar: "التعاون بين الإنسان والآلة" },
        { term: "Virtual Co-pilot", def: "A way to describe augmented intelligence: it helps with information and tasks but does not make decisions on its own.", ar: "مساعد طيّار افتراضي", arNote: "مثل مساعد الطيار: يساعدك بالمعلومات، لكن القرار لك." },
        { term: "Human Involvement", def: "How much people take part. It is minimal in AI and high in augmented intelligence.", ar: "المشاركة البشرية" },
        { term: "Collaborative Decision-Making", def: "Decisions made by humans and machines together. This is how augmented intelligence makes decisions.", ar: "اتخاذ القرار التعاوني" },
        { term: "Decision Support System", def: "A system that gives information to help people make decisions. An example of augmented intelligence.", ar: "نظام دعم القرار" },
        { term: "Virtual Assistant", def: "Software that helps a person with tasks and information. The comparison table lists it as an example of augmented intelligence.", ar: "مساعد افتراضي" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 5,
      title: "AI in Everyday Life",
      short: "How AI is part of our phones, apps, homes, industries, and work.",
      slides: "Slides 36–41",
      summary: `
<h3>AI is all around us</h3>
<p>AI is now part of <strong>everyday life</strong>, from personal devices to large systems. We use AI through <strong>voice assistants, social media feeds, navigation apps, and smart home devices</strong>, often <strong>without knowing it</strong>.</p>
<p>AI also plays an important role in industries like <strong>healthcare, finance, and transportation</strong>. It improves <strong>efficiency</strong> and gives <strong>personalized experiences</strong>.</p>
<p>AI makes our lives <strong>more comfortable, safer, and more efficient</strong>. As AI keeps improving, we can expect even more useful applications in the future.</p>

<h3>Personal devices and applications</h3>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Where</th><th scope="col">What AI does</th></tr></thead>
  <tbody>
    <tr><th scope="row">Smartphones</th><td><strong>Facial recognition</strong> to unlock the phone, <strong>voice assistants</strong> (Siri, Google Assistant), and personalized app recommendations.</td></tr>
    <tr><th scope="row">Social media</th><td>Personalizes <strong>news feeds</strong>, suggests friends, and finds and removes <strong>fake news and harmful content</strong>.</td></tr>
    <tr><th scope="row">Navigation apps</th><td>Analyzes <strong>real-time traffic data</strong> to suggest the best routes and avoid congestion (traffic jams).</td></tr>
    <tr><th scope="row">Smart home devices</th><td>Thermostats, lights, and security cameras <strong>learn user preferences</strong> and automate tasks for convenience and <strong>energy efficiency</strong>.</td></tr>
    <tr><th scope="row">E-commerce</th><td>Recommends products based on <strong>browsing history and past purchases</strong>.</td></tr>
    <tr><th scope="row">Entertainment</th><td><strong>Streaming services</strong> recommend movies and music based on user preferences.</td></tr>
    <tr><th scope="row">Banking</th><td><strong>Fraud detection</strong>, customer service <strong>chatbots</strong>, and personalized financial advice.</td></tr>
  </tbody>
</table></div>

<h3>AI in industries</h3>
<ul>
  <li><strong>Healthcare:</strong> medical diagnosis, drug discovery, and personalized treatment plans.</li>
  <li><strong>Transportation:</strong> developing self-driving cars and optimizing traffic flow.</li>
  <li><strong>Education:</strong> learning platforms that adapt to each student's needs and give personalized feedback.</li>
  <li><strong>Finance:</strong> risk assessment, fraud detection, and <strong>algorithmic trading</strong>.</li>
  <li><strong>Manufacturing:</strong> optimizes production, improves quality control, and enables <strong>predictive maintenance</strong>.</li>
  <li><strong>Customer service:</strong> chatbots give quick answers and personalized support.</li>
</ul>

<h3>Beyond specific applications</h3>
<ul>
  <li><strong>AI is learning habits and predicting needs:</strong> devices guess what users need and automate tasks to save time and energy.</li>
  <li><strong>AI is influencing how we work:</strong> it organizes and prioritizes tasks, summarizes information, and automates repetitive tasks, so humans have time for more strategic work.</li>
  <li><strong>AI is impacting how we live:</strong> it makes homes smarter, transportation more efficient, and healthcare more accessible.</li>
</ul>

<h3>Responsible AI</h3>
<p class="key-point">AI has many benefits, but we must be aware of its possible impact on <strong>privacy, security, and the workforce</strong> (jobs). <strong>Responsible development and deployment</strong> of AI are crucial so that AI has a positive effect on society.</p>
`,
      glossary: [
        { term: "Voice Assistant", def: "AI on phones and speakers that does tasks when you talk to it, like Siri or Google Assistant.", ar: "المساعد الصوتي" },
        { term: "Facial Recognition", def: "AI that recognizes a person's face. Smartphones use it to unlock the device.", ar: "التعرّف على الوجه" },
        { term: "Personalized Recommendations", def: "Suggestions made for one user, based on their preferences, browsing history, or past purchases.", ar: "التوصيات المخصّصة" },
        { term: "News Feed", def: "The list of posts you see on social media. AI personalizes it.", ar: "موجز الأخبار (صفحة المنشورات)" },
        { term: "Navigation App", def: "A map app. AI analyzes real-time traffic data to suggest the best routes and avoid congestion.", ar: "تطبيق الملاحة (الخرائط)" },
        { term: "Smart Home Devices", def: "AI-powered thermostats, lights, and security cameras that learn user preferences and automate tasks.", ar: "أجهزة المنزل الذكي" },
        { term: "E-commerce", def: "Online shopping. AI recommends products based on browsing history and past purchases.", ar: "التجارة الإلكترونية" },
        { term: "Fraud Detection", def: "Using AI to find dishonest or illegal activity, for example in banking and finance.", ar: "كشف الاحتيال" },
        { term: "Chatbot", def: "A program that talks with people by text or voice. In customer service, chatbots give quick answers.", ar: "روبوت المحادثة (شات بوت)" },
        { term: "Algorithmic Trading", def: "Using AI and computer rules to buy and sell in finance.", ar: "التداول الخوارزمي", arNote: "بيع وشراء الأسهم تلقائياً بواسطة برامج حاسوبية." },
        { term: "Predictive Maintenance", def: "In manufacturing, AI predicts when machines need repair before they break.", ar: "الصيانة التنبؤية", arNote: "إصلاح الآلة قبل أن تتعطّل بناءً على توقّعات الذكاء الاصطناعي." },
        { term: "Responsible AI", def: "Developing and deploying AI carefully so it has a positive effect on society, while thinking about privacy, security, and the workforce.", ar: "الذكاء الاصطناعي المسؤول" },
        { term: "Workforce", def: "All the people who work. AI may have an impact on the workforce (jobs).", ar: "القوى العاملة" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 6,
      title: "Myths and Misconceptions about AI",
      short: "Common wrong ideas about AI, and what is really true.",
      slides: "Slides 42–45",
      summary: `
<h3>Where do AI myths come from?</h3>
<ul>
  <li>Many AI <strong>myths</strong> (false beliefs) and <strong>misconceptions</strong> (wrong ideas) come from <strong>movies and pop culture</strong>, not from reality.</li>
  <li>A key misconception is that AI is an <strong>all-powerful, self-sufficient</strong> thing that makes complex decisions <strong>without human input</strong>.</li>
</ul>
<p class="key-point"><strong>In reality:</strong> AI systems <strong>depend on human input, data, and programming</strong> to work. They can <strong>make mistakes</strong> or give <strong>inaccurate results</strong>.</p>

<h3>Common myths and the truth</h3>
<div class="table-wrap"><table class="myth-table">
  <thead><tr><th scope="col">❌ Myth</th><th scope="col">✅ Reality</th></tr></thead>
  <tbody>
    <tr><th scope="row">AI will replace all human jobs.</th><td>AI can automate some tasks, but it will more likely <strong>augment</strong> (support) human abilities. This leads to <strong>new job roles</strong> and more productivity.</td></tr>
    <tr><th scope="row">AI is the same as ChatGPT.</th><td>AI is a <strong>broad field</strong> with many technologies and applications, not just <strong>large language models</strong>.</td></tr>
    <tr><th scope="row">AI is inherently biased.</th><td>Algorithms are <strong>only as fair as the data</strong> they are trained on, and that data often shows existing <strong>human biases</strong>.</td></tr>
    <tr><th scope="row">AI is a magic wand.</th><td>AI is a <strong>tool</strong>. It must be carefully implemented and used with <strong>human oversight</strong>.</td></tr>
    <tr><th scope="row">AI is new.</th><td>AI ideas have existed <strong>for decades</strong>. Recent progress has made it develop and spread faster.</td></tr>
    <tr><th scope="row">AI can think like humans.</th><td>AI can do tasks that need intelligence, but it does <strong>not have consciousness or sentience</strong> (feelings).</td></tr>
    <tr><th scope="row">AI is always transparent and understandable.</th><td>Some AI models, especially <strong>deep neural networks</strong>, are complex and hard to understand. But <strong>many AI models are fairly transparent</strong>.</td></tr>
    <tr><th scope="row">AI needs perfect data.</th><td>AI can work with <strong>imperfect data</strong>, but it needs <strong>enough relevant data</strong> to learn and predict.</td></tr>
    <tr><th scope="row">AI is only for large companies.</th><td>AI solutions are becoming more <strong>accessible and affordable</strong> for businesses of <strong>all sizes</strong>.</td></tr>
  </tbody>
</table></div>
<p class="tip"><strong>About bias:</strong> AI is not fair or unfair "by itself". It depends on its <strong>data</strong>. If the data has human bias, the AI can be biased too.</p>
`,
      glossary: [
        { term: "Myth", def: "A belief that many people have, but that is not true.", ar: "خرافة / اعتقاد خاطئ" },
        { term: "Misconception", def: "A wrong idea or a wrong understanding about something.", ar: "مفهوم خاطئ" },
        { term: "Pop Culture", def: "Popular culture, such as movies, TV, and music. Many AI myths come from it.", ar: "الثقافة الشعبية" },
        { term: "Self-Sufficient", def: "Able to work completely alone, with no help. A myth says AI is all-powerful and self-sufficient.", ar: "مكتفٍ ذاتياً (لا يحتاج أحداً)" },
        { term: "Human Oversight", def: "People watching and checking what AI does. AI is a tool that needs human oversight.", ar: "الإشراف البشري" },
        { term: "Large Language Model (LLM)", def: "A type of AI model that works with language, like ChatGPT. AI is much broader than large language models.", ar: "نموذج لغوي كبير" },
        { term: "Bias", def: "Unfairness. AI algorithms are only as fair as their training data, and that data often reflects human biases.", ar: "التحيّز" },
        { term: "Consciousness", def: "Being aware of yourself and your thoughts. AI does not have consciousness.", ar: "الوعي" },
        { term: "Sentience", def: "The ability to feel and experience things. AI does not have sentience.", ar: "الإحساس (القدرة على الشعور)" },
        { term: "Transparent", def: "Easy to see inside and understand. Many AI models are relatively transparent, but deep neural networks can be hard to interpret.", ar: "شفّاف (واضح ومفهوم)" },
        { term: "Deep Neural Network", def: "A complex AI model that can be difficult to interpret (understand).", ar: "شبكة عصبية عميقة" },
        { term: "Imperfect Data", def: "Data that has missing parts or errors. AI can work with it, but needs enough relevant data.", ar: "بيانات غير كاملة" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 7,
      title: "Generative AI and Its Use Cases",
      short: "AI that creates new content, foundation models, and how real companies use it.",
      slides: "Slides 46–53",
      summary: `
<h3>What is generative AI?</h3>
<p><strong>Generative AI</strong> (gen AI) is the use of AI to <strong>create new content</strong>, like <strong>text, images, music, audio, and videos</strong>.</p>
<ul>
  <li>Generative AI is powered by <strong>foundation models</strong> (large AI models).</li>
  <li>Foundation models can <strong>multi-task</strong> and do tasks "out of the box" (ready to use), such as <strong>summarization, Q&amp;A, and classification</strong>.</li>
  <li>With <strong>very little training</strong>, they can be adapted for a specific use case using <strong>very little example data</strong>.</li>
</ul>
<aside class="note" role="note"><strong>Foundation models</strong> are a type of AI model, often large, <strong>trained on massive datasets</strong> to do a wide range of tasks. They are <strong>general-purpose</strong>. They can be adapted for many applications through <strong>fine-tuning</strong> or other techniques. In short, they are <strong>pre-trained models</strong> that are a <strong>base</strong> for building more specialized AI systems.</aside>

<h3>What can generative AI do?</h3>
<p>Generative AI processes huge amounts of content and creates insights and answers as text, images, and other easy formats. It can:</p>
<ul>
  <li><strong>Improve customer interactions</strong> with better chat and search experiences.</li>
  <li><strong>Explore large amounts of unstructured data</strong> through conversational interfaces and summaries.</li>
  <li><strong>Help with repetitive tasks</strong>, like replying to <strong>requests for proposals (RFPs)</strong>, <strong>localizing</strong> marketing content into different languages, and checking customer contracts for <strong>compliance</strong>.</li>
</ul>

<h3>Use case 1: Modernize customer service</h3>
<p>Goal: improve <strong>employee productivity, customer analytics, and deflection rates</strong>.</p>
<ul>
  <li>Gen AI helps customer service agents <strong>quickly build answers</strong> from internal knowledge bases and external references, and <strong>summarize conversations</strong>.</li>
  <li>Analysts can view call center and customer analytics with <strong>predictive models</strong> to personalize the customer's experience.</li>
  <li>To improve <strong>deflection rates</strong>, organizations use gen AI to <strong>auto-generate FAQ answers</strong> and improve their websites with <strong>multimodal search</strong> and content summaries.</li>
</ul>

<h3>Use case 2: Improve developer efficiency</h3>
<ul>
  <li>Tools such as <strong>Gemini Code Assist</strong> and <strong>Copilot</strong> give AI-powered <strong>code assistance</strong>.</li>
  <li>They help developers build apps <strong>faster and with higher quality</strong> in code editors like <strong>VS Code and JetBrains</strong>.</li>
  <li>They support your private codebase wherever it is, even across many repositories.</li>
</ul>

<h3>Use case 3: Gen AI for marketing</h3>
<p>Gen AI helps marketers engage with customers. Top use cases:</p>
<ul>
  <li><strong>Chatbots and AI agents</strong> that react in real time with accurate, personalized answers using your own data.</li>
  <li><strong>Synthesizing data</strong> to understand customer profiles and creating content for target customers.</li>
  <li><strong>Generating new product concepts and designs</strong> from text descriptions and parameters.</li>
  <li><strong>Summarizing large documents</strong> with a ready-made gen AI solution.</li>
</ul>

<h3>Real-world companies using gen AI</h3>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Company</th><th scope="col">What they do with gen AI</th></tr></thead>
  <tbody>
    <tr><th scope="row">BMW Group</th><td>With <strong>Monkeyway</strong>, built <strong>SORDI.ai</strong> to optimize industrial planning and supply chains. It scans assets and uses <strong>Vertex AI</strong> to create <strong>3D models</strong> that act as <strong>digital twins</strong>. These run thousands of simulations to improve distribution efficiency.</td></tr>
    <tr><th scope="row">KPMG</th><td>Building Google AI into its new <strong>KPMG Law</strong> firm, driving AI change in the <strong>banking industry</strong>, and using <strong>Agentspace</strong> to improve its own workplace.</td></tr>
    <tr><th scope="row">Agoda</th><td>A <strong>digital travel platform</strong> (over 4.5M hotels and holiday properties, plus flights and activities). It is testing <strong>Imagen and Veo</strong> on Vertex AI to create <strong>images of travel destinations</strong>, which are then used to make <strong>videos</strong>.</td></tr>
    <tr><th scope="row">DaVita</th><td>Developing dozens of AI models to transform <strong>kidney care</strong>: analyzing medical records, finding important patient insights, and reducing errors. Doctors can focus on personalized care.</td></tr>
  </tbody>
</table></div>
`,
      glossary: [
        { term: "Generative AI", def: "The use of AI to create new content, like text, images, music, audio, and videos.", ar: "الذكاء الاصطناعي التوليدي", arNote: "Generate = يُنشئ / يولّد محتوى جديداً." },
        { term: "Foundation Model", def: "A large AI model trained on massive datasets to do many tasks. It is general-purpose and is the base for more specialized AI systems.", ar: "النموذج الأساسي", arNote: "نموذج كبير مُدرّب مسبقاً يُبنى عليه غيره من الأنظمة." },
        { term: "Pre-trained Model", def: "A model that is already trained before you use it. Foundation models are pre-trained models.", ar: "نموذج مُدرَّب مسبقاً" },
        { term: "Fine-tuning", def: "A technique to adapt a foundation model for a specific use.", ar: "الضبط الدقيق", arNote: "تدريب إضافي بسيط لتخصيص النموذج لمهمة معيّنة." },
        { term: "Unstructured Data", def: "Data that is not in tables, such as text documents, images, and videos. Gen AI can explore it through conversation and summaries.", ar: "البيانات غير المهيكلة" },
        { term: "Conversational Interface", def: "A way to use a computer by chatting with it in normal language.", ar: "واجهة محادثة" },
        { term: "Request for Proposal (RFP)", def: "A document that asks companies to send offers for a job. Gen AI can help reply to RFPs.", ar: "طلب تقديم عروض" },
        { term: "Localizing", def: "Changing content (like marketing content) for different languages and places.", ar: "التوطين (تكييف المحتوى للغة ومكان معيّن)" },
        { term: "Compliance", def: "Following rules and laws. Gen AI can check customer contracts for compliance.", ar: "الامتثال (الالتزام بالقواعد)" },
        { term: "Deflection Rate", def: "In customer service: how many customer questions are solved without an agent, for example by FAQs and website search. Gen AI can improve it.", ar: "معدل حل الاستفسارات ذاتياً", arNote: "نسبة الأسئلة التي يجد العميل جوابها بنفسه دون موظف خدمة العملاء." },
        { term: "Multimodal Search", def: "Search that works with different types of content, such as text and images.", ar: "البحث متعدّد الوسائط" },
        { term: "Code Assistance", def: "AI help for developers to write code. Examples: Gemini Code Assist and Copilot.", ar: "المساعدة في كتابة الشيفرة البرمجية" },
        { term: "AI Agent", def: "An AI program that reacts in real time. In marketing, chatbots and AI agents give more accurate and personalized responses using your own datasets.", ar: "وكيل ذكاء اصطناعي" },
        { term: "Digital Twin", def: "A 3D computer model of real assets. BMW uses digital twins to run thousands of simulations.", ar: "التوأم الرقمي", arNote: "نسخة رقمية من شيء حقيقي تُستخدم للتجربة والمحاكاة." },
        { term: "SORDI.ai", def: "An AI solution by BMW Group and Monkeyway to optimize industrial planning and supply chains with gen AI.", ar: "سوردي (حل BMW للذكاء الاصطناعي)" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 8,
      title: "Applications of AI in Different Industries",
      short: "How AI helps business intelligence, healthcare, education, finance, manufacturing, and more.",
      slides: "Slides 54–61",
      summary: `
<h3>What are AI applications?</h3>
<ul>
  <li><strong>AI applications</strong> are <strong>software programs</strong> that use AI techniques to do <strong>specific tasks</strong>.</li>
  <li>The tasks can be <strong>simple and repetitive</strong> or <strong>complex and cognitive</strong> (needing human-like intelligence).</li>
  <li>They are common in many industries, including <strong>healthcare, finance, retail, and manufacturing</strong>.</li>
  <li>As AI develops, we can expect even more new AI applications.</li>
</ul>

<h3>AI in Business Intelligence (BI)</h3>
<p>AI-powered BI tools help businesses <strong>collect, analyze, and visualize data</strong> better. This leads to <strong>better decisions, more productivity, and lower costs</strong>.</p>
<ul>
  <li><strong>Data collection:</strong> from many sources, both <strong>structured data</strong> (for example, databases) and <strong>unstructured data</strong> (for example, text documents, images, and videos).</li>
  <li><strong>Data analysis:</strong> finding <strong>patterns, trends, and relationships</strong>.</li>
  <li><strong>Data visualization:</strong> creating visuals that make data easier to understand.</li>
  <li><strong>Decision-making:</strong> AI insights and recommendations support <strong>data-driven decisions</strong>.</li>
</ul>

<h3>AI in Healthcare</h3>
<ul>
  <li><strong>Disease diagnosis:</strong> AI analyzes patient data to find patterns that may show a disease, so doctors can diagnose <strong>earlier and more accurately</strong>.</li>
  <li><strong>Treatment development:</strong> AI studies large patient datasets to find new patterns that help develop <strong>new drugs and therapies</strong>.</li>
  <li><strong>Personalized care:</strong> AI helps doctors make treatment plans for each <strong>patient's specific needs</strong>.</li>
</ul>

<h3>AI in Education</h3>
<ul>
  <li><strong>Personalized learning:</strong> AI <strong>tracks each student's progress</strong>, finds where they need more support, and gives targeted teaching.</li>
  <li><strong>Improved student engagement:</strong> interactive learning, with <strong>real-time feedback</strong> and support.</li>
  <li><strong>Automated administrative tasks:</strong> AI helps with <strong>grading papers and scheduling classes</strong>, so teachers have more time to teach.</li>
</ul>

<h3>AI in Finance</h3>
<p>AI helps financial institutions in <strong>five general areas</strong>:</p>
<ol>
  <li>personalize services and products</li>
  <li>create opportunities</li>
  <li>manage risk and fraud</li>
  <li>enable transparency and compliance</li>
  <li>automate operations and reduce costs</li>
</ol>
<p>Examples:</p>
<ul>
  <li><strong>Risk and fraud detection:</strong> find suspicious, possible <strong>money laundering</strong> activity faster and more precisely.</li>
  <li><strong>Personalized recommendations:</strong> financial products and services (like investment advice or banking offers) based on customer journeys, peer interactions, risk preferences, and financial goals.</li>
  <li><strong>Document processing:</strong> take structured and unstructured data from documents, then analyze, search, and store it, for example for <strong>loan servicing</strong> and <strong>investment opportunity discovery</strong>.</li>
</ul>

<h3>AI in Manufacturing</h3>
<ul>
  <li><strong>Improved efficiency:</strong> automating tasks such as <strong>assembly and inspection</strong>.</li>
  <li><strong>Increased productivity:</strong> optimizing production processes.</li>
  <li><strong>Improved quality:</strong> <strong>detecting defects</strong> and improving quality control.</li>
</ul>

<h3>Other industries</h3>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Industry</th><th scope="col">How AI is used</th></tr></thead>
  <tbody>
    <tr><th scope="row">Retail</th><td>Personalize the shopping experience, recommend products, and <strong>manage inventory</strong>.</td></tr>
    <tr><th scope="row">Transportation</th><td>Develop <strong>self-driving cars</strong> and improve traffic management.</td></tr>
    <tr><th scope="row">Energy</th><td>Improve <strong>energy efficiency</strong> and <strong>predict energy demand</strong>.</td></tr>
    <tr><th scope="row">Government</th><td>Improve <strong>public safety</strong>, <strong>detect crime</strong>, and provide <strong>citizen services</strong>.</td></tr>
  </tbody>
</table></div>
`,
      glossary: [
        { term: "AI Applications", def: "Software programs that use AI techniques to do specific tasks, from simple repetitive tasks to complex cognitive tasks.", ar: "تطبيقات الذكاء الاصطناعي" },
        { term: "Business Intelligence (BI)", def: "Collecting, analyzing, and visualizing business data to make better decisions. AI makes BI tools more efficient.", ar: "ذكاء الأعمال", arNote: "استخدام بيانات الشركة لفهمها واتخاذ قرارات أفضل." },
        { term: "Structured Data", def: "Organized data, for example data in databases.", ar: "البيانات المهيكلة (المنظّمة)" },
        { term: "Data Analysis", def: "Studying data to find patterns, trends, and relationships.", ar: "تحليل البيانات" },
        { term: "Data Visualization", def: "Showing data as pictures, like charts, so it is easier to understand.", ar: "تصوير البيانات (عرضها بصرياً)" },
        { term: "Data-Driven Decision-Making", def: "Making decisions based on data and AI insights, not guesses.", ar: "اتخاذ القرار المبني على البيانات" },
        { term: "Disease Diagnosis", def: "Finding out what illness a patient has. AI finds patterns in patient data to help doctors diagnose earlier and more accurately.", ar: "تشخيص الأمراض" },
        { term: "Treatment Development", def: "Creating new drugs and therapies. AI finds new patterns in large patient datasets.", ar: "تطوير العلاجات" },
        { term: "Personalized Care", def: "Treatment plans made for one patient's specific needs.", ar: "الرعاية المخصّصة" },
        { term: "Personalized Learning", def: "AI tracks each student's progress, finds where they need help, and gives targeted teaching.", ar: "التعلّم المخصّص" },
        { term: "Student Engagement", def: "How active and interested students are in learning. AI can improve it with interactive learning and real-time feedback.", ar: "تفاعل الطلاب" },
        { term: "Money Laundering", def: "Hiding where illegal money came from. AI detects suspicious activity of this kind in finance.", ar: "غسيل الأموال" },
        { term: "Document Processing", def: "Taking data from documents, then analyzing, searching, and storing it, for example for loan servicing.", ar: "معالجة المستندات" },
        { term: "Quality Control", def: "Checking products for defects. In manufacturing, AI detects defects and improves quality control.", ar: "مراقبة الجودة" },
        { term: "Inventory Management", def: "Keeping track of the products a store has. In retail, AI helps manage inventory.", ar: "إدارة المخزون" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 9,
      title: "Generative AI Tools and Applications",
      short: "Gen AI tools grouped by what they do: text, images, video, code, music, and more.",
      slides: "Slides 62–66",
      summary: `
<h3>Gen AI tools by category</h3>
<p>Generative AI tools are changing fast and are used in many industries. Here are examples grouped by <strong>area of application</strong>.</p>

<h4 class="cat-title">Content creation</h4>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Category</th><th scope="col">What it does</th><th scope="col">Example tools</th></tr></thead>
  <tbody>
    <tr><th scope="row">Text generation</th><td>Writes marketing copy, social media posts, articles, and even code.</td><td>ChatGPT, Copy.ai, Writesonic</td></tr>
    <tr><th scope="row">Image generation</th><td>Creates images from text descriptions, edits existing images, and does <strong>style transfer</strong>.</td><td>DALL-E 3, Midjourney, Stable Diffusion</td></tr>
    <tr><th scope="row">Video generation</th><td>Creates videos from text, animations, and special effects.</td><td>RunwayML, Synthesia; emerging: Veo, LTXV, Sora</td></tr>
  </tbody>
</table></div>

<h4 class="cat-title">Software development</h4>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Category</th><th scope="col">What it does</th><th scope="col">Example tools</th></tr></thead>
  <tbody>
    <tr><th scope="row">Code generation</th><td>Helps with <strong>code completion</strong>, <strong>bug fixing</strong>, and can generate whole code blocks.</td><td>Copilot, Gemini Code Assist, AlphaCode</td></tr>
  </tbody>
</table></div>

<h4 class="cat-title">Customer service</h4>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Category</th><th scope="col">What it does</th><th scope="col">Example tools</th></tr></thead>
  <tbody>
    <tr><th scope="row">Chatbots</th><td>More natural and helpful customer conversations.</td><td>IBM WatsonX Assistant</td></tr>
    <tr><th scope="row">Automated responses</th><td>Automatic replies to customer questions, to make support faster.</td><td>Zoho Desk</td></tr>
  </tbody>
</table></div>

<h4 class="cat-title">Design and marketing</h4>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Category</th><th scope="col">What it does</th><th scope="col">Example tools</th></tr></thead>
  <tbody>
    <tr><th scope="row">Visual content</th><td>Creates marketing materials, social media content, and other visual assets.</td><td>Adobe Firefly, Midjourney, Canva AI, DALL-E</td></tr>
    <tr><th scope="row">Personalized experiences</th><td>Tailors content and recommendations for each user.</td><td>Jasper AI, Copy.ai, Grammarly</td></tr>
  </tbody>
</table></div>

<h4 class="cat-title">Other areas</h4>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Category</th><th scope="col">What it does</th><th scope="col">Example tools</th></tr></thead>
  <tbody>
    <tr><th scope="row">Document automation</th><td>Automatically creates documentation and step-by-step guides.</td><td>Scribe</td></tr>
    <tr><th scope="row">Data analysis</th><td>Summarizes data, finds trends, and generates reports.</td><td>Insight7, Google Cloud Document AI (structures data from documents)</td></tr>
    <tr><th scope="row">Music generation</th><td>Creates original music or copies existing styles.</td><td>Beatoven.ai, SOUNDRAW, AIVA, Boomy, Suno</td></tr>
    <tr><th scope="row">Education and training</th><td>Interactive learning materials, personalized learning, and <strong>automated assessments</strong>.</td><td>TutorAI, Duolingo (uses GPT-4 for grammar correction), Nolej, HeyGen (digital avatars for teaching)</td></tr>
  </tbody>
</table></div>
<p class="tip"><strong>Study tip:</strong> Some tools appear in more than one group. For example, <strong>Midjourney</strong> and <strong>DALL-E</strong> are in image generation and visual content; <strong>Copy.ai</strong> is in text generation and personalized experiences.</p>
`,
      glossary: [
        { term: "Text Generation", def: "Gen AI that writes text, like marketing copy, social media posts, articles, and even code. Tools: ChatGPT, Copy.ai, Writesonic.", ar: "توليد النصوص" },
        { term: "Image Generation", def: "Gen AI that creates images from text descriptions and edits existing images. Tools: DALL-E 3, Midjourney, Stable Diffusion.", ar: "توليد الصور" },
        { term: "Style Transfer", def: "Changing an image so it looks like a different style. Image generation tools can do it.", ar: "نقل الأسلوب (تغيير نمط الصورة)" },
        { term: "Video Generation", def: "Gen AI that creates videos from text, animations, and special effects. Tools: RunwayML, Synthesia, Veo, LTXV, Sora.", ar: "توليد الفيديو" },
        { term: "Code Generation", def: "Gen AI that helps with code completion and bug fixing, and can write whole code blocks. Tools: Copilot, Gemini Code Assist, AlphaCode.", ar: "توليد الشيفرة البرمجية" },
        { term: "Code Completion", def: "AI suggests the rest of the code while a developer types.", ar: "الإكمال التلقائي للشيفرة" },
        { term: "Bug Fixing", def: "Finding and correcting mistakes (bugs) in code.", ar: "إصلاح الأخطاء البرمجية" },
        { term: "Automated Responses", def: "Automatic replies to customer questions that make support faster. Example: Zoho Desk.", ar: "الردود الآلية" },
        { term: "Visual Content", def: "Images and designs for marketing and social media. Tools: Adobe Firefly, Midjourney, Canva AI, DALL-E.", ar: "المحتوى المرئي" },
        { term: "Personalized Experiences", def: "Content and recommendations tailored to each user. Tools: Jasper AI, Copy.ai, Grammarly.", ar: "التجارب المخصّصة" },
        { term: "Document Automation", def: "Automatically creating documentation and step-by-step guides. Tool: Scribe.", ar: "أتمتة المستندات" },
        { term: "Music Generation", def: "AI that creates original music or copies existing styles. Tools: Beatoven.ai, SOUNDRAW, AIVA, Boomy, Suno.", ar: "توليد الموسيقى" },
        { term: "Digital Avatar", def: "A computer-made character that looks and talks like a person. HeyGen creates digital avatars for teaching.", ar: "الصورة الرمزية الرقمية (أفاتار)" },
        { term: "Automated Assessment", def: "Tests and grading done automatically by AI, used in education and training.", ar: "التقييم الآلي" }
      ]
    }
  ]
};
