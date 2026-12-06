/*
 * CSIT-101 Chapter 2 – Core Concepts and Terminology – lesson content.
 * Source: the course slides (CSIT-101 Chapter 2, slides 5–42). Do not add facts that are not in the slides.
 *
 * Same format as data/lessons.js. Every lesson here has chapter: 2.
 * Lesson ids must be unique across ALL chapters (Chapter 1 uses 1–9, Chapter 2 uses 10–14).
 * On the site these lessons are shown as "Lesson 2.1" … "Lesson 2.5".
 */
window.COURSE.chapters.push({
  id: 2,
  title: "Core Concepts and Terminology",
  short: "Cognitive computing, key AI terms, machine learning, deep learning, LLMs, and foundation models."
});

window.COURSE.lessons.push(
  /* ------------------------------------------------------------------ */
  {
    id: 10,
    chapter: 2,
    title: "Cognitive Computing",
    short: "What cognitive computing is, how it works, examples, benefits, and its 4 attributes.",
    slides: "Slides 5–15",
    summary: `
<h3>What is cognitive computing?</h3>
<p><strong>Cognitive computing</strong> is a <strong>type of artificial intelligence (AI)</strong> that <strong>simulates</strong> (copies) <strong>human thought processes</strong>.</p>
<ul>
  <li>Machines can <strong>learn, reason, and understand language</strong> in a way similar to humans.</li>
  <li>These systems can <strong>process large amounts of data</strong> and find <strong>patterns and relationships</strong> that are difficult or impossible for humans to see.</li>
  <li>It is used in many fields, such as <strong>healthcare, finance, and manufacturing</strong>.</li>
</ul>

<h3>How does cognitive computing work?</h3>
<ul>
  <li>Cognitive computing systems are usually based on <strong>artificial neural networks</strong>. These are <strong>mathematical models inspired by the human brain</strong>. They learn from data and get better over time.</li>
  <li>They also use other techniques, such as <strong>natural language processing (NLP)</strong> and <strong>machine learning</strong>, to understand and interact with the world around them.</li>
</ul>

<h3>Applications</h3>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Field</th><th scope="col">What cognitive computing can do</th><th scope="col">Example in the slides</th></tr></thead>
  <tbody>
    <tr><th scope="row">Healthcare</th><td>Help diagnose diseases, develop new treatments, and manage patient care.</td><td>–</td></tr>
    <tr><th scope="row">Finance</th><td>Detect fraud, manage risk, and help make investment decisions.</td><td>A bank analyzes financial data to find possible investment opportunities.</td></tr>
    <tr><th scope="row">Manufacturing</th><td>Optimize (improve) production processes, predict maintenance needs, and manage inventory.</td><td>Aviation companies monitor the health of jet engines and predict when they need service.</td></tr>
  </tbody>
</table></div>

<h3>Two examples</h3>
<ul>
  <li><strong>Chess:</strong> a player must analyze the board, evaluate options, and choose a good move. A cognitive computing system can be programmed to play chess using <strong>artificial neural networks and machine learning</strong>. It <strong>learns from its mistakes</strong> and improves over time.</li>
  <li><strong>Self-driving cars:</strong> they must drive safely and make decisions <strong>in real time</strong>. Cognitive computing helps them <strong>identify objects</strong> on the road, <strong>track other vehicles</strong>, and decide when to <strong>accelerate, brake, or turn</strong>.</li>
</ul>

<h3>Benefits of cognitive computing</h3>
<ul>
  <li><strong>Accurate data analysis:</strong> it finds patterns in large data that humans cannot easily see, so businesses make better decisions and improve their bottom line (profit).</li>
  <li><strong>More efficient business processes:</strong> it automates tasks that humans do now, so workers can focus on more strategic tasks.</li>
  <li><strong>Improved customer interactions:</strong> it talks with customers in a more personalized and engaging way. This improves satisfaction and loyalty and increases sales.</li>
</ul>

<h3>Cognitive computing vs. other AI</h3>
<p>Cognitive computing <strong>is a type of AI</strong>, but it is different from other types of AI:</p>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Aspect</th><th scope="col">Cognitive computing</th><th scope="col">Other AI</th></tr></thead>
  <tbody>
    <tr><th scope="row">Definition</th><td>A type of AI with distinct (special) features</td><td>General AI systems for predefined tasks</td></tr>
    <tr><th scope="row">Purpose</th><td>Simulates human thought processes</td><td>Performs specific tasks</td></tr>
    <tr><th scope="row">Learning ability</th><td>Learns and adapts over time</td><td>Cannot learn or adapt</td></tr>
    <tr><th scope="row">Adaptability</th><td>Flexible and dynamic with new inputs</td><td>Static, limited to programmed capabilities</td></tr>
  </tbody>
</table></div>

<h3>The 4 attributes of a cognitive computer</h3>
<p>To be called a <strong>cognitive computer</strong>, a system must have these 4 attributes:</p>
<ol>
  <li><strong>Adaptive:</strong> it reacts and adapts when information changes. It is flexible enough for different challenges, and it processes <strong>real-time, dynamic data</strong>.</li>
  <li><strong>Interactive:</strong> <strong>human-computer interaction</strong> is essential. Users can tune (adjust) their instructions as needs change. It must also interact with other technology, such as <strong>Internet of Things (IoT) devices</strong> and <strong>cloud computing platforms</strong>.</li>
  <li><strong>Iterative and stateful:</strong> <em>iterative</em> = it can identify unique problems, ask <strong>clarifying questions</strong>, and pull in more information from new sources. <em>Stateful</em> = it can <strong>hold information about similar past situations</strong> and revisit past states. This helps it solve multistep problems.</li>
  <li><strong>Contextual:</strong> it understands <strong>context</strong>, such as syntax, time, location, domain, user profiles, tasks, and needs. It understands the context of the data <em>and</em> the context of the problem.</li>
</ol>
<p class="tip"><strong>Memory trick:</strong> the 4 attributes are <strong>A-I-I-C</strong>: <strong>A</strong>daptive, <strong>I</strong>nteractive, <strong>I</strong>terative &amp; stateful, <strong>C</strong>ontextual.</p>
`,
    glossary: [
      { term: "Cognitive Computing", def: "A type of AI that simulates human thought processes. Machines learn, reason, and understand language in a way similar to humans.", ar: "الحوسبة الإدراكية", arNote: "نوع من الذكاء الاصطناعي يحاكي طريقة تفكير الإنسان." },
      { term: "Simulate", def: "To copy or imitate how something works. Cognitive computing simulates human thinking.", ar: "يحاكي" },
      { term: "Artificial Neural Networks", def: "Mathematical models inspired by the human brain. They learn from data and improve over time. Cognitive computing systems are usually based on them.", ar: "الشبكات العصبية الاصطناعية" },
      { term: "Natural Language Processing (NLP)", def: "A technique that helps computers understand and use human language. Cognitive computing uses it to interact with the world.", ar: "معالجة اللغة الطبيعية" },
      { term: "Accurate Data Analysis", def: "A benefit of cognitive computing: it finds patterns in large data that humans cannot easily see, so businesses make better decisions.", ar: "تحليل دقيق للبيانات" },
      { term: "More Efficient Business Processes", def: "A benefit of cognitive computing: it automates tasks done by humans, so workers can focus on more strategic tasks.", ar: "عمليات أعمال أكثر كفاءة" },
      { term: "Improved Customer Interactions", def: "A benefit of cognitive computing: more personalized and engaging contact with customers, which improves satisfaction, loyalty, and sales.", ar: "تحسين التفاعل مع العملاء" },
      { term: "Adaptive (attribute)", def: "A cognitive system reacts and adapts when information changes, and processes real-time, dynamic data.", ar: "متكيّف" },
      { term: "Interactive (attribute)", def: "A cognitive system responds to users so they can tune their instructions, and it works with other technology such as IoT devices and cloud platforms.", ar: "تفاعلي" },
      { term: "Iterative (attribute)", def: "A cognitive system can identify unique problems, ask clarifying questions, and pull in more information from new sources.", ar: "تكراري", arNote: "يعيد المحاولة ويسأل أسئلة توضيحية ويجمع معلومات إضافية." },
      { term: "Stateful (attribute)", def: "A cognitive system can hold information about similar past situations and revisit past states, to solve multistep problems.", ar: "يحتفظ بالحالة", arNote: "يتذكّر المواقف السابقة المشابهة ويعود إليها." },
      { term: "Contextual (attribute)", def: "A cognitive system understands context such as syntax, time, location, domain, user profiles, tasks, and needs.", ar: "سياقي", arNote: "يفهم سياق البيانات وسياق المشكلة." },
      { term: "Internet of Things (IoT)", def: "Connected devices. An interactive cognitive system must be able to work with IoT devices.", ar: "إنترنت الأشياء" },
      { term: "Real-Time Decisions", def: "Decisions made immediately, while things happen. Self-driving cars must make decisions in real time.", ar: "قرارات في الوقت الفعلي" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 11,
    chapter: 2,
    title: "Terminologies and Related Concepts of AI",
    short: "Automation, analytics, data science, big data (the 3 Vs), and expert systems.",
    slides: "Slides 16–23",
    summary: `
<h3>Automation</h3>
<p><strong>Automation</strong> is the use of technology to do tasks with <strong>minimal human intervention</strong> (very little human help). It uses machines, computers, or other systems to automate processes and <strong>reduce manual labor</strong>. It is used in manufacturing, business processes, transportation, and home management.</p>
<p><strong>Key aspects of automation:</strong></p>
<ul>
  <li><strong>Reduced human intervention:</strong> machines or systems do tasks automatically, with less human input.</li>
  <li><strong>Technology integration:</strong> automation uses technologies like <strong>robotics, software, and control systems</strong>.</li>
</ul>
<p><strong>Benefits of automation:</strong></p>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Benefit</th><th scope="col">Meaning</th></tr></thead>
  <tbody>
    <tr><th scope="row">Increased efficiency</th><td>Tasks are done faster and more consistently than by humans.</td></tr>
    <tr><th scope="row">Reduced costs</th><td>Lower labor costs and fewer errors, so money is saved.</td></tr>
    <tr><th scope="row">Improved safety</th><td>In dangerous (hazardous) places, fewer humans are exposed to risk.</td></tr>
    <tr><th scope="row">Enhanced quality</th><td>Processes become more precise and consistent.</td></tr>
  </tbody>
</table></div>
<p class="key-point"><strong>Intelligent Automation</strong> = AI + automation. When AI is integrated with automation, systems can <strong>learn, adapt, and optimize performance</strong> based on data analysis.</p>

<h3>Analytics and Data Science</h3>
<ul>
  <li><strong>Analytics</strong> is the <strong>systematic computational analysis of data or statistics</strong>. It is used to <strong>discover, interpret, and communicate meaningful patterns</strong> in data. It falls under the umbrella term <strong>data science</strong>.</li>
  <li><strong>Data Science</strong> is an <strong>interdisciplinary field</strong> (it mixes many fields). It uses scientific methods, processes, algorithms, and systems to get <strong>knowledge and insights</strong> from <strong>structured and unstructured data</strong>.</li>
  <li>Data science combines <strong>math and statistics, programming, advanced analytics, AI, and machine learning</strong> with subject expertise. It finds <strong>actionable insights</strong> that guide decision-making and strategic planning.</li>
  <li>Because data is growing very fast, data science is <strong>one of the fastest growing fields</strong> in every industry. Organizations depend more and more on <strong>data scientists</strong>.</li>
</ul>

<h3>Big Data</h3>
<p><strong>Big Data</strong> means <strong>extremely large and complex datasets</strong> that need <strong>advanced tools and techniques</strong> for analysis. It is hard to store, manage, and analyze with normal (conventional) methods.</p>
<p><strong>Key characteristics: the Three Vs</strong></p>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">V</th><th scope="col">Meaning</th><th scope="col">Example</th></tr></thead>
  <tbody>
    <tr><th scope="row">Volume</th><td>Massive amounts of data</td><td>Terabytes, petabytes, or even exabytes</td></tr>
    <tr><th scope="row">Velocity</th><td>Very high speed of generating, collecting, and processing data</td><td>–</td></tr>
    <tr><th scope="row">Variety</th><td>Many types of data</td><td>Structured (databases), unstructured (social media posts, videos), semi-structured (log files)</td></tr>
  </tbody>
</table></div>
<p class="tip"><strong>Memory trick:</strong> Volume = how <em>much</em>. Velocity = how <em>fast</em>. Variety = how many <em>kinds</em>.</p>

<h3>Expert Systems</h3>
<p><strong>Expert systems</strong> are <strong>narrow AIs</strong> that are trained very deeply in a <strong>specific area or subject</strong>. The goal is to create an <strong>artificial subject-matter expert</strong> that can stand in for a <strong>human specialist</strong>.</p>
<ul>
  <li>They give <strong>advice or guidance</strong> to help humans understand complex problems and make smarter decisions.</li>
  <li>In business, they are often used to <strong>predict market trends</strong> or <strong>understand past events</strong>.</li>
  <li>They use <strong>knowledge representation and reasoning</strong>, often with <strong>"if-then" rules</strong> instead of traditional procedural code.</li>
  <li>They aim to replicate human intelligence to produce <strong>expert-level results</strong>.</li>
</ul>
<p><strong>Components of an expert system:</strong></p>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Component</th><th scope="col">What it does</th></tr></thead>
  <tbody>
    <tr><th scope="row">Knowledge Base</th><td>Stores <strong>facts, rules</strong>, and other information about the system's domain.</td></tr>
    <tr><th scope="row">Inference Engine</th><td>Uses the knowledge base to <strong>draw conclusions and make decisions</strong> from the user's input.</td></tr>
    <tr><th scope="row">User Interface</th><td>Lets users <strong>interact</strong> with the system, enter information, and receive solutions or advice.</td></tr>
  </tbody>
</table></div>
<p class="note">In the slides' diagram, a <strong>human expert</strong> gives knowledge to a <strong>knowledge engineer</strong>, who puts it into the system. The user of the system <strong>may not be an expert</strong>.</p>
<p><strong>How expert systems work (3 steps):</strong></p>
<ol>
  <li><strong>Gathering information:</strong> the user gives details about the problem.</li>
  <li><strong>Applying rules:</strong> the inference engine uses the rules in the knowledge base to analyze the input and choose the best action.</li>
  <li><strong>Providing solutions/advice:</strong> the system gives a solution, recommendation, or explanation.</li>
</ol>
`,
    glossary: [
      { term: "Automation", def: "Using technology to do tasks with minimal human intervention, to reduce the need for manual labor.", ar: "الأتمتة" },
      { term: "Reduced Human Intervention", def: "A key aspect of automation: machines or systems carry out tasks automatically, with less human input.", ar: "تقليل التدخل البشري" },
      { term: "Technology Integration", def: "A key aspect of automation: it relies on technologies like robotics, software, and control systems.", ar: "تكامل التقنيات" },
      { term: "Intelligent Automation", def: "AI integrated with automation, so systems can learn, adapt, and optimize performance based on data analysis.", ar: "الأتمتة الذكية" },
      { term: "Analytics", def: "The systematic computational analysis of data or statistics, to discover, interpret, and communicate meaningful patterns.", ar: "التحليلات" },
      { term: "Data Science", def: "An interdisciplinary field that uses scientific methods, processes, algorithms, and systems to get knowledge and insights from structured and unstructured data.", ar: "علم البيانات" },
      { term: "Actionable Insights", def: "Useful findings from data that can guide decisions and strategic planning.", ar: "رؤى قابلة للتنفيذ" },
      { term: "Big Data", def: "Extremely large and complex datasets that need advanced tools and techniques for analysis.", ar: "البيانات الضخمة" },
      { term: "Volume", def: "One of the 3 Vs of big data: massive amounts of data, such as terabytes, petabytes, or exabytes.", ar: "الحجم" },
      { term: "Velocity", def: "One of the 3 Vs of big data: the very high speed at which data is generated, collected, and processed.", ar: "السرعة" },
      { term: "Variety", def: "One of the 3 Vs of big data: many data types — structured, unstructured, and semi-structured.", ar: "التنوّع" },
      { term: "Structured Data", def: "Organized data, for example data in databases.", ar: "بيانات منظّمة" },
      { term: "Unstructured Data", def: "Data without a fixed format, for example social media posts and videos.", ar: "بيانات غير منظّمة" },
      { term: "Semi-structured Data", def: "Data that is partly organized, for example log files.", ar: "بيانات شبه منظّمة" },
      { term: "Expert System", def: "A narrow AI trained deeply in a specific area. It acts like an artificial subject-matter expert that can stand in for a human specialist.", ar: "النظام الخبير" },
      { term: "If-Then Rules", def: "Rules that expert systems often use (if this is true, then do that), instead of traditional procedural code.", ar: "قواعد إذا-فإن (الشرطية)" },
      { term: "Knowledge Base", def: "The part of an expert system that stores facts, rules, and other information about its domain.", ar: "قاعدة المعرفة" },
      { term: "Inference Engine", def: "The part of an expert system that uses the knowledge base to draw conclusions and make decisions from the user's input.", ar: "محرّك الاستدلال", arNote: "Inference = استنتاج: يطبّق القواعد ليصل إلى قرار." },
      { term: "User Interface", def: "The part of an expert system that lets users interact with it, enter information, and receive solutions or advice.", ar: "واجهة المستخدم" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 12,
    chapter: 2,
    title: "Machine Learning: Techniques and Training",
    short: "Supervised, unsupervised, and reinforcement learning, generative AI, and the 7 training steps.",
    slides: "Slides 24–33",
    summary: `
<h3>What are machine learning (ML) techniques?</h3>
<ul>
  <li><strong>ML techniques</strong> are algorithms that let machines <strong>learn from data and improve their performance without explicit programming</strong> (without writing every rule by hand).</li>
  <li>They are broadly grouped into <strong>supervised, unsupervised, and reinforcement learning</strong>.</li>
  <li><strong>Model training</strong> is the process of <strong>feeding data</strong> to these algorithms, so they <strong>adjust their internal parameters</strong> and learn patterns to make accurate predictions or do specific tasks.</li>
</ul>

<h3>Types of ML systems</h3>
<p>ML systems fall into <strong>one or more</strong> of these categories, based on how they learn to make predictions or generate content:</p>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Type</th><th scope="col">Data / how it learns</th><th scope="col">Goal</th></tr></thead>
  <tbody>
    <tr><th scope="row">Supervised learning</th><td><strong>Labeled</strong> data: both input and desired output are given.</td><td>Learn to map inputs to outputs, then predict outputs for new, unseen inputs.</td></tr>
    <tr><th scope="row">Unsupervised learning</th><td><strong>Unlabeled</strong> data.</td><td>Discover hidden patterns, structures, or relationships in the data.</td></tr>
    <tr><th scope="row">Reinforcement learning</th><td>An <strong>agent</strong> learns by <strong>trial and error</strong>, with rewards or penalties.</td><td>Make decisions in an environment to <strong>maximize a reward</strong>.</td></tr>
    <tr><th scope="row">Generative AI</th><td>Models that take user input.</td><td><strong>Create content</strong> (text, images, audio, video).</td></tr>
  </tbody>
</table></div>

<h3>Supervised learning</h3>
<p>The model is trained on <strong>labeled data</strong>. In the slides' picture, the model sees vegetables <em>with their names</em> (labels), then predicts the names of new vegetables in the <strong>test data</strong>.</p>
<ul>
  <li><strong>Regression:</strong> predicting <strong>continuous values</strong> (numbers).</li>
  <li><strong>Classification:</strong> <strong>categorizing</strong> data. The slides show <strong>binary classification</strong> (2 classes) and <strong>multiclass classification</strong> (more than 2 classes).</li>
</ul>

<h3>Unsupervised learning</h3>
<p>The algorithm works with <strong>unlabeled data</strong> and finds <strong>hidden patterns</strong> by itself. In the slides' picture, mixed shapes go in, and the algorithm puts similar shapes into groups.</p>

<h3>Reinforcement learning (RL)</h3>
<p>An <strong>agent</strong> is trained to make decisions in an <strong>environment</strong> to <strong>maximize a reward</strong>. It learns through <strong>trial and error</strong>, getting feedback as <strong>rewards or penalties</strong>.</p>
<p><strong>The RL loop:</strong> the agent takes an <strong>action</strong> in the environment → an <strong>interpreter</strong> turns the result into a <strong>reward</strong> and a <strong>state</strong> → both are fed back to the agent.</p>

<h3>Generative AI</h3>
<ul>
  <li><strong>Generative AI</strong> is a class of models that <strong>creates content from user input</strong>.</li>
  <li>It can create unique images, music, and jokes; summarize articles; explain how to do a task; or edit a photo.</li>
  <li>It can take many kinds of inputs and create many kinds of outputs: <strong>text, images, audio, and video</strong>, and also <strong>combinations</strong>. For example: image in → image and text out, or image and text in → video out.</li>
</ul>

<h3>Machine learning model training steps</h3>
<ol>
  <li><strong>Data collection and preparation:</strong> gather relevant data and clean it for accuracy and consistency.</li>
  <li><strong>Feature engineering and selection:</strong> find and choose the most relevant features (parts of the data) for training.</li>
  <li><strong>Model selection:</strong> choose the right ML algorithm for the task.</li>
  <li><strong>Training:</strong> feed the data to the algorithm so it learns patterns and adjusts its internal parameters.</li>
  <li><strong>Evaluation:</strong> test the model on a <strong>separate set of data (test set)</strong> to check that it works well on new, unseen data.</li>
  <li><strong>Hyperparameter tuning:</strong> optimize the model's <strong>settings (hyperparameters)</strong> to improve performance.</li>
  <li><strong>Deployment and maintenance:</strong> use the model in real-world applications, monitor it, and <strong>retrain</strong> it when needed.</li>
</ol>
<p class="tip"><strong>Remember the order:</strong> Data → Features → Model → Train → Evaluate → Tune → Deploy.</p>
`,
    glossary: [
      { term: "Machine Learning (ML) Techniques", def: "Algorithms that let machines learn from data and improve their performance without explicit programming.", ar: "تقنيات تعلّم الآلة" },
      { term: "Model Training", def: "Feeding data to ML algorithms so they adjust their internal parameters and learn patterns to make accurate predictions.", ar: "تدريب النموذج" },
      { term: "Supervised Learning", def: "Training a model on labeled data, where both the input and the desired output are given. The model then predicts outputs for new inputs.", ar: "التعلّم الموجَّه (الخاضع للإشراف)" },
      { term: "Labeled Data", def: "Data where each input comes with its correct answer (label).", ar: "بيانات مُعنونة" },
      { term: "Regression", def: "A supervised learning task: predicting continuous values (numbers).", ar: "الانحدار" },
      { term: "Classification", def: "A supervised learning task: categorizing data into classes. It can be binary (2 classes) or multiclass (more than 2).", ar: "التصنيف" },
      { term: "Unsupervised Learning", def: "The algorithm works with unlabeled data and discovers hidden patterns, structures, or relationships.", ar: "التعلّم غير الموجَّه" },
      { term: "Reinforcement Learning", def: "Training an agent to make decisions in an environment to maximize a reward. It learns by trial and error with rewards or penalties.", ar: "التعلّم المعزَّز (بالتعزيز)" },
      { term: "Agent", def: "In reinforcement learning, the learner that takes actions in an environment.", ar: "الوكيل" },
      { term: "Reward and Penalty", def: "The feedback an RL agent receives: a reward for good actions and a penalty for bad ones.", ar: "المكافأة والعقوبة" },
      { term: "Interpreter (RL)", def: "In the RL loop, it turns what happens in the environment into a reward and a state for the agent.", ar: "المفسِّر" },
      { term: "Generative AI", def: "A class of models that creates content (text, images, audio, video) from user input.", ar: "الذكاء الاصطناعي التوليدي" },
      { term: "Feature Engineering and Selection", def: "A training step: finding and choosing the most relevant features from the data to train the model.", ar: "هندسة الخصائص واختيارها" },
      { term: "Evaluation", def: "A training step: checking the model's performance on a separate test set, to make sure it works on new, unseen data.", ar: "التقييم" },
      { term: "Test Set", def: "A separate set of data used to evaluate a trained model.", ar: "مجموعة الاختبار" },
      { term: "Hyperparameter Tuning", def: "A training step: optimizing the model's settings (hyperparameters) to improve its performance.", ar: "ضبط المعاملات الفائقة" },
      { term: "Deployment and Maintenance", def: "The last training step: using the model in real-world applications, monitoring it, and retraining it when needed.", ar: "النشر والصيانة" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 13,
    chapter: 2,
    title: "Deep Learning and Neural Networks",
    short: "Neural networks, what makes learning \"deep\", and machine learning vs. deep learning.",
    slides: "Slides 34–38",
    summary: `
<h3>What is deep learning?</h3>
<ul>
  <li><strong>Deep learning</strong> is a <strong>subset of machine learning</strong>. It uses <strong>artificial neural networks with multiple layers</strong> to analyze data.</li>
  <li>These networks are <strong>inspired by the structure of the human brain</strong>. They learn complex patterns and features from <strong>large datasets</strong>.</li>
  <li>This makes tasks possible like <strong>image recognition</strong> and <strong>natural language processing</strong>.</li>
  <li>Deep learning depends on the power of neural networks to get meaningful insights from data.</li>
</ul>
<p class="key-point">AI ⊃ Machine Learning ⊃ Deep Learning. Deep learning is a <strong>part (subset)</strong> of machine learning.</p>

<h3>Neural networks</h3>
<ul>
  <li><strong>Neural networks</strong> are the <strong>foundational technology behind deep learning</strong>.</li>
  <li>They are made of <strong>interconnected nodes (neurons)</strong> organized in <strong>layers</strong>.</li>
  <li>The layers work together to process and transform data. <strong>Each layer learns to identify specific features.</strong></li>
</ul>
<p>The slides' diagram shows 3 kinds of layers:</p>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Layer</th><th scope="col">Role</th></tr></thead>
  <tbody>
    <tr><th scope="row">Input layer</th><td>Takes in the <strong>features</strong> (the data).</td></tr>
    <tr><th scope="row">Hidden layers</th><td>Many layers in the middle. "Lots of layers" = "deep learning".</td></tr>
    <tr><th scope="row">Output layer</th><td>Gives the <strong>prediction</strong>.</td></tr>
  </tbody>
</table></div>

<h3>Why "deep"?</h3>
<p><strong>Deep learning</strong> means neural networks with <strong>multiple layers: more than three, including the input and output layers</strong>. The word <strong>"deep"</strong> means this <strong>depth</strong>. More layers allow the network to extract <strong>more complex and abstract features</strong> from data.</p>

<h3>Deep learning vs. machine learning</h3>
<p>Deep learning is a subset of machine learning that uses <strong>deep neural networks</strong>. Both learn from data, but deep learning can often handle <strong>more complex data</strong> and reach <strong>higher accuracy</strong>, especially with <strong>unstructured data like images and text</strong>.</p>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Feature</th><th scope="col">Machine learning</th><th scope="col">Deep learning</th></tr></thead>
  <tbody>
    <tr><th scope="row">Algorithms</th><td>Wide range, including simpler ones</td><td>Deep neural networks with multiple layers</td></tr>
    <tr><th scope="row">Feature engineering</th><td>Often needs human intervention</td><td>Can learn features automatically</td></tr>
    <tr><th scope="row">Data requirements</th><td>Can work with smaller, structured datasets</td><td>Usually needs large, often unstructured datasets</td></tr>
    <tr><th scope="row">Computational resources</th><td>Generally lower</td><td>Higher, often needs <strong>GPUs</strong></td></tr>
    <tr><th scope="row">Model complexity</th><td>Generally less complex models</td><td>More complex models for intricate patterns</td></tr>
    <tr><th scope="row">Human intervention</th><td>More human input for feature selection</td><td>Less human intervention for feature engineering</td></tr>
  </tbody>
</table></div>
<p class="tip"><strong>Easy way to remember:</strong> deep learning needs <strong>more</strong> data, <strong>more</strong> computing power (GPUs), and builds <strong>more</strong> complex models — but needs <strong>less</strong> human help with features.</p>
`,
    glossary: [
      { term: "Deep Learning", def: "A subset of machine learning that uses artificial neural networks with multiple layers to analyze data and learn complex patterns.", ar: "التعلّم العميق" },
      { term: "Neural Network", def: "The foundational technology behind deep learning: interconnected nodes (neurons) organized in layers that process and transform data.", ar: "الشبكة العصبية" },
      { term: "Neuron (Node)", def: "One connected unit in a neural network. Neurons are organized in layers.", ar: "العصبون (العقدة)" },
      { term: "Layer", def: "A group of neurons in a neural network. Each layer learns to identify specific features.", ar: "الطبقة" },
      { term: "Input Layer", def: "The first layer of a neural network. It takes in the features (data).", ar: "طبقة الإدخال" },
      { term: "Hidden Layers", def: "The layers between the input and output layers. Many hidden layers = deep learning.", ar: "الطبقات المخفية" },
      { term: "Output Layer", def: "The last layer of a neural network. It gives the prediction.", ar: "طبقة الإخراج" },
      { term: "Depth (\"Deep\" in Deep Learning)", def: "Means depth: a neural network with more than three layers, including the input and output layers.", ar: "العمق", arNote: "أكثر من ثلاث طبقات (مع طبقتي الإدخال والإخراج)." },
      { term: "Image Recognition", def: "Identifying what is in an image. It is a task that deep learning makes possible.", ar: "التعرّف على الصور" },
      { term: "GPU", def: "Special computer hardware with high computing power. Deep learning often needs GPUs.", ar: "وحدة معالجة الرسومات", arNote: "Graphics Processing Unit." },
      { term: "Feature Engineering", def: "Preparing and choosing the features (useful parts) of data. ML often needs humans for this; deep learning can learn features automatically.", ar: "هندسة الخصائص" },
      { term: "Model Complexity", def: "How complex a model is. Deep learning models are more complex and can handle intricate patterns.", ar: "تعقيد النموذج" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 14,
    chapter: 2,
    title: "Large Language Models and Foundation Models",
    short: "What LLMs are, and how ML, deep learning, and foundation models compare.",
    slides: "Slides 39–42",
    summary: `
<h3>Large language models (LLMs)</h3>
<ul>
  <li><strong>Large language models (LLMs)</strong> are advanced AI models trained on <strong>massive datasets of text and code</strong>. They can <strong>understand, generate, and manipulate human language</strong>.</li>
  <li>LLMs are a <strong>type of deep learning model</strong>.</li>
  <li>They are excellent at tasks like <strong>translation, question answering, and text generation</strong>.</li>
  <li>They are more and more used for <strong>multimodal tasks</strong>: they work with <strong>different media types, not only text</strong>.</li>
  <li>Training on huge amounts of text and code lets them learn <strong>intricate patterns and relationships within language</strong>.</li>
</ul>
<p class="note"><strong>Ethical concerns:</strong> LLMs raise concerns about <strong>bias, misinformation, and the potential for misuse</strong>.</p>

<h3>Machine learning vs. deep learning vs. foundation models</h3>
<p><strong>Foundation models</strong> are <strong>large pre-trained neural networks</strong> built on <strong>massive datasets</strong> for <strong>wide-ranging tasks</strong>. The table compares them with ML and DL.</p>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Aspect</th><th scope="col">Machine learning (ML)</th><th scope="col">Deep learning (DL)</th><th scope="col">Foundation models</th></tr></thead>
  <tbody>
    <tr><th scope="row">Definition</th><td>Algorithms that learn from data to make decisions/predictions without explicit programming</td><td>Subset of ML using multi-layered neural networks to learn complex patterns</td><td>Large pre-trained neural networks built on massive datasets for wide-ranging tasks</td></tr>
    <tr><th scope="row">Key idea</th><td>Find patterns in data to generalize to unseen data</td><td>Automatically extract features and learn representations from raw data</td><td>Trained on vast data; adapted to many tasks with minimal fine-tuning</td></tr>
    <tr><th scope="row">Examples</th><td>Spam filters, fraud detection, recommendations, predictive maintenance</td><td>Image recognition, NLP, speech recognition, self-driving cars</td><td>GPT-3, DALL·E, CLIP, Whisper, PaLM, LLaMA</td></tr>
    <tr><th scope="row">Data types</th><td>Structured and unstructured</td><td>Mainly unstructured (images, audio, text), but can handle structured</td><td>Text, images, audio, video, code (multimodal)</td></tr>
    <tr><th scope="row">Depth</th><td>Shallow or moderately deep</td><td>Deep, with many hidden layers</td><td>Very deep, with hundreds of billions/trillions of parameters</td></tr>
    <tr><th scope="row">Feature engineering</th><td>Often manual feature selection</td><td>Features learned automatically during training</td><td>Pre-learned general features; can be fine-tuned for tasks</td></tr>
    <tr><th scope="row">Training data</th><td>Can work with relatively small datasets</td><td>Needs large labeled datasets</td><td>Massive general-purpose datasets (e.g., Common Crawl, LAION)</td></tr>
    <tr><th scope="row">Computational needs</th><td>Moderate</td><td>High (needs GPUs/TPUs)</td><td>Extremely high (supercomputing for pretraining)</td></tr>
    <tr><th scope="row">Adaptability</th><td>Usually specific to one task</td><td>Generalizes better across tasks than traditional ML</td><td>Highly adaptable via prompt engineering or few-shot/zero-shot learning</td></tr>
  </tbody>
</table></div>
<p class="tip"><strong>Pattern to remember:</strong> from ML → DL → foundation models, everything goes <strong>up</strong>: more depth, more data, more computing power, and more adaptability.</p>
`,
    glossary: [
      { term: "Large Language Model (LLM)", def: "An advanced AI model trained on massive datasets of text and code, so it can understand, generate, and manipulate human language. It is a type of deep learning model.", ar: "النموذج اللغوي الكبير" },
      { term: "Multimodal", def: "Able to work with different media types (text, images, audio, video), not only text.", ar: "متعدد الوسائط" },
      { term: "Text Generation", def: "Creating new text. LLMs are excellent at it, as well as translation and question answering.", ar: "توليد النصوص" },
      { term: "Bias", def: "Unfair results. One of the ethical concerns about LLMs, together with misinformation and misuse.", ar: "التحيّز" },
      { term: "Misinformation", def: "False or wrong information. An ethical concern about LLMs.", ar: "المعلومات المضلِّلة" },
      { term: "Foundation Models", def: "Large pre-trained neural networks built on massive datasets for wide-ranging tasks. Examples: GPT-3, DALL·E, CLIP, Whisper, PaLM, LLaMA.", ar: "النماذج الأساسية" },
      { term: "Pre-trained", def: "Already trained on large data before being used or adapted for a specific task.", ar: "مُدرَّب مسبقًا" },
      { term: "Fine-tuning", def: "Adapting a pre-trained model to a specific task with a little extra training. Foundation models need only minimal fine-tuning.", ar: "الضبط الدقيق" },
      { term: "Parameters", def: "The internal values a model learns. Foundation models have hundreds of billions or even trillions of parameters.", ar: "المعاملات" },
      { term: "Prompt Engineering", def: "Writing good instructions (prompts) to make a model do a task. Foundation models adapt to tasks this way.", ar: "هندسة الأوامر (التلقين)" },
      { term: "Few-shot / Zero-shot Learning", def: "Doing a new task from only a few examples (few-shot) or no examples (zero-shot). Foundation models can do this.", ar: "التعلّم بأمثلة قليلة / بدون أمثلة" },
      { term: "TPU", def: "Special computer hardware for AI. Deep learning needs GPUs/TPUs.", ar: "وحدة معالجة الموتّرات", arNote: "Tensor Processing Unit." }
    ]
  }
);
