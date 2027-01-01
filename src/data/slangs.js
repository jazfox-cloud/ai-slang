export const slangs = [
  {
    word: "Slop",
    definition: "Low-quality digital content produced at scale, especially with generative AI, and published with little care for accuracy, usefulness, or originality.",
    origin: "Slop already meant something messy or low-value. The internet meaning became mainstream as people needed a dismissive label for mass-produced AI images, videos, posts, books, and search content.",
    examples: ["Google results are getting buried under AI slop.", "Stop posting this ChatGPT slop on my timeline, write the thought yourself."],
    aiGrade: 5,
    trend: "HIGH",
    sourceType: "community",
    sourceNote: "Cambridge Dictionary records AI slop as an informal, disapproving term for low-quality digital content created by AI. It is a cultural judgment, not a technical label or a reliable method for detecting how content was made.",
    sourceUrl: "https://dictionary.cambridge.org/dictionary/english/ai-slop",
    lastChecked: "2026-08-26",
    dateModified: "2026-08-26",
    plainEnglish: "Slop is the junk-content label people use when AI makes it cheap to publish more material than anyone meaningfully checked, shaped, or needed.",
    relatedTerms: ["Vibe Coding", "Clanker", "AI Content Disclosure", "Workslop", "Delve", "Tapestry"],
    seoTitle: "Slop Meaning: What AI Slop Means Online",
    seoDescription: "Slop meaning in AI slang: low-quality AI-generated text, images, videos, and posts produced at scale with little care or review.",
    pageHeading: "What Does Slop Mean in AI?",
    extraSections: [
      {
        heading: "AI slop versus the older meaning of slop",
        paragraphs: [
          "Slop has long described spilled liquid, unappetizing food, or something careless and low in value. Online communities reused that blunt image for digital material that feels mass-produced and disposable.",
          "AI slop is the more specific phrase. It usually points to synthetic text, images, audio, or video published in volume without enough editing, fact-checking, or creative intent."
        ]
      },
      {
        heading: "What people call AI slop",
        bullets: [
          "Search pages assembled from generic AI summaries without original reporting or useful evidence.",
          "Social posts, images, or videos generated in bulk to capture attention or advertising revenue.",
          "Books, product listings, comments, or messages published without checking basic facts or coherence.",
          "Content that imitates a useful format but gives the reader little trustworthy information in return."
        ]
      },
      {
        heading: "Slop versus Workslop",
        paragraphs: [
          "Slop is the broad internet label. Workslop is the workplace version: polished-looking AI output that shifts the checking, rewriting, or decision-making burden onto a coworker.",
          "Neither term means that every use of AI is automatically bad. The criticism is about low-value output, missing judgment, and publication at a scale that transfers the cleanup cost to other people."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does slop mean in internet slang?",
        answer: "Slop means low-quality online content that feels careless, disposable, or mass-produced. In current AI discussions, it often refers to synthetic content published at scale with little human review."
      },
      {
        question: "Is slop always made by AI?",
        answer: "No. People can call any low-value mass-produced content slop. AI slop is the specific label for material created or multiplied with generative AI."
      },
      {
        question: "Is every AI-generated post slop?",
        answer: "No. The term criticizes quality, care, usefulness, and scale rather than proving that AI was involved. AI-assisted work can still be edited, sourced, original, and useful."
      },
      {
        question: "What is the difference between slop and Workslop?",
        answer: "Slop is the broad label for low-value digital content. Workslop describes AI-generated workplace output that creates extra cleanup or decision work for colleagues."
      }
    ],
    furtherReading: [
      {
        label: "Cambridge Dictionary: AI slop",
        url: "https://dictionary.cambridge.org/dictionary/english/ai-slop"
      },
      {
        label: "Merriam-Webster: Slop",
        url: "https://www.merriam-webster.com/dictionary/slop"
      }
    ]
  },
  {
    word: "Vibe Coding",
    definition: "A loose style of AI-assisted programming where a person describes what they want, lets the model write most of the code, and judges progress mainly by running or seeing the result rather than understanding every line.",
    origin: "Andrej Karpathy coined the phrase in a February 2025 post describing a workflow of speaking or typing requests, accepting model-written changes, running the result, and often ignoring the underlying code.",
    examples: ["I vibe coded the prototype, then spent Friday making it real.", "My app broke because the model's vibes changed after the last vendor update."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "community",
    sourceNote: "Karpathy's original post described an intentionally code-light, result-driven workflow for casual projects. Current usage is broader, so this entry distinguishes vibe coding from any careful use of an AI coding assistant.",
    sourceUrl: "https://x.com/karpathy/status/1886192184808149383",
    lastChecked: "2026-08-26",
    dateModified: "2026-08-26",
    plainEnglish: "Vibe coding is prompting an AI to build the software, trying what it produces, and steering by whether the result feels right instead of reviewing every implementation detail.",
    relatedTerms: ["Slop", "Slopsquatting", "Agentic", "Grok Build", "Copilot", "Prompt Engineer"],
    seoTitle: "Vibe Coding Meaning: Definition, Origin, and Risks",
    seoDescription: "Vibe coding means steering an AI to build software through prompts and results instead of writing or reviewing every line yourself.",
    pageHeading: "What Does Vibe Coding Mean?",
    extraSections: [
      {
        heading: "Where the term vibe coding came from",
        paragraphs: [
          "Karpathy used the phrase for a workflow in which the model handled almost all of the code while he supplied requests, ran the program, pasted errors back, and evaluated what appeared on screen.",
          "The phrase spread because it captured both the speed and the deliberate looseness of building by feel. It was not originally a formal software-engineering method or a claim that review no longer matters."
        ]
      },
      {
        heading: "Vibe coding versus ordinary AI-assisted coding",
        paragraphs: [
          "Using autocomplete, asking for a test, or reviewing a model-generated patch is AI-assisted coding. It becomes vibe coding when the developer mostly steers outcomes and stops treating understanding the code as a requirement.",
          "The boundary is cultural rather than standardized. One person may use the term proudly for rapid prototyping while another uses it critically for unreviewed production code."
        ]
      },
      {
        heading: "Where vibe coding fits",
        bullets: [
          "Fast prototypes, experiments, personal tools, and disposable weekend projects.",
          "Interfaces where a person can quickly see whether the generated result matches the request.",
          "Early exploration before maintainability, security, accessibility, and operational requirements are fully known.",
          "Work that will later receive normal tests, review, ownership, and production hardening if it becomes important."
        ]
      },
      {
        heading: "The production risk",
        paragraphs: [
          "A result that looks correct can still contain insecure dependencies, broken edge cases, inaccessible UI, invented APIs, or code nobody on the team can maintain. Prompting faster does not remove those obligations.",
          "For production software, keep the speed but restore the engineering loop: inspect the diff, run relevant tests, verify security boundaries, document ownership, and make sure someone understands how the system fails."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is the definition of vibe coding?",
        answer: "Vibe coding is an informal style of AI-assisted development where a person prompts for changes, runs the result, and steers by the outcome while reading or understanding little of the generated code."
      },
      {
        question: "Who coined the term vibe coding?",
        answer: "AI researcher Andrej Karpathy coined the phrase in a February 2025 post about letting an AI model handle most of the code for casual projects."
      },
      {
        question: "Is using an AI coding assistant always vibe coding?",
        answer: "No. Developers can use AI while still reviewing every change, writing tests, understanding the architecture, and owning the result. Vibe coding specifically emphasizes steering by outcomes rather than code comprehension."
      },
      {
        question: "Is vibe coding safe for production software?",
        answer: "Not by itself. Production work still needs code review, tests, security checks, accessibility review, observability, and a maintainer who understands the system."
      }
    ],
    furtherReading: [
      {
        label: "Andrej Karpathy: Original vibe coding post",
        url: "https://x.com/karpathy/status/1886192184808149383"
      },
      {
        label: "Y Combinator: Software Is Changing (Again)",
        url: "https://www.youtube.com/watch?v=LCEmiRjPEtQ"
      }
    ]
  },
  {
    word: "Agentic",
    definition: "In AI, agentic describes software that can choose steps and use tools to work toward a goal, with a degree of independence.",
    origin: "Agentic combines agent with the adjective ending -ic. It was used outside computing before becoming common in AI discussions about systems that make decisions and take actions toward a goal.",
    examples: ["An agentic coding assistant runs a test, reads the failure, and chooses which file to inspect next.", "The assistant can investigate a support request, but a person still approves any refund.", "The deck said agentic seven times and explained nothing."],
    aiGrade: 5,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Merriam-Webster documents the word's meaning, formation, and pronunciation. Anthropic distinguishes predefined workflows from agents that choose their own next steps and tools. Usage varies, so agentic does not by itself specify a system's permissions or level of autonomy.",
    sourceUrl: "https://www.merriam-webster.com/slang/agentic",
    lastChecked: "2026-09-19",
    dateModified: "2026-09-19",
    plainEnglish: "You give the software a goal, and it can decide some of the steps needed to reach it. That does not mean it can do anything it wants: people can limit its tools, require approval, or stop it.",
    relatedTerms: ["Workspace Agent", "Agent Washing", "A2A", "Tool Calling", "MCP", "Agent Observability"],
    seoDescription: "Agentic meaning in AI: software that can plan, make decisions, call tools, and carry out multi-step workflows with limited supervision.",
    extraSections: [
      {
        heading: "How to pronounce agentic",
        paragraphs: ["Merriam-Webster gives the pronunciation as uh-JEN-tik, with the stress on JEN. Agentic is an adjective; agent is the related noun."]
      },
      {
        heading: "Agentic AI versus a fixed workflow",
        paragraphs: [
          "A fixed workflow follows steps chosen in advance. An agent can use the result of one step to decide what to do next. For example, a coding assistant might inspect a different file after a test reveals a new error.",
          "Anthropic uses agentic systems as a broad category that includes both workflows and agents, while distinguishing how they choose their steps. When evaluating a product, ask which decisions the model makes, which tools it can use, and where a person must approve an action."
        ]
      },
      {
        heading: "Similar words and their limits",
        paragraphs: [
          "Goal-directed is useful when you mean working toward an objective. Autonomous emphasizes independence, while tool-using describes the ability to interact with software or services. These are related descriptions, not exact substitutes in every sentence.",
          "A tool-using assistant may still follow a fixed sequence. An agentic assistant may choose its next step but need permission before sending a message or changing a record. The word alone does not establish full autonomy."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does agentic mean in AI?",
        answer: "It describes software that can choose steps and use tools to pursue a goal with some independence. The practical question is what it can decide and do without a person guiding each step."
      },
      {
        question: "How do you pronounce agentic?",
        answer: "Merriam-Webster gives uh-JEN-tik, with the stress on the middle syllable."
      },
      {
        question: "What is a synonym for agentic?",
        answer: "Goal-directed or autonomous may fit, depending on the context. They are not exact equivalents: an agentic system can work toward a goal while still needing human approval for particular actions."
      },
      {
        question: "Is agentic a real word or just AI slang?",
        answer: "It is a documented adjective with uses outside AI. In technology, it describes systems acting toward goals; in marketing, it can be vague unless the actual decisions, tools, and limits are explained."
      }
    ],
    furtherReading: [
      {
        label: "Merriam-Webster: Agentic meaning and pronunciation",
        url: "https://www.merriam-webster.com/slang/agentic"
      },
      {
        label: "Anthropic: Building effective agents",
        url: "https://www.anthropic.com/engineering/building-effective-agents"
      }
    ]
  },
  {
    word: "Delve",
    definition: "A normal English verb turned into the fingerprint of GPT-flavored prose. When a paragraph wants to sound thoughtful without earning it, it delves.",
    origin: "Flagged by writers, editors, and researchers after ChatGPT-era text made certain polished transition words suddenly feel suspiciously overused.",
    examples: ["Let us delve into the intricate tapestry of productivity. Please do not.", "I edited the essay three times just to make sure it did not delve into anything."],
    aiGrade: 5,
    trend: "HIGH",
    sourceType: "community",
    sourceNote: "Research and media have tracked post-ChatGPT shifts in word frequency; avoid repeating inflated viral numbers without context.",
    sourceUrl: "https://arxiv.org/abs/2509.09596",
    lastChecked: "2026-07-01",
    seoDescription: "Delve meaning in AI slang: an ordinary verb that became a common tell for polished, generic, or overly formal GPT-style writing."
  },
  {
    word: "Tapestry",
    definition: "The poetic emergency exit for AI prose. If the model cannot explain a complex topic plainly, it may declare it a rich tapestry and hope nobody checks the weave.",
    origin: "A recurring GPT-ese metaphor because models trained to sound harmless and polished often reach for soft literary filler.",
    examples: ["The strategy creates a rich tapestry of synergies. Translation: nobody owns the metric.", "Once a paragraph says tapestry, I start looking for the prompt."],
    aiGrade: 5,
    trend: "HIGH",
    sourceType: "editorial",
    sourceNote: "Useful as an editorial smell test rather than a formally sourced historical slang term.",
    sourceUrl: "",
    lastChecked: "2026-07-01",
    seoDescription: "Tapestry meaning in AI slang: an overused GPT-style metaphor that often replaces a clear explanation of a complex topic."
  },
  {
    word: "Stochastic Parrot",
    definition: "A skeptical label for LLMs: not a mind, not a thinker, just a statistical mirror repeating patterns from human text with expensive confidence.",
    origin: "Comes from the 2021 paper 'On the Dangers of Stochastic Parrots' by Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell.",
    examples: ["Do not ask the stochastic parrot for legal advice.", "Me arguing with a stochastic parrot at 3 AM about whether it understands lunch."],
    aiGrade: 1,
    trend: "MID",
    sourceType: "paper",
    sourceNote: "Directly tied to a well-known 2021 AI ethics paper.",
    sourceUrl: "https://dl.acm.org/doi/10.1145/3442188.3445922",
    lastChecked: "2026-07-01",
    seoDescription: "Stochastic parrot meaning: the critique that language models reproduce statistical patterns in text without human-like understanding."
  },
  {
    word: "GPU Rich / GPU Poor",
    definition: "Informal labels for the AI compute divide: GPU-rich labs can use large accelerator clusters, while GPU-poor researchers and builders work with much tighter hardware, memory, or cloud-compute limits.",
    origin: "SemiAnalysis popularized the GPU-rich and GPU-poor split in a 2023 analysis of the uneven access to accelerators used for large-model training and inference. Researchers and open-source communities then adopted the contrast more broadly.",
    examples: ["They are training on a giant cluster? Must be nice to be GPU rich.", "I am running a 3B model at two tokens per second. GPU poor lifestyle."],
    aiGrade: 2,
    trend: "MID",
    sourceType: "community",
    sourceNote: "SemiAnalysis used the labels for a sharply unequal compute landscape. They remain relative community shorthand, not audited tiers with a universal GPU-count threshold.",
    sourceUrl: "https://semianalysis.com/2023/08/28/google-gemini-eats-the-world-gemini/",
    lastChecked: "2026-08-26",
    dateModified: "2026-08-26",
    plainEnglish: "GPU rich means having unusually strong access to AI compute. GPU poor means that hardware availability, memory, cloud cost, or queue time limits what you can train or run.",
    relatedTerms: ["Open-Weight AI", "Speculative Decoding", "Mixture of Experts (MoE)", "Prompt Caching", "Model Router", "LLM Burnout"],
    seoTitle: "GPU Rich vs GPU Poor Meaning in AI",
    seoDescription: "GPU rich and GPU poor describe the compute gap between AI labs with large accelerator clusters and builders with limited hardware.",
    pageHeading: "GPU Rich vs GPU Poor: What the Terms Mean",
    extraSections: [
      {
        heading: "Where GPU rich and GPU poor came from",
        paragraphs: [
          "SemiAnalysis used the contrast in 2023 to describe a bimodal compute market: a small group of labs could give researchers access to large accelerator clusters, while startups, academics, and open-source teams worked with far fewer resources.",
          "The phrase spread because it turns an infrastructure constraint into an immediately understandable status label. It can describe a company, research group, country, or individual builder depending on context."
        ]
      },
      {
        heading: "There is no universal GPU-rich threshold",
        paragraphs: [
          "GPU rich and GPU poor are relative terms. A workstation that feels rich for local inference may be poor for pretraining a frontier model, and a lab with substantial cloud credits may still be constrained compared with a hyperscaler.",
          "The useful questions are concrete: which accelerators are available, how much memory and interconnect capacity they provide, how long the team can use them, and what training or inference workload must fit."
        ]
      },
      {
        heading: "How GPU-poor builders adapt",
        bullets: [
          "Use smaller or open-weight models that fit available memory and latency limits.",
          "Apply quantization, batching, caching, speculative decoding, or sparse architectures where the quality tradeoff is acceptable.",
          "Rent accelerators for bounded experiments instead of owning a permanent cluster.",
          "Focus on evaluation, data quality, applications, or systems research that does not require frontier-scale pretraining."
        ]
      },
      {
        heading: "Why the compute divide matters",
        paragraphs: [
          "Compute access affects which experiments are possible, how quickly teams can iterate, and who can train or serve the largest models. It can concentrate frontier-model work inside organizations with capital, chips, power, networking, and specialized infrastructure.",
          "GPU poor does not mean technically weak, and GPU rich does not guarantee useful research. The terms describe access to a resource, not the quality of the people, data, evaluation, or product decisions around it."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does GPU rich mean?",
        answer: "GPU rich means having unusually strong access to modern AI accelerators, memory, networking, and the budget or infrastructure required to use them at scale."
      },
      {
        question: "What does GPU poor mean?",
        answer: "GPU poor means that limited hardware, memory, cloud budget, or accelerator availability constrains which AI models a person or organization can train and run."
      },
      {
        question: "How many GPUs make a company GPU rich?",
        answer: "There is no universal cutoff. The label is relative to the workload, accelerator generation, memory, interconnect, duration of access, and the comparison group."
      },
      {
        question: "Can GPU-poor teams still build useful AI systems?",
        answer: "Yes. Smaller models, open weights, rented compute, efficient inference, strong data, careful evaluation, and focused product work can all create value without frontier-scale training clusters."
      }
    ],
    furtherReading: [
      {
        label: "SemiAnalysis: The GPU-Rich and the GPU-Poor",
        url: "https://semianalysis.com/2023/08/28/google-gemini-eats-the-world-gemini/"
      },
      {
        label: "MIT CSAIL: Empowering AI research beyond big budgets",
        url: "https://www.csail.mit.edu/event/dont-panic-empowering-ai-research-scale-beyond-big-names-and-big-budgets"
      }
    ]
  },
  {
    word: "Hallucination",
    definition: "The polite industry word for an AI inventing a fact, source, quote, API endpoint, or court case while sounding absolutely certain.",
    origin: "Adopted across AI research and product discussions for model outputs that are fluent but unsupported by reality.",
    examples: ["The AI did not lie on my resume, it hallucinated my NASA internship.", "Always check the docs it cites; it loves to hallucinate endpoints."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Standard term in AI evaluation and product discussions, though some critics argue it softens the severity of fabricated output.",
    sourceUrl: "https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)",
    lastChecked: "2026-07-01",
    seoDescription: "Hallucination meaning in AI: a fluent model response that invents or misstates facts, sources, quotes, code, or other details."
  },
  {
    word: "RLHF'd to Death",
    definition: "A complaint that a model has been tuned so hard for safety, politeness, and refusal behavior that it turns every normal request into a compliance seminar.",
    origin: "Open-source LLM communities use it when comparing more permissive models with commercial assistants shaped by RLHF and policy layers.",
    examples: ["This model has been RLHF'd to death; I asked for a spicy wing recipe and got a food-safety lecture.", "The refusal was technically safe and practically useless."],
    aiGrade: 3,
    trend: "MID",
    sourceType: "community",
    sourceNote: "Community phrase built around reinforcement learning from human feedback; the wording is slang, not a formal technical diagnosis.",
    sourceUrl: "https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback",
    lastChecked: "2026-07-01",
    seoDescription: "RLHF'd to death means a model has been tuned so heavily for safety and politeness that normal requests trigger excessive refusals."
  },
  {
    word: "RAG",
    definition: "Retrieval-augmented generation: giving the model receipts before asking it to talk.",
    origin: "A core architecture pattern for grounding LLM answers in external documents, databases, or search results.",
    examples: ["Use RAG before asking the model about policy docs.", "Bad RAG is just search results wearing a chatbot costume."],
    aiGrade: 2,
    trend: "MID",
    sourceType: "technical-term",
    sourceNote: "Technical AI architecture pattern, not just slang.",
    sourceUrl: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation",
    lastChecked: "2026-07-01"
  },
  {
    word: "Context Window",
    definition: "The amount of text a model can keep in its head before it starts acting like the beginning never happened.",
    origin: "A technical LLM limit that became product marketing as context lengths grew.",
    examples: ["The context window is huge, but your prompt is still a junk drawer.", "Long context does not replace structure."],
    aiGrade: 2,
    trend: "MID",
    sourceType: "technical-term",
    sourceNote: "Technical constraint used heavily in model marketing and documentation.",
    sourceUrl: "",
    lastChecked: "2026-07-01"
  },
  {
    word: "Eval",
    definition: "A test for whether an AI system is getting better, getting worse, or merely getting more confident.",
    origin: "Short for evaluation; now a default term in AI engineering and product teams.",
    examples: ["Ship the eval before the model swap.", "Without evals, every demo is theater."],
    aiGrade: 2,
    trend: "MID",
    sourceType: "technical-term",
    sourceNote: "Engineering shorthand for model and system evaluation.",
    sourceUrl: "",
    lastChecked: "2026-07-01"
  },
  {
    word: "Prompt Engineer",
    definition: "Someone paid to discover that precise words matter, then write them into a box with enough structure that the model stops freelancing.",
    origin: "Emerged during the first mainstream wave of LLM adoption as teams learned prompt quality could change output quality dramatically.",
    examples: ["The prompt engineer saved the launch by removing three adjectives.", "My prompt engineering degree is basically a certificate in talking politely to computers."],
    aiGrade: 3,
    trend: "MID",
    sourceType: "product-term",
    sourceNote: "Job title and skill label that peaked early in the LLM boom, then blurred into product, engineering, and ops work.",
    sourceUrl: "https://en.wikipedia.org/wiki/Prompt_engineering",
    lastChecked: "2026-07-01",
    seoDescription: "Prompt engineer meaning in AI: a person who designs and tests instructions, context, and examples to improve model output."
  },
  {
    word: "Model Collapse",
    definition: "The fear that AI trained on AI output becomes a photocopy of a photocopy with venture funding.",
    origin: "A research and internet discussion term about synthetic data feeding back into training loops.",
    examples: ["Model collapse is what happens when the internet eats its own leftovers.", "Synthetic data needs taste and checks, not blind recycling."],
    aiGrade: 3,
    trend: "MID",
    sourceType: "paper",
    sourceNote: "Research-adjacent term around synthetic data feedback loops.",
    sourceUrl: "https://en.wikipedia.org/wiki/Model_collapse",
    lastChecked: "2026-07-01"
  },
  {
    word: "Synthetic Data",
    definition: "Data generated instead of collected, useful when made carefully and suspicious when waved around as magic.",
    origin: "Common in machine learning before LLMs, then rebranded as a scaling lever for AI systems.",
    examples: ["Synthetic data fixed the rare-case gap.", "Synthetic data without validation is fan fiction."],
    aiGrade: 3,
    trend: "MID",
    sourceType: "technical-term",
    sourceNote: "Longstanding machine learning concept with renewed attention in LLM training and evaluation.",
    sourceUrl: "https://en.wikipedia.org/wiki/Synthetic_data",
    lastChecked: "2026-07-01",
    relatedTerms: ["Model Collapse", "Synthetic Users", "AI Content Disclosure", "Eval", "Open-Weight AI", "Reasoning Model"]
  },
  {
    word: "CoT",
    definition: "Chain-of-thought: the model's scratchpad, usually more useful as a training idea than as something to paste into your UI.",
    origin: "Popularized by reasoning research and prompt patterns that ask models to think step by step.",
    examples: ["The CoT prompt improved the benchmark but made the answer unreadable.", "Users want the result, not the entire inner monologue."],
    aiGrade: 3,
    trend: "LOW",
    sourceType: "technical-term",
    sourceNote: "Short for chain-of-thought prompting and reasoning traces.",
    sourceUrl: "https://en.wikipedia.org/wiki/Prompt_engineering#Chain-of-thought",
    lastChecked: "2026-07-01"
  },
  {
    word: "Alignment",
    definition: "Making AI systems do what humans meant, not merely what the prompt technically allowed.",
    origin: "A long-running AI safety term that became broader as LLMs entered consumer and enterprise products.",
    examples: ["Alignment is not a checkbox at the end of launch week.", "The model followed instructions and still missed the point."],
    aiGrade: 3,
    trend: "MID",
    sourceType: "technical-term",
    sourceNote: "AI safety and product term with both technical and cultural usage.",
    sourceUrl: "https://en.wikipedia.org/wiki/AI_alignment",
    lastChecked: "2026-07-01"
  },
  {
    word: "Copilot",
    definition: "A feature that helps you fly the plane, unless marketing quietly replaced the plane with a chatbot.",
    origin: "Popularized by developer tooling and then copied across every software category.",
    examples: ["Every settings page now has a copilot.", "A useful copilot reduces clicks, not just morale."],
    aiGrade: 4,
    trend: "MID",
    sourceType: "product-term",
    sourceNote: "Product naming pattern popularized by AI assistant features.",
    sourceUrl: "",
    lastChecked: "2026-07-01"
  },
  {
    word: "MCP",
    definition: "Model Context Protocol: the AI builder acronym for giving assistants a standard way to reach tools, files, databases, and workflows without custom glue for every app.",
    origin: "Introduced by Anthropic in November 2024 as an open standard for connecting AI assistants to external systems, then adopted across developer tools and agent platforms.",
    examples: ["The demo worked after we replaced three brittle plugins with one MCP server.", "MCP is useful, but do not treat a random server as harmless just because the acronym sounds official."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Official protocol term with strong builder-community usage; the slang value is in how developers use MCP as shorthand for tool-connected AI workflows.",
    sourceUrl: "https://modelcontextprotocol.io/docs/getting-started/intro",
    lastChecked: "2026-07-01",
    plainEnglish: "MCP is a shared connector pattern for AI apps. Instead of every assistant needing a custom integration for every tool, MCP gives builders a common client-server protocol.",
    relatedTerms: ["Agentic", "A2A", "Tool Poisoning", "RAG", "Context Engineering", "Tool Calling"],
    seoTitle: "MCP Meaning: Model Context Protocol in AI Slang",
    seoDescription: "MCP meaning in AI slang and builder communities: what Model Context Protocol means, why developers use it, and how it relates to AI agents and tools."
  },
  {
    word: "Context Engineering",
    definition: "The practice of designing what an AI system sees before it answers: instructions, retrieved facts, tools, memory, examples, state, and the boring metadata that keeps the magic from falling apart.",
    origin: "Gained traction in 2025 as builders argued that reliable AI apps need more than clever prompts; they need managed context systems.",
    examples: ["The prompt was fine; the failure was context engineering.", "Context engineering is why the agent saw the right repo notes instead of guessing from stale memory."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "community",
    sourceNote: "Practitioner term amplified by builders in 2025 and later discussed in survey literature; not a single-origin academic phrase.",
    sourceUrl: "https://arxiv.org/abs/2507.13334",
    lastChecked: "2026-07-01",
    plainEnglish: "Context engineering means treating the context window like a product surface. You decide which information, tools, examples, and constraints the model gets for a task.",
    relatedTerms: ["Prompt Engineer", "Context Window", "RAG", "MCP", "Context Rot"],
    seoTitle: "Context Engineering Meaning in AI",
    seoDescription: "Context engineering meaning: the AI builder term for managing prompts, tools, memory, retrieval, and state so LLM apps behave reliably."
  },
  {
    word: "Context Rot",
    definition: "What happens when the files, rules, memories, examples, or long conversation history feeding an AI assistant go stale and quietly start making the model worse.",
    origin: "Borrowed from software rot and documentation drift, then applied to AI coding assistants, agent memory, and long-context workflows.",
    examples: ["The agent kept following an old architecture note. Classic context rot.", "Long context is not free if half of it is context rot wearing a project badge."],
    aiGrade: 3,
    trend: "MID",
    sourceType: "paper",
    sourceNote: "Recent research term for stale AI configuration artifacts and long-context degradation; still emerging rather than settled slang.",
    sourceUrl: "https://arxiv.org/abs/2606.09090",
    lastChecked: "2026-07-01",
    plainEnglish: "Context rot is stale context. The model may have plenty of information, but some of it no longer matches the code, product, or task.",
    relatedTerms: ["Context Engineering", "Context Window", "Memory Poisoning", "Hallucination", "RAG"],
    seoTitle: "Context Rot Meaning in AI",
    seoDescription: "Context rot meaning in AI: stale prompts, memories, docs, or long-context artifacts that degrade model behavior in agents and coding assistants."
  },
  {
    word: "Prompt Injection",
    definition: "The LLM-era security bug where hostile text sneaks into the model's context and starts acting like instructions instead of data.",
    origin: "Named in early LLM security discussions around 2022, then formalized in AI security guidance as assistants began reading web pages, documents, emails, codebases, and tool outputs.",
    examples: ["The support bot summarized the page and obeyed the prompt injection hidden in the footer.", "Treat retrieved text as untrusted; prompt injection loves a confident agent with too many tools."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Stable AI security term; OWASP lists prompt injection as a major LLM application risk, while community usage often uses it more broadly for instruction-smuggling attacks.",
    sourceUrl: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
    lastChecked: "2026-07-03",
    plainEnglish: "Prompt injection is when text from a user, website, file, or tool output tricks an AI system into ignoring the instructions it was supposed to follow.",
    relatedTerms: ["Tool Poisoning", "Memory Poisoning", "MCP", "Tool Calling", "Agentic", "Context Engineering"],
    seoTitle: "Prompt Injection Meaning in AI Security",
    seoDescription: "Prompt injection meaning in AI slang and security: how hostile text can hijack LLM instructions, agents, tools, and retrieved context."
  },
  {
    word: "Tool Calling",
    definition: "The moment an AI stops merely chatting and starts asking software to do things: search, fetch, write, calculate, schedule, or touch an API.",
    origin: "Became everyday builder vocabulary as LLM APIs added structured ways for models to call developer-defined functions and external tools.",
    examples: ["The demo looked smart because tool calling did the actual database lookup.", "Tool calling without permissions is how a chatbot graduates from annoying to expensive."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current AI API and developer-platform term; official model-provider documentation uses it for structured interactions between models and external tools or functions.",
    sourceUrl: "https://platform.openai.com/docs/guides/function-calling",
    lastChecked: "2026-07-03",
    plainEnglish: "Tool calling lets a model choose a structured action for software to run. The model proposes the call; the application decides what actually executes.",
    relatedTerms: ["MCP", "Agentic", "Context Engineering", "Prompt Injection", "RAG", "Copilot"],
    seoTitle: "Tool Calling Meaning in AI Apps",
    seoDescription: "Tool calling meaning in AI: how LLM apps use functions, APIs, and external tools, and why it matters for agents and AI product builders."
  },
  {
    word: "Google Zero",
    definition: "The nightmare scenario for publishers and SEO teams: Google answers the user directly, and the website that supplied the knowledge gets zero click.",
    origin: "Popularized in media and tech commentary as AI Overviews and AI search pushed more answers onto the search results page itself.",
    examples: ["The traffic chart after AI Overviews looked like a preview of Google Zero.", "Google Zero is why the newsletter suddenly matters more than the search snippet."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "community",
    sourceNote: "Publisher and tech-media shorthand tied to AI search and zero-click behavior; useful as a community term, not a formal Google product name.",
    sourceUrl: "https://www.theverge.com/podcast/936445/sundar-pichai-ai-search-google-zero-youtube-web",
    lastChecked: "2026-07-03",
    plainEnglish: "Google Zero means search traffic falling toward nothing because AI search gives users the answer before they visit the original site.",
    relatedTerms: ["GEO", "AEO", "AI Crawler", "RAG", "Context Engineering", "ChatGPT Ads"],
    seoTitle: "Google Zero Meaning in AI Search",
    seoDescription: "Google Zero meaning: the AI search and SEO phrase for a future where Google sends publishers little or no referral traffic."
  },
  {
    word: "Jailbreak",
    definition: "A prompt or interaction pattern that tries to push an AI model past its safety rules, policy boundaries, or refusal behavior.",
    origin: "Borrowed from older security and device-hacking language, then adopted by LLM users and security researchers for attempts to bypass model guardrails.",
    examples: ["The screenshot looked clever until you realized it was just another jailbreak prompt.", "Treat public jailbreaks as security signals, not party tricks for production agents."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Established AI security term; OWASP and MITRE ATLAS both track jailbreak-style attacks, while community usage often uses the word more loosely for guardrail bypass prompts.",
    sourceUrl: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    lastChecked: "2026-07-05",
    plainEnglish: "A jailbreak is an attempt to make an AI system do something its designers tried to prevent, usually by disguising or escalating the instruction inside a prompt.",
    relatedTerms: ["Prompt Injection", "System Prompt", "Alignment", "RLHF'd to Death", "Agentic", "Hallucination"],
    seoTitle: "Jailbreak Meaning in AI Security",
    seoDescription: "Jailbreak meaning in AI slang and security: prompts or tactics that try to bypass LLM safety rules, refusals, and model guardrails."
  },
  {
    word: "System Prompt",
    definition: "The hidden or high-priority instruction layer that tells an AI assistant what it is, what rules matter, and how to behave before the user starts typing.",
    origin: "Came from chat-model APIs and assistant products where messages have roles and different authority levels; builders turned it into shorthand for the model's backstage rulebook.",
    examples: ["The chatbot sounded weird because the system prompt was doing three jobs at once.", "A leaked system prompt is not the whole product, but it explains a lot of the behavior."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Builder term grounded in role-based model APIs and model-behavior specs; exact implementation differs by provider, so the entry describes common usage rather than one universal standard.",
    sourceUrl: "https://model-spec.openai.com/2025-09-12.html",
    lastChecked: "2026-07-05",
    plainEnglish: "A system prompt is the instruction layer the app sets before the conversation. It usually has more authority than ordinary user text.",
    relatedTerms: ["Prompt Injection", "Jailbreak", "Context Engineering", "Tool Calling", "Alignment", "Context Window"],
    seoTitle: "System Prompt Meaning in AI",
    seoDescription: "System prompt meaning in AI: the high-priority instruction layer behind chatbots, agents, model behavior, and prompt injection risks."
  },
  {
    word: "Reasoning Model",
    definition: "A model marketed or designed to spend extra compute on hard problems before answering, especially math, coding, planning, and multi-step analysis.",
    origin: "Became mainstream builder vocabulary after model providers started shipping dedicated reasoning models and controls for reasoning effort.",
    examples: ["Use a reasoning model for the migration plan, not for rewriting a button label.", "The reasoning model solved the puzzle and spent half the budget narrating its caution."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current model-provider and developer-platform term; official API docs describe reasoning models and controls such as reasoning effort, while capabilities and naming vary by provider.",
    sourceUrl: "https://platform.openai.com/docs/guides/reasoning",
    lastChecked: "2026-07-05",
    plainEnglish: "A reasoning model is tuned to work longer on problems that need multiple steps. It can be slower or costlier, but useful when the answer needs planning or verification.",
    relatedTerms: ["CoT", "Eval", "Context Window", "Tool Calling", "Hallucination", "Synthetic Data"],
    seoTitle: "Reasoning Model Meaning in AI",
    seoDescription: "Reasoning model meaning in AI slang and product docs: models that spend extra compute on multi-step tasks, coding, math, and planning."
  },
  {
    word: "Deep Research",
    definition: "The AI product mode that turns a chatbot into a slow, citation-hunting research assistant instead of a quick autocomplete with opinions.",
    origin: "Became mainstream after AI products started shipping dedicated research agents that search, read, synthesize, and return sourced reports rather than short chat answers.",
    examples: ["Use deep research for the market map, not for naming a button.", "The deep research report looked useful, but I still checked every citation before sending it to the client."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current AI product term grounded in official research-agent launches; usage varies by provider, so the entry describes the general product pattern rather than one universal feature.",
    sourceUrl: "https://openai.com/index/introducing-deep-research/",
    lastChecked: "2026-07-07",
    plainEnglish: "Deep research means asking an AI system to investigate a topic across sources and produce a more structured report. It is slower than a normal chat answer because the value is in retrieval, synthesis, and citations.",
    relatedTerms: ["Reasoning Model", "RAG", "Tool Calling", "Agentic", "Hallucination", "Context Engineering"],
    seoTitle: "Deep Research Meaning in AI",
    seoDescription: "Deep Research meaning in AI products: research-agent modes that search, synthesize sources, and produce cited reports instead of quick chat answers."
  },
  {
    word: "Shadow AI",
    definition: "Unauthorized AI use inside a company: employees pasting work into tools, installing assistants, or wiring model APIs around policy because the approved stack is too slow.",
    origin: "Adapted from 'shadow IT' as generative AI tools spread through workplaces faster than security, legal, and procurement teams could govern them.",
    examples: ["The official policy banned shadow AI, but half the team was summarizing sales calls in random browser extensions.", "Shadow AI is not always malicious; it is often a sign that the approved workflow is useless."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Enterprise AI governance term with roots in shadow IT; IBM and other security vendors use it for unsanctioned AI tools and workflows.",
    sourceUrl: "https://www.ibm.com/think/topics/shadow-ai",
    lastChecked: "2026-07-07",
    plainEnglish: "Shadow AI is AI work happening outside official company controls. It can create privacy, security, compliance, and quality risks even when employees are only trying to move faster.",
    relatedTerms: ["Tool Calling", "Prompt Injection", "Copilot", "Alignment", "Hallucination", "Agentic"],
    seoTitle: "Shadow AI Meaning: Unsanctioned AI at Work",
    seoDescription: "Shadow AI meaning in workplace and security slang: unauthorized AI tools, hidden chatbot use, and the governance risks behind unsanctioned AI workflows."
  },
  {
    word: "Frontier Model",
    definition: "A top-end AI model sitting near the edge of current capability, usually invoked when people want the conversation to sound like policy, safety, or trillion-token geopolitics.",
    origin: "Moved from AI policy and safety discussions into mainstream product and builder language as labs, regulators, and researchers started distinguishing frontier systems from smaller deployed models.",
    examples: ["The startup called its wrapper frontier AI because 'chatbot with a dashboard' did not raise enough money.", "Frontier model rules matter most when capability, access, and misuse risk all scale together."],
    aiGrade: 3,
    trend: "MID",
    sourceType: "paper",
    sourceNote: "Policy and safety term discussed in frontier AI regulation literature; exact thresholds shift as model capability improves.",
    sourceUrl: "https://arxiv.org/abs/2307.03718",
    lastChecked: "2026-07-07",
    plainEnglish: "A frontier model is a model near the current capability ceiling. The phrase is usually used when discussing powerful general models, safety duties, deployment controls, and regulation.",
    relatedTerms: ["Open-Weight AI", "Reasoning Model", "Alignment", "Eval", "Synthetic Data", "GPU Rich / GPU Poor"],
    seoTitle: "Frontier Model Meaning in AI",
    seoDescription: "Frontier model meaning in AI slang and policy: powerful models near the current capability edge, and why the term appears in safety and regulation debates."
  },
  {
    word: "Prompt Caching",
    definition: "The builder trick of reusing repeated prompt context so long instructions, schemas, examples, or documents do not get billed and processed from scratch every time.",
    origin: "Became everyday LLM API vocabulary as providers added caching for repeated prompt prefixes and developers started optimizing long-context apps around it.",
    examples: ["Prompt caching made the support agent cheap enough to keep the full policy manual in context.", "If every request starts with the same giant system prompt, check whether prompt caching is actually working."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current model-provider and developer-platform term; official API docs describe prompt caching as an optimization for repeated prompt prefixes, with provider-specific behavior and pricing.",
    sourceUrl: "https://platform.openai.com/docs/guides/prompt-caching",
    lastChecked: "2026-07-09",
    plainEnglish: "Prompt caching means the API can recognize reused context and process it more efficiently. It is useful for apps that send the same instructions, tools, or reference material across many requests.",
    relatedTerms: ["Speculative Decoding", "Context Window", "Context Engineering", "RAG", "System Prompt", "Tool Calling"],
    seoTitle: "Prompt Caching Meaning in AI Apps",
    seoDescription: "Prompt caching meaning in AI builder slang: how repeated prompt context can reduce latency or cost in long-context LLM apps."
  },
  {
    word: "Computer Use",
    definition: "The AI-agent feature where a model operates a graphical interface through screenshots, clicks, typing, and scrolling instead of only calling neat little APIs.",
    origin: "Moved into mainstream AI product language as model providers released computer-use capabilities for agents that need to work inside ordinary websites and desktop-style interfaces.",
    examples: ["Computer use is powerful until the agent confidently clicks the wrong billing button.", "Use tool calling for clean APIs and computer use for the messy app that only has a browser UI."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current AI agent product term grounded in official model-provider documentation; implementations differ, so the entry describes the general UI-operating pattern rather than one universal standard.",
    sourceUrl: "https://platform.openai.com/docs/guides/tools-computer-use",
    lastChecked: "2026-07-09",
    plainEnglish: "Computer use lets an AI system interact with software the way a person might: seeing the screen and choosing mouse or keyboard actions. It matters when a task has no clean API.",
    relatedTerms: ["GPT Live", "Agentic", "Tool Calling", "MCP", "Prompt Injection", "System Prompt"],
    seoTitle: "Computer Use Meaning in AI Agents",
    seoDescription: "Computer use meaning in AI: agents that can operate graphical interfaces with screenshots, clicks, typing, and scrolling."
  },
  {
    word: "LLM-as-a-Judge",
    definition: "Using one language model to grade, compare, or critique another model's output, which is handy until the judge starts sharing the same blind spots as the contestant.",
    origin: "Grew from evaluation research and benchmark practice as teams needed scalable ways to score open-ended answers that are hard to check with exact-match tests.",
    examples: ["The eval used LLM-as-a-judge for tone, then spot-checked the failures with humans.", "LLM-as-a-judge is not free truth; it still needs rubrics, calibration, and bias checks."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "Research and evaluation term covered in survey literature; useful as shorthand for model-based grading, but not a replacement for human review on high-stakes decisions.",
    sourceUrl: "https://arxiv.org/abs/2411.15594",
    lastChecked: "2026-07-09",
    plainEnglish: "LLM-as-a-judge means asking a model to evaluate answers instead of only generating them. It is common in AI evals because many good or bad answers cannot be scored with a simple string match.",
    relatedTerms: ["Eval", "Hallucination", "Reasoning Model", "Alignment", "Synthetic Data", "Model Collapse"],
    seoTitle: "LLM-as-a-Judge Meaning in AI Evals",
    seoDescription: "LLM-as-a-Judge meaning in AI evaluation: using language models to grade, compare, or critique model outputs, plus the reliability caveats."
  },
  {
    word: "GPT Live",
    definition: "The shorthand for live, full-duplex ChatGPT voice: an AI that can listen, speak, translate, and keep working while the conversation is still moving.",
    origin: "Picked up around the July 2026 GPT-Live/GPT-Live-1 coverage, when AI product chatter shifted from text chatbots toward always-on voice, turn-taking, and real-time assistant behavior.",
    examples: ["GPT Live sounds useful for translation, but I still do not want a meeting assistant interrupting every pause.", "The GPT Live demo made old push-to-talk voice mode feel like voicemail."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Media coverage describes GPT-Live-1 as a ChatGPT voice upgrade with more natural turn-taking and full-duplex behavior. GPT-5.6 anticipation is treated as surrounding community discussion, not a confirmed product fact.",
    sourceUrl: "https://www.theverge.com/ai-artificial-intelligence/962856/chatgpt-upgraded-voice-mode-gpt-live",
    lastChecked: "2026-07-09",
    plainEnglish: "GPT Live means the voice version of ChatGPT feels less like taking turns with a walkie-talkie. The assistant can handle pauses, acknowledgments, translation, and background work in a more continuous conversation.",
    relatedTerms: ["Computer Use", "Agentic", "Tool Calling", "Reasoning Model", "Copilot", "Prompt Injection"],
    seoTitle: "GPT Live Meaning: ChatGPT Voice and Live AI",
    seoDescription: "GPT Live meaning in AI product slang: live ChatGPT voice, full-duplex AI conversation, real-time translation, and how it differs from older voice mode."
  },
  {
    word: "LLM Burnout",
    definition: "The drained feeling after too many model bills, flaky answers, prompt rewrites, tool switches, and ROI debates make AI feel like another job instead of leverage.",
    origin: "Emerged as community shorthand for the fatigue side of heavy LLM use: not anti-AI, but tired of babysitting models, subscriptions, evals, and workflows that promised to save time.",
    examples: ["After three subscriptions, two broken agents, and a weekend of evals, I hit LLM burnout.", "LLM burnout is when the cheaper alternative is closing the chat tab and doing the task yourself."],
    aiGrade: 4,
    trend: "MID",
    sourceType: "community",
    sourceNote: "Community and editorial phrase anchored by broader evidence that frustrating LLM interactions can create emotional strain for software workers; no single clean origin is claimed.",
    sourceUrl: "https://arxiv.org/abs/2504.10050",
    lastChecked: "2026-07-09",
    plainEnglish: "LLM burnout is AI fatigue with a builder edge. It is the point where cost, context management, hallucinations, and tool churn make the AI workflow feel heavier than the original work.",
    relatedTerms: ["Hallucination", "Eval", "Prompt Caching", "LLM-as-a-Judge", "GPU Rich / GPU Poor", "Vibe Coding"],
    seoTitle: "LLM Burnout Meaning: AI Fatigue, Bills, and Tool Churn",
    seoDescription: "LLM burnout meaning in AI slang: fatigue from model bills, unreliable outputs, prompt babysitting, and doubts about whether AI workflows are worth the overhead."
  },
  {
    word: "Workslop",
    definition: "AI-generated workplace output that looks polished enough to pass along but lacks the judgment, context, or substance needed to actually move the work forward.",
    origin: "Popularized by a 2025 Harvard Business Review article from BetterUp and Stanford-linked researchers studying low-value AI output in the workplace.",
    examples: ["The deck was formatted beautifully, but every recommendation was workslop.", "Workslop saves the sender ten minutes and costs the reviewer two hours."],
    aiGrade: 5,
    trend: "HIGH",
    sourceType: "community",
    sourceNote: "Workplace AI slang with a stable HBR reference; the term is useful as a cultural label, not a precise productivity metric for every AI-assisted document.",
    sourceUrl: "https://hbr.org/2025/09/ai-generated-workslop-is-destroying-productivity",
    lastChecked: "2026-08-22",
    dateModified: "2026-08-22",
    plainEnglish: "Workslop is sloppy AI work dressed up as finished work. It usually shifts the hard thinking, checking, or rewriting onto someone else.",
    relatedTerms: ["Slop", "AI Content Disclosure", "LLM Burnout", "Shadow AI", "Hallucination", "Delve"],
    seoTitle: "Workslop Meaning: AI Slang for Low-Value Work Output",
    seoDescription: "Workslop meaning in AI slang: polished-looking AI-generated workplace output that lacks substance and creates cleanup work for other people.",
    extraSections: [
      {
        heading: "Why people say do not paste the AI",
        paragraphs: [
          "The complaint is not that a person used AI. It is that they copied a model's answer into Slack, email, a ticket, a document, or a code review without adding the context, judgment, source check, or decision the other person actually needed.",
          "That is why the phrase \"Don't paste the AI\" fits inside workslop rather than needing a separate glossary entry. It names the etiquette failure at the handoff boundary: the sender saves time, while the recipient has to read, verify, compress, and often redo the thinking."
        ]
      },
      {
        heading: "Workslop vs AI etiquette",
        paragraphs: [
          "AI etiquette is the broader set of workplace norms around transparency, consent, privacy, review, and tone when people use generative AI. Workslop is one common breach of that etiquette: raw or lightly skimmed AI output presented as if it were useful finished work.",
          "Disclosure can help, but a label alone does not fix weak work. \"I asked ChatGPT\" is still workslop if the message is long, generic, unsourced, or missing the author's actual recommendation."
        ]
      },
      {
        heading: "How to avoid sending workslop",
        bullets: [
          "Use AI as a drafting partner, then write the final answer in your own words.",
          "Cut the response down to the part that answers the actual question.",
          "Add the context only you have: trade-offs, decision, owner, caveat, or source trail.",
          "Say when the text is an unchecked AI draft, especially if you are asking someone to review it.",
          "Do not paste sensitive workplace data into a tool unless your organization's policy and account controls allow it."
        ]
      }
    ],
    faqItems: [
      {
        question: "Is workslop the same as using AI at work?",
        answer: "No. Workslop is not ordinary AI assistance. It is AI-assisted or AI-generated work that looks polished but lacks enough judgment, context, verification, or ownership to be useful to the next person."
      },
      {
        question: "Is pasting a ChatGPT answer into Slack always workslop?",
        answer: "Not always, but it often becomes workslop when the sender has not read, checked, shortened, or connected the answer to the actual workplace context."
      },
      {
        question: "Does disclosing AI use prevent workslop?",
        answer: "Disclosure helps set expectations, but it is not enough by itself. The sender still needs to verify facts, edit for the audience, and add their own judgment."
      }
    ],
    furtherReading: [
      {
        label: "Don't paste the AI, please",
        url: "https://dontpastetheai.com/"
      },
      {
        label: "Hacker News: Don't Paste the AI, please",
        url: "https://news.ycombinator.com/item?id=49371857"
      },
      {
        label: "Hacker News: Throwing AI-generated walls of text into conversations",
        url: "https://news.ycombinator.com/item?id=48219992"
      },
      {
        label: "HBR: AI-generated workslop is destroying productivity",
        url: "https://hbr.org/2025/09/ai-generated-workslop-is-destroying-productivity"
      }
    ]
  },
  {
    word: "Speculative Decoding",
    definition: "The LLM speed trick where a smaller draft model guesses upcoming tokens and a larger model checks them, like autocomplete with a quality inspector.",
    origin: "Moved from inference research into builder vocabulary as teams looked for ways to reduce latency in large language model apps without changing the final output distribution.",
    examples: ["Speculative decoding made the chatbot feel faster without switching to a smaller model.", "Latency went down after we tuned the draft model for speculative decoding."],
    aiGrade: 2,
    trend: "MID",
    sourceType: "paper",
    sourceNote: "Technical LLM inference term covered in survey and systems papers; slang value comes from builders using it as shorthand for draft-and-verify generation speedups.",
    sourceUrl: "https://arxiv.org/abs/2401.07851",
    lastChecked: "2026-07-11",
    plainEnglish: "Speculative decoding speeds up generation by letting a cheap model draft several tokens while the main model verifies them in batches. The goal is lower latency without accepting lower-quality guesses.",
    relatedTerms: ["Reasoning Model", "Prompt Caching", "GPU Rich / GPU Poor", "Context Window", "Eval", "Synthetic Data"],
    seoTitle: "Speculative Decoding Meaning in LLM Apps",
    seoDescription: "Speculative decoding meaning in AI builder slang: the draft-and-verify inference technique used to reduce LLM latency."
  },
  {
    word: "GEO",
    definition: "Generative Engine Optimization (GEO) is the emerging practice of improving how information is found, represented, or cited in answers produced by generative AI systems.",
    origin: "Researchers introduced the name and a formal optimization framework in the 2023 paper “GEO: Generative Engine Optimization,” later published at KDD 2024. Marketers, publishers, and communications teams have since adopted the acronym more broadly.",
    examples: ["The publisher treated clear sourcing and an accessible comparison table as GEO work, then measured whether answer engines cited the page.", "The team called the project GEO, but it kept ordinary SEO checks because the source pages still had to be crawlable and useful."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "The research paper gives GEO a real academic origin, but current industry usage is broader and sometimes marketing-heavy. There is no universal GEO standard or reliable recipe that guarantees inclusion in an AI answer.",
    sourceUrl: "https://arxiv.org/abs/2311.09735",
    lastChecked: "2026-07-23",
    dateModified: "2026-07-23",
    plainEnglish: "GEO is the label people use for work intended to make a source legible and useful to AI systems that synthesize answers. Depending on the speaker, that may include content quality, source clarity, technical discoverability, measurement of citations, or brand representation.",
    relatedTerms: ["AEO", "LLM Discoverability", "Google Zero", "AI Crawler", "RAG", "Context Engineering"],
    seoTitle: "GEO Meaning: Generative Engine Optimization Explained",
    seoDescription: "GEO means Generative Engine Optimization. Learn its research origin, how it differs from SEO and AEO, and why AI visibility is never guaranteed.",
    pageHeading: "What Is Generative Engine Optimization (GEO)?",
    extraSections: [
      {
        heading: "Why the term GEO appeared",
        paragraphs: [
          "Traditional search usually presents ranked links. Generative engines can instead combine information from several sources into one response, so visibility may mean being cited, quoted, summarized, or accurately represented rather than simply holding a ranking position.",
          "The original GEO paper studied ways to measure and improve source visibility in generated responses. The commercial use of GEO now covers a wider and less consistent set of practices, from technical discoverability to content structure and brand monitoring."
        ]
      },
      {
        heading: "How GEO is used in practice",
        bullets: [
          "Making important information available in crawlable, understandable text.",
          "Supporting factual claims with clear primary sources and useful context.",
          "Publishing original definitions, data, comparisons, or examples that add information instead of repeating a generic summary.",
          "Checking how different answer systems cite or describe a source while accounting for model and platform changes.",
          "Keeping ordinary technical SEO, accessibility, and people-first quality work in place."
        ]
      },
      {
        heading: "GEO versus SEO",
        paragraphs: [
          "SEO usually describes work intended to improve discovery and ranking in conventional search results. GEO focuses on visibility or representation inside generated answers. The outputs differ, but the foundations overlap: an inaccessible, untrustworthy, or thin page is not rescued by calling the work GEO.",
          "GEO does not replace SEO. Google, for example, says its AI search features use the same foundational SEO practices and do not require special AI files or dedicated schema. Eligibility, indexing, citation, and traffic are still not guaranteed."
        ]
      },
      {
        heading: "GEO versus AEO",
        paragraphs: [
          "AEO, or Answer Engine Optimization, usually emphasizes making information suitable for direct answers across search features, voice assistants, and AI systems. GEO explicitly names generative systems and often includes broader questions of source visibility, citation, and brand representation.",
          "That distinction is useful but not standardized. Many practitioners use AEO, GEO, AI SEO, and related labels for overlapping work, so the speaker's definition matters more than the acronym alone."
        ]
      },
      {
        heading: "Where AI referral traffic fits",
        paragraphs: [
          "AI referral traffic is a measurement outcome, not a synonym for GEO. It means visits that arrive after someone clicks a link from an AI assistant or answer surface. A source can appear in an answer without receiving a click, and referral analytics may not capture every AI-assisted visit.",
          "A responsible GEO review separates citations, mentions, referral sessions, engagement, and business outcomes instead of treating one traffic spike as proof that a tactic worked."
        ]
      },
      {
        heading: "Common misconceptions",
        bullets: [
          "GEO is not a guaranteed way to make ChatGPT or another system recommend a brand.",
          "Adding FAQ schema, an llms.txt file, or more keywords does not create automatic inclusion.",
          "The original research results do not prove that every technique works across current commercial systems.",
          "A citation is not the same as a click, endorsement, or conversion.",
          "GEO has a research origin, but much of today's surrounding advice is still vendor marketing."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does GEO stand for in AI search?",
        answer: "GEO stands for Generative Engine Optimization, an emerging practice concerned with how sources are found, represented, or cited in generative AI answers."
      },
      {
        question: "Who coined Generative Engine Optimization?",
        answer: "The name and formal framework were introduced in the 2023 research paper “GEO: Generative Engine Optimization,” which was later published at KDD 2024."
      },
      {
        question: "Is GEO the same as SEO?",
        answer: "No. SEO focuses on discovery and rankings in search results, while GEO focuses on representation in generated answers. They overlap heavily, and GEO still depends on many SEO and content-quality foundations."
      },
      {
        question: "Is GEO the same as AEO?",
        answer: "Not exactly, although industry usage overlaps. AEO usually emphasizes direct answers across answer systems; GEO explicitly focuses on generative engines and may include broader citation and representation goals."
      },
      {
        question: "Can GEO guarantee an AI citation or recommendation?",
        answer: "No. Generative systems, retrieval sources, rankings, and response formats change, and no content technique guarantees a citation, mention, recommendation, or click."
      }
    ],
    furtherReading: [
      {
        label: "Research paper: GEO: Generative Engine Optimization",
        url: "https://arxiv.org/abs/2311.09735"
      },
      {
        label: "ACM Digital Library: GEO at KDD 2024",
        url: "https://dl.acm.org/doi/10.1145/3637528.3671900"
      },
      {
        label: "Google Search Central: AI features and your website",
        url: "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        label: "Cambridge Dictionary: Generative engine optimization",
        url: "https://dictionary.cambridge.org/dictionary/english/generative-engine-optimization"
      }
    ]
  },
  {
    word: "AEO",
    definition: "Answer Engine Optimization (AEO) is the emerging practice of making information easy for search features, voice assistants, and AI systems to use when they produce direct answers.",
    origin: "The label grew from search marketing around featured snippets, knowledge panels, and voice assistants, then broadened as ChatGPT, AI Overviews, and other generative answer systems became common.",
    examples: ["The support team used AEO as shorthand for publishing one clear answer followed by evidence and limitations.", "They measured AEO with citations and referral sessions, but did not claim the rewrite caused every increase."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "AEO has stable industry usage but no single standards-body definition. Current sources use it for overlapping mixes of classic answer boxes, voice results, and generative AI answers, so this entry preserves that ambiguity.",
    sourceUrl: "https://arxiv.org/abs/2606.04362",
    lastChecked: "2026-07-23",
    dateModified: "2026-07-23",
    plainEnglish: "AEO is a name for presenting accurate, well-supported information so an answer system can understand and use it directly. It is an optimization goal, not a special markup or a promise that an assistant will quote you.",
    relatedTerms: ["GEO", "LLM Discoverability", "Google Zero", "AI Crawler", "RAG", "Context Engineering"],
    seoTitle: "AEO Meaning: Answer Engine Optimization Explained",
    seoDescription: "AEO means Answer Engine Optimization. Learn how the term relates to SEO and GEO, where definitions overlap, and why direct-answer visibility is not guaranteed.",
    pageHeading: "What Is Answer Engine Optimization (AEO)?",
    extraSections: [
      {
        heading: "Why the term AEO appeared",
        paragraphs: [
          "Search products increasingly answer questions on the results page through featured snippets, knowledge features, voice responses, and generated summaries. AEO names the effort to make a source useful in those direct-answer settings.",
          "As generative AI became part of search and standalone assistants, many marketers expanded AEO to include citations and mentions in ChatGPT, Perplexity, Google AI features, and similar systems."
        ]
      },
      {
        heading: "How AEO is used in practice",
        bullets: [
          "Answering a real question clearly before adding nuance and supporting detail.",
          "Using descriptive headings and readable text that people and machines can navigate.",
          "Backing claims with primary evidence, dates, definitions, and appropriate limitations.",
          "Keeping pages crawlable, internally linked, accessible, and useful outside an answer snippet.",
          "Measuring citations, mentions, referrals, and user outcomes separately."
        ]
      },
      {
        heading: "AEO versus SEO",
        paragraphs: [
          "SEO is usually measured through search visibility, rankings, impressions, and clicks. AEO focuses on whether an answer system can use or cite the information in a direct response. A page can support both goals, and answer systems often depend on the same crawlability, indexing, authority, and people-first content foundations.",
          "There is no universal AEO switch. Google says no special optimization, AI file, or schema is required for its AI search features, and meeting its requirements does not guarantee indexing or inclusion."
        ]
      },
      {
        heading: "AEO versus GEO",
        paragraphs: [
          "AEO is the broader historical label when the target includes featured snippets, voice assistants, or any system that returns a direct answer. GEO specifically names generative engines and often emphasizes visibility inside synthesized responses.",
          "In current marketing language, the two are frequently used as synonyms. Treat any neat boundary as an editorial convention, not an agreed technical standard."
        ]
      },
      {
        heading: "AI referral traffic is an outcome, not the definition",
        paragraphs: [
          "When someone clicks a cited link from an answer system, the visit may appear as AI referral traffic. That is one measurable outcome of answer visibility, but an answer can mention a source without sending a click, and analytics attribution can be incomplete.",
          "A 2026 field study found that platform-wide ChatGPT growth explained much of a site's raw referral increase and described the measured AEO effect as suggestive rather than conclusive. That is a useful warning against turning correlation into a guaranteed playbook."
        ]
      },
      {
        heading: "Common misconceptions",
        bullets: [
          "AEO is not a standards-defined replacement for SEO.",
          "Short answers and structured data do not guarantee selection by an answer engine.",
          "A mention, citation, click, and conversion are different outcomes.",
          "Public growth case studies may mix optimization effects with growth of the underlying AI platform.",
          "Clear writing helps readers even when no answer engine uses the page."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does AEO stand for?",
        answer: "AEO stands for Answer Engine Optimization, the emerging practice of making information useful to systems that return direct answers."
      },
      {
        question: "Is AEO only for generative AI?",
        answer: "No. The term has also been used for featured snippets, knowledge features, and voice assistants, although current usage often includes generative AI answers."
      },
      {
        question: "What is the difference between AEO and GEO?",
        answer: "AEO usually covers direct-answer systems broadly, while GEO explicitly focuses on generative engines. In practice, many sources use the labels for overlapping work."
      },
      {
        question: "Does AEO replace SEO?",
        answer: "No. Answer systems still depend on discoverable, accessible, trustworthy information, so many SEO and content-quality fundamentals remain relevant."
      },
      {
        question: "Can AEO guarantee that ChatGPT or Google cites a page?",
        answer: "No. AEO describes an optimization goal; it cannot guarantee a citation, mention, ranking, referral visit, or conversion."
      }
    ],
    furtherReading: [
      {
        label: "Research: A log-based study of AEO and ChatGPT referral traffic",
        url: "https://arxiv.org/abs/2606.04362"
      },
      {
        label: "Google Search Central: AI features and your website",
        url: "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        label: "Ahrefs: Answer Engine Optimization",
        url: "https://ahrefs.com/blog/answer-engine-optimization/"
      }
    ]
  },
  {
    word: "ChatGPT Ads",
    definition: "ChatGPT Ads are clearly labeled paid placements that OpenAI delivers separately from ChatGPT's answers through its advertising platform.",
    origin: "OpenAI began testing ads in ChatGPT in February 2026 and expanded advertiser access through partners and a beta self-serve Ads Manager in May 2026.",
    examples: ["The retailer bought ChatGPT Ads through Ads Manager, while its GEO work remained an unpaid visibility effort.", "The ad appeared below the conversation as a labeled placement rather than inside ChatGPT's answer."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "ChatGPT Ads is now an official OpenAI product term, not a prediction. Availability, eligible users, formats, policies, bidding guidance, and beta features remain changeable and should be checked in current OpenAI documentation.",
    sourceUrl: "https://ads.openai.com/",
    lastChecked: "2026-07-23",
    dateModified: "2026-07-23",
    plainEnglish: "These are advertisements shown in ChatGPT. They are paid, labeled, and kept distinct from the assistant's response. They are not organic recommendations and do not let an advertiser buy or alter an answer.",
    relatedTerms: ["GEO", "AEO", "AI Content Disclosure", "Google Zero", "AI Crawler", "Copilot"],
    seoTitle: "What Are ChatGPT Ads? Official Product Meaning",
    seoDescription: "ChatGPT Ads are paid placements delivered separately from answers. Learn what OpenAI officially confirms about formats, buying, pricing, and availability.",
    pageHeading: "What Are ChatGPT Ads?",
    extraSections: [
      {
        heading: "Why the term is now a stable product label",
        paragraphs: [
          "ChatGPT advertising moved beyond leaks and predictions in 2026. OpenAI now operates an official advertising site, publishes advertiser documentation and policies, and provides access through partners and a beta self-serve Ads Manager.",
          "The product is real, but it is still evolving. Statements about who can buy or see ads, supported countries, formats, policies, and campaign tools need a date and an official source."
        ]
      },
      {
        heading: "What OpenAI currently confirms",
        bullets: [
          "Ads are clearly labeled and kept separate from ChatGPT's answers.",
          "Advertisers can create campaigns, supply creative and landing pages, set budgets and bids, and review performance in Ads Manager.",
          "OpenAI supports impression-based and click-based buying options.",
          "Ad delivery can use the intent and context of the current conversation, while OpenAI says conversations remain private from advertisers.",
          "Availability and eligibility vary by plan, age, region, advertiser, and policy category."
        ]
      },
      {
        heading: "ChatGPT Ads versus GEO or AEO",
        paragraphs: [
          "ChatGPT Ads are paid media. GEO and AEO describe attempts to improve unpaid visibility or usefulness inside generated and direct answers. Buying an ad does not buy a citation, recommendation, or change to the assistant's answer.",
          "The distinction matters because an ad impression, an organic mention, a cited source, and referral traffic are separate events with different measurement and disclosure."
        ]
      },
      {
        heading: "How ChatGPT ads pricing works",
        paragraphs: [
          "OpenAI currently documents CPM buying for impressions and CPC buying for clicks, with maximum bids set at the ad-group level and a relevance-weighted auction. That describes the pricing mechanism, not one universal public price for every advertiser or conversation.",
          "Bid guidance, auction conditions, account thresholds, currency, and actual costs can change during the beta. This entry therefore does not publish a fixed “ChatGPT ads price” or repeat speculative rates from older reporting."
        ]
      },
      {
        heading: "Common misconceptions",
        bullets: [
          "ChatGPT Ads are not sponsored answers and do not let advertisers edit ChatGPT's response.",
          "An advertiser account does not guarantee delivery in a particular conversation.",
          "A CPM or CPC buying model is not the same as a fixed public rate card.",
          "Availability in one country, plan, or account does not imply global availability.",
          "Screenshots, leaked code, and agency claims are not substitutes for current OpenAI documentation."
        ]
      }
    ],
    faqItems: [
      {
        question: "Are ChatGPT Ads officially available?",
        answer: "Yes. OpenAI operates an official ads site and beta Ads Manager, but advertiser and user availability continues to vary and expand."
      },
      {
        question: "Do ChatGPT Ads influence ChatGPT's answers?",
        answer: "OpenAI says no. Ads are clearly labeled and separate from answers, and advertisers do not buy control over the assistant's response."
      },
      {
        question: "How are ChatGPT Ads priced?",
        answer: "OpenAI currently supports CPM buying for impressions and CPC buying for clicks through an auction. There is no single fixed price that applies to every campaign."
      },
      {
        question: "Who sees ads in ChatGPT?",
        answer: "Eligibility varies by plan, age, region, and current testing rules. OpenAI's current help documentation is the authoritative source because those conditions may change."
      },
      {
        question: "Are ChatGPT Ads the same as GEO or AEO?",
        answer: "No. ChatGPT Ads are paid placements; GEO and AEO concern unpaid visibility or usefulness in generative and direct answers."
      }
    ],
    furtherReading: [
      {
        label: "OpenAI Ads: Advertise in ChatGPT",
        url: "https://ads.openai.com/"
      },
      {
        label: "OpenAI Help Center: Ads in ChatGPT",
        url: "https://help.openai.com/en/articles/20001047-ads-in-chatgpt"
      },
      {
        label: "OpenAI Help Center: Ads in ChatGPT — The Basics",
        url: "https://help.openai.com/en/articles/20001207-ads-in-chatgpt-the-basics"
      },
      {
        label: "OpenAI: New ways to buy ChatGPT ads",
        url: "https://openai.com/index/new-ways-to-buy-chatgpt-ads/"
      },
      {
        label: "OpenAI: Ad policies",
        url: "https://openai.com/policies/ad-policies/"
      }
    ]
  },
  {
    word: "Claude Opus 5",
    definition: "Claude Opus 5 is Anthropic's Opus-class Claude model released on July 24, 2026, used for complex agentic coding, enterprise work, and other high-difficulty AI tasks.",
    origin: "Anthropic announced Claude Opus 5 on July 24, 2026. The name entered industry discussion immediately because teams comparing Claude model versions had to distinguish the new Opus-class model from Claude the product, older Opus releases, and other frontier models.",
    examples: ["We are testing Claude Opus 5 for the gnarly migration, but keeping Sonnet for cheaper everyday drafting.", "When someone says Opus 5 in this thread, they mean the model, not the Claude subscription plan."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Official Anthropic product term. Pricing, availability, safeguards, and model IDs are dynamic product facts, so this entry uses Anthropic's July 24, 2026 announcement and current Claude Platform documentation as the baseline.",
    sourceUrl: "https://www.anthropic.com/news/claude-opus-5",
    lastChecked: "2026-07-26",
    dateModified: "2026-07-26",
    plainEnglish: "Claude Opus 5 is the model name people use when they are talking about Anthropic's high-capability Opus tier in the Claude family. It is not a separate Claude app plan, not a pricing calculator, and not proof that one model wins every possible benchmark.",
    relatedTerms: ["Claude Mythos 5.1", "Frontier Model", "Reasoning Model", "Agentic", "Context Engineering", "Tool Calling"],
    seoTitle: "What Is Claude Opus 5? Anthropic's Opus Model Explained",
    seoDescription: "What is Claude Opus 5? A plain-English explanation of Anthropic's Opus-class model, release date, API availability, pricing context, and naming.",
    pageHeading: "What Is Claude Opus 5?",
    extraSections: [
      {
        heading: "Why the name is being discussed",
        paragraphs: [
          "New model releases create migration questions: whether a team should move from an older Opus model, which model ID belongs in an API call, and whether the price-performance tradeoff fits the workload.",
          "Searches around Claude Opus 5 often include pricing, API, coding, comparison, and availability intent. Those are reasonable questions, but the useful definition starts with the name: Claude is the product and model family, Opus is the higher-capability model class, and 5 is the current generation label."
        ]
      },
      {
        heading: "Opus, Sonnet, Haiku, Fable, and Mythos",
        paragraphs: [
          "Anthropic uses model-family names to signal different positions in the Claude lineup. Opus 5 is described in current Claude Platform documentation as suited for complex agentic coding and enterprise work. Sonnet 5 is positioned as a faster speed-and-intelligence balance, while Haiku 4.5 is the fastest listed model with near-frontier intelligence.",
          "Fable 5 and Mythos 5 sit above Opus in Anthropic's current model hierarchy. Fable is generally available, while Mythos is limited availability. That naming tells you product positioning, not a public map of internal architecture."
        ]
      },
      {
        heading: "Claude Opus 5 versus Opus 4.8",
        paragraphs: [
          "Anthropic says Opus 5 provides improved performance for the same base API price as Opus 4.8 and highlights gains in coding, knowledge work, scientific research, visual outputs, alignment, and cost-effectiveness. The company also says Opus 5 remains behind Mythos 5 on some risky dual-use areas such as offensive cybersecurity.",
          "That does not mean Opus 5 is automatically better for every prompt, product, latency target, budget, or safety policy. Comparisons depend on the task, effort setting, version, harness, refusal behavior, and cost model."
        ]
      },
      {
        heading: "Pricing and availability",
        paragraphs: [
          "Last checked: 2026-07-26. Anthropic's launch page and Claude Platform documentation list Claude Opus 5 at $5 per million input tokens and $25 per million output tokens. The documented Claude API ID is claude-opus-5.",
          "Anthropic says Opus 5 is available on Claude surfaces including Claude.ai, Claude Code, Claude Cowork, and the Claude Platform. Current documentation also lists availability through the Claude API, Amazon Bedrock, Claude Platform on AWS, Google Cloud, and Microsoft Foundry. Availability can vary by account, region, platform, and policy setting, so Anthropic's docs remain the source of truth."
        ]
      },
      {
        heading: "Common usage",
        bullets: [
          "Claude Opus 5 usually means the specific Anthropic model.",
          "Opus 5 is a shorter informal form of the same model name.",
          "Claude Opus can mean the Opus model class generally, so add the version number when precision matters.",
          "Claude 5 is looser and can be ambiguous because Anthropic has multiple Claude 5-era model names."
        ]
      }
    ],
    faqItems: [
      {
        question: "Is Claude Opus 5 a new model?",
        answer: "Yes. Anthropic officially announced Claude Opus 5 on July 24, 2026."
      },
      {
        question: "Is Claude Opus 5 the same as Claude 5?",
        answer: "Not exactly. Claude Opus 5 is a specific Opus-class model. Claude 5 is an informal phrase that may refer broadly to the Claude 5 generation and can be ambiguous."
      },
      {
        question: "Is Claude Opus 5 available through the API?",
        answer: "Yes. Anthropic's current Claude Platform documentation lists the Claude API ID as claude-opus-5."
      },
      {
        question: "Is Opus 5 replacing Opus 4.8?",
        answer: "It is the newer Opus model for many current uses, but replacement depends on the surface, account, migration plan, safeguards, and any provider deprecation schedule."
      },
      {
        question: "Is Claude Opus 5 better than GPT-5?",
        answer: "There is no single neutral answer for all work. Results depend on the task, model version, evaluation method, cost, latency, tool setup, and safety behavior, so treat absolute winner claims skeptically."
      }
    ],
    furtherReading: [
      {
        label: "AI Slang: Best Anthropic Model by Task",
        url: "/articles/best-anthropic-model-by-task"
      },
      {
        label: "Anthropic: Introducing Claude Opus 5",
        url: "https://www.anthropic.com/news/claude-opus-5"
      },
      {
        label: "Claude Platform Docs: Models overview",
        url: "https://platform.claude.com/docs/en/about-claude/models/overview"
      },
      {
        label: "Claude Platform Docs: Pricing",
        url: "https://platform.claude.com/docs/en/about-claude/pricing"
      }
    ]
  },
  {
    word: "Claude Mythos 5.1",
    definition: "Claude Mythos 5.1 is Anthropic's trusted-access configuration of the same underlying model as Claude Fable 5.1, with more permissive safeguards for vetted cybersecurity and life sciences work.",
    origin: "Anthropic introduced Claude Fable 5.1 and Claude Mythos 5.1 together in September 2026. The Mythos name distinguishes the restricted-access configuration from the generally available Fable 5.1 configuration of the same model.",
    examples: ["Our security team cannot select Mythos 5.1 from a public model list; access depends on Anthropic's verification programs.", "Mythos 5.1 and Fable 5.1 share a model, but the safeguards and access paths are different."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Official Anthropic product term. Anthropic's announcement and system card describe Mythos 5.1 as the same model as Fable 5.1 with more permissive safeguards, while direct access is limited to vetted users. Program eligibility, geographic availability, and access timing can change.",
    sourceUrl: "https://www.anthropic.com/claude-fable-and-mythos-5-1",
    lastChecked: "2026-09-02",
    dateModified: "2026-09-02",
    plainEnglish: "Mythos 5.1 is not a generally available upgrade button for Claude. It is the restricted version of the Fable 5.1 model for approved cyberdefense and life sciences work where Anthropic permits fewer domain-specific restrictions.",
    relatedTerms: ["Claude Opus 5", "Frontier Model", "Constitutional AI", "Alignment", "Agentic", "Reward Hacking"],
    seoTitle: "What Is Claude Mythos 5.1? Access and Safeguards",
    seoDescription: "Claude Mythos 5.1 explained: how it relates to Fable 5.1, why access is restricted, and what Anthropic's trusted access programs cover.",
    pageHeading: "What Is Claude Mythos 5.1?",
    extraSections: [
      {
        heading: "Mythos 5.1 versus Fable 5.1",
        paragraphs: [
          "Anthropic says Claude Mythos 5.1 is the same underlying model as Claude Fable 5.1. Its system card says the two configurations share identical model weights.",
          "The difference is the safeguard layer and who can use it. Fable 5.1 is generally available with added restrictions for high-risk dual-use biology and cybersecurity tasks. Mythos 5.1 relaxes certain domain-specific safeguards for vetted work while keeping other safeguards in place."
        ]
      },
      {
        heading: "Trusted access for Claude Mythos 5.1",
        paragraphs: [
          "Direct access is currently limited to vetted individuals and organizations through Anthropic's trusted access programs. Anthropic says the Life Sciences Verification Program has enrolled its first participants and is intended to expand to a broader life sciences community.",
          "Anthropic's Cyber Verification Program already offers some Opus- and Sonnet-class models with reduced cyber safeguards for defensive security work. The September announcement says Mythos-class access will be added in the near future, so applicants should not treat that future access as already available."
        ]
      },
      {
        heading: "Availability, pricing, and model IDs",
        paragraphs: [
          "Last checked: 2026-09-02. Anthropic says Mythos 5.1 is currently available only to a set of vetted US organizations and that it is working to expand access. This is not the same availability as Fable 5.1 across Claude products, cloud platforms, and the Claude API.",
          "The announcement publishes the API ID claude-fable-5-1 and token pricing for Fable 5.1, but it does not publish a general-purpose Mythos 5.1 API ID or public token price. Do not infer either from the product name; verified participants should follow the access documentation Anthropic provides to them."
        ]
      },
      {
        heading: "Claude Security and direct Mythos access are different",
        paragraphs: [
          "Anthropic says Claude Security, its product for scanning codebases for vulnerabilities and suggesting patches for human review, is powered by Claude Mythos 5.1 and is available to Claude Enterprise customers.",
          "Using a product powered by Mythos 5.1 does not mean the customer has direct access to the underlying Mythos configuration. Anthropic's system card keeps those two access paths distinct."
        ]
      },
      {
        heading: "How to read Anthropic's capability claims",
        paragraphs: [
          "Anthropic reports strong results for Mythos 5.1 in cybersecurity and scientific research, including evaluations run with safeguards disabled or specialized tools available. Those conditions matter when interpreting the numbers.",
          "A vendor benchmark or research demonstration does not establish that Mythos 5.1 is the best choice for every task. Access controls, safeguards, tools, evaluation setup, cost, and the user's own acceptance tests still affect the result."
        ]
      }
    ],
    faqItems: [
      {
        question: "Is Claude Mythos 5.1 available to everyone?",
        answer: "No. Anthropic says direct access is limited to vetted individuals and organizations through trusted access programs and is currently available only to a set of US organizations."
      },
      {
        question: "Is Claude Mythos 5.1 a different model from Fable 5.1?",
        answer: "Anthropic says they are the same underlying model and share identical model weights. The configurations differ in the safeguards applied and in who can access them."
      },
      {
        question: "How do people get access to Claude Mythos 5.1?",
        answer: "Anthropic describes Life Sciences and Cyber Verification Programs for vetted work. Life sciences enrollment has begun for initial participants, while Mythos-class access through the cyber program was described as coming in the near future."
      },
      {
        question: "Does Claude Mythos 5.1 have a public API model ID?",
        answer: "Anthropic's September announcement publishes an API ID for Fable 5.1 but not a general-purpose Mythos 5.1 model ID. Do not invent one from the product name."
      },
      {
        question: "Can Claude Enterprise customers use Mythos 5.1?",
        answer: "Anthropic says Claude Security is powered by Mythos 5.1 and is available to Claude Enterprise customers. That product access is distinct from direct access to the Mythos configuration through a trusted access program."
      }
    ],
    furtherReading: [
      {
        label: "AI Slang: Claude Opus 5",
        url: "/terms/claude-opus-5"
      },
      {
        label: "Anthropic: Claude Fable 5.1 and Claude Mythos 5.1",
        url: "https://www.anthropic.com/claude-fable-and-mythos-5-1"
      },
      {
        label: "Anthropic: Fable 5.1 and Mythos 5.1 system card",
        url: "https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card"
      }
    ]
  },
  {
    word: "GPT-5.6 Sol",
    definition: "GPT-5.6 Sol is the flagship capability tier in OpenAI's GPT-5.6 model family, intended for complex reasoning, coding, professional work, and long-running tool-using workflows.",
    origin: "OpenAI previewed GPT-5.6 Sol on June 26, 2026, then made the GPT-5.6 family generally available on July 9, 2026. Sol introduced the flagship tier in a naming system where the number marks the generation and Sol, Terra, and Luna mark durable capability tiers.",
    examples: ["Use GPT-5.6 Sol for the migration plan, but route routine classification to Luna.", "The API request used gpt-5.6-sol at medium effort rather than treating Sol as a ChatGPT subscription."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Official OpenAI model term. API prices, promotional periods, product availability, model aliases, reasoning modes, and credit rules are dynamic, so this entry separates the current model-page facts from launch pricing and subscription access.",
    sourceUrl: "https://developers.openai.com/api/docs/models/gpt-5.6-sol",
    lastChecked: "2026-08-25",
    dateModified: "2026-08-25",
    plainEnglish: "Sol is OpenAI's name for the high-capability GPT-5.6 tier. It is a model choice, not a ChatGPT plan, and its API token bill is separate from included subscription usage or product credits.",
    relatedTerms: ["Frontier Model", "Reasoning Model", "Model Router", "Computer Use", "Tool Calling", "Agentic"],
    seoTitle: "What Is GPT-5.6 Sol? Pricing, Release Date, and Models",
    seoDescription: "GPT-5.6 Sol explained: current API pricing, release timeline, Sol vs Terra vs Luna, model aliases, long-context costs, and when to use it.",
    pageHeading: "What Is GPT-5.6 Sol?",
    extraSections: [
      {
        heading: "What Sol means in GPT-5.6",
        paragraphs: [
          "OpenAI describes Sol as the flagship capability tier in the GPT-5.6 family. Terra is the balanced lower-cost tier, while Luna is the fastest and most affordable tier for high-volume work.",
          "The generation number and tier name serve different jobs: 5.6 identifies the generation, while Sol, Terra, and Luna are capability tiers that can advance on their own cadence. In the API, the `gpt-5.6` alias routes to `gpt-5.6-sol`."
        ]
      },
      {
        heading: "Preview, general availability, and price changes",
        bullets: [
          "June 26, 2026: OpenAI began a limited preview of Sol, Terra, and Luna.",
          "July 9, 2026: the GPT-5.6 family became generally available across ChatGPT, Codex, and the OpenAI API.",
          "July 30, 2026: OpenAI reduced Terra and Luna API prices.",
          "August 21, 2026: OpenAI introduced a temporary GPT-5.6 Sol API and eligible credit-price reduction."
        ]
      },
      {
        heading: "Current GPT-5.6 Sol API pricing",
        paragraphs: [
          "Last checked on August 25, 2026: OpenAI's model page lists $4 per million input tokens, $0.40 per million cached input tokens, and $20 per million output tokens for GPT-5.6 Sol.",
          "OpenAI says this promotional pricing is available at least through November 21, 2026. The launch article still contains the earlier $5 input and $30 output figures in its body, so the current model page should be checked before quoting a price."
        ]
      },
      {
        heading: "Long context and cache charges",
        bullets: [
          "The documented context window is 1,050,000 tokens, with up to 128,000 output tokens.",
          "Prompts with more than 272K input tokens are billed at 2x the input rate and 1.5x the output rate for the full request.",
          "Cache reads use the cached-input rate; explicit cache writes are billed at 1.25x the uncached input rate.",
          "Tool-specific charges, Batch, Flex, Priority or Fast processing, regional processing, and partner platforms can follow different rules."
        ]
      },
      {
        heading: "Sol vs Terra vs Luna",
        paragraphs: [
          "Use Sol when the cost of a weak answer is high: complex repository work, difficult reasoning, professional analysis, research, or long-running tool coordination. Use Terra when you want a stronger price-performance balance, and Luna for high-volume work where latency and cost matter most.",
          "Model choice and reasoning effort are separate controls. GPT-5.6 supports none, low, medium, high, xhigh, and max reasoning effort. A lower-priced tier or lower effort can be the better production choice if it passes the same representative evals."
        ]
      },
      {
        heading: "API pricing is not a ChatGPT subscription price",
        paragraphs: [
          "Per-token API pricing does not tell you the monthly cost of ChatGPT Plus, Pro, Business, or Enterprise. Included usage, message limits, token-based enterprise billing, product credits, and API usage are separate meters.",
          "Sol Pro and ultra can also describe higher-compute product or reasoning modes. They should not be invented as separate API model slugs when current OpenAI guidance says to keep the selected GPT-5.6 model and configure the supported reasoning mode or effort."
        ]
      }
    ],
    faqItems: [
      {
        question: "Is GPT-5.6 Sol the same as GPT-5.6?",
        answer: "The GPT-5.6 name can refer to the whole Sol, Terra, and Luna family. In the API, OpenAI says the gpt-5.6 alias currently routes to the flagship gpt-5.6-sol model."
      },
      {
        question: "How much does GPT-5.6 Sol cost?",
        answer: "As checked on August 25, 2026, OpenAI lists promotional API pricing of $4 per million input tokens, $0.40 per million cached input tokens, and $20 per million output tokens, available at least through November 21, 2026."
      },
      {
        question: "When was GPT-5.6 Sol released?",
        answer: "OpenAI began a limited preview on June 26, 2026 and announced general availability for the GPT-5.6 family on July 9, 2026."
      },
      {
        question: "Should I use Sol, Terra, or Luna?",
        answer: "Use Sol for the hardest quality-first work, Terra for a balance of capability and cost, and Luna for cost-sensitive, high-volume workloads. Confirm the choice with representative tasks and total cost per successful result."
      },
      {
        question: "Does the GPT-5.6 Sol API price include ChatGPT access?",
        answer: "No. API token charges are separate from ChatGPT subscriptions, included usage, message limits, enterprise token billing, and product credit systems."
      }
    ],
    furtherReading: [
      {
        label: "OpenAI API: GPT-5.6 Sol model",
        url: "https://developers.openai.com/api/docs/models/gpt-5.6-sol"
      },
      {
        label: "OpenAI API: Models overview",
        url: "https://developers.openai.com/api/docs/models"
      },
      {
        label: "OpenAI: GPT-5.6 general availability",
        url: "https://openai.com/index/gpt-5-6/"
      },
      {
        label: "OpenAI: GPT-5.6 Sol preview",
        url: "https://openai.com/index/previewing-gpt-5-6-sol/"
      },
      {
        label: "OpenAI API: Pricing",
        url: "https://platform.openai.com/pricing"
      }
    ]
  },
  {
    word: "LLM Discoverability",
    definition: "LLM discoverability is the industry phrase for whether a website, brand, product, or piece of content can be found, understood, and possibly cited by large language models and AI search systems.",
    origin: "The phrase grew out of overlapping SEO, GEO, AEO, AI visibility, and ChatGPT citation discussions as companies started asking whether answer systems could see and represent their public information.",
    examples: ["The founder framed the problem as LLM discoverability: do AI assistants even know the product exists?", "The content team improved crawlable documentation, but did not promise that LLM discoverability would turn into ChatGPT citations."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Industry usage, not a standards-body term. Different practitioners use LLM discoverability broadly, so this entry keeps a firm boundary between crawlability, indexing, model training data, retrieval, citations, and recommendations.",
    sourceUrl: "https://help.openai.com/en/articles/9237897-chatgpt-search",
    lastChecked: "2026-07-26",
    dateModified: "2026-07-26",
    plainEnglish: "LLM discoverability asks whether an AI system can find and make sense of your information. It does not mean the system will quote you, rank you, recommend you, or send traffic.",
    relatedTerms: ["GEO", "AEO", "AI Crawler", "Google Zero", "RAG", "Context Engineering"],
    seoTitle: "What Is LLM Discoverability?",
    seoDescription: "LLM discoverability meaning: how brands and pages may be found, understood, or cited by AI search and answer systems without guaranteed inclusion.",
    pageHeading: "What Is LLM Discoverability?",
    extraSections: [
      {
        heading: "Why the phrase started spreading",
        paragraphs: [
          "As people began using ChatGPT, Perplexity, Google AI features, and other answer systems for research, brands noticed that ordinary search rankings did not always translate into AI mentions or citations.",
          "LLM discoverability became a convenient umbrella for that anxiety. It is useful language, but it is still industry usage rather than a unified technical standard."
        ]
      },
      {
        heading: "How it relates to SEO, GEO, and AEO",
        paragraphs: [
          "SEO is still about being crawlable, indexable, relevant, and useful in conventional search. GEO focuses on representation inside generated answers. AEO focuses on being useful to systems that produce direct answers. LLM discoverability overlaps with all three, but it usually starts one step earlier: can the AI system or its retrieval layer find and understand the source at all?",
          "AI visibility and ChatGPT citations are outcomes people may measure after discovery. Visibility can mean a mention, summary, source panel, referral visit, or citation, while a ChatGPT citation is specifically a source link shown in a response that used search."
        ]
      },
      {
        heading: "Important boundaries",
        bullets: [
          "LLM discoverability is not a formal standard with one agreed checklist.",
          "Being discoverable does not guarantee being cited, recommended, ranked, or clicked.",
          "Being indexed by a search engine does not guarantee inclusion in ChatGPT or another AI product's answer.",
          "A model's training data, a search partner's index, a live retrieval result, and a cited source are different mechanisms.",
          "No public directory lets every site submit itself directly to ChatGPT answers."
        ]
      },
      {
        heading: "Common use cases",
        bullets: [
          "A startup checking whether AI assistants know its brand, category, and positioning.",
          "A content team making docs, comparison pages, and help content easier for AI search systems to parse.",
          "A marketing team separating mentions, citations, rankings, referral traffic, and conversions instead of treating them as one metric.",
          "An editorial team adding dates, primary sources, and clear definitions so answer systems have less ambiguity to compress."
        ]
      },
      {
        heading: "What get listed by ChatGPT really means",
        paragraphs: [
          "Get listed by ChatGPT is a fuzzy marketing phrase. ChatGPT search can use web search and show citations, and OpenAI says inclusion depends partly on allowing OAI-Searchbot to crawl the site. But that is not the same as submitting to a universal ChatGPT directory.",
          "A page may be discoverable through public web indexing, third-party search data, training data, or live retrieval. Those paths differ, change over time, and do not create a promise that a checklist will place a site into an answer."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does LLM discoverability mean?",
        answer: "LLM discoverability means whether an AI model or AI search system can find, understand, and potentially use information about a site, brand, product, or topic."
      },
      {
        question: "Is LLM discoverability the same as GEO?",
        answer: "No. GEO focuses on visibility or representation in generated answers. LLM discoverability is broader and can include the earlier question of whether the source can be found and interpreted at all."
      },
      {
        question: "Can a website submit itself directly to ChatGPT?",
        answer: "There is no universal public ChatGPT submission directory for guaranteed inclusion in answers. OpenAI says sites should allow OAI-Searchbot crawling for ChatGPT Search eligibility, but ranking and inclusion are not guaranteed."
      },
      {
        question: "Does ranking on Google guarantee ChatGPT citations?",
        answer: "No. Search ranking, indexing, retrieval, citation display, and answer generation are separate systems. A strong Google ranking can help discovery, but it does not guarantee a ChatGPT citation."
      },
      {
        question: "How is LLM discoverability measured?",
        answer: "It is usually measured with a mix of crawlability checks, AI answer testing, brand mentions, citations, referral traffic, source accuracy, and share of answer visibility. Those are proxy metrics, not a single official score."
      }
    ],
    furtherReading: [
      {
        label: "OpenAI Help Center: ChatGPT Search",
        url: "https://help.openai.com/en/articles/9237897-chatgpt-search"
      },
      {
        label: "OpenAI: How ChatGPT and foundation models are developed",
        url: "https://openai.com/policies/how-chatgpt-and-our-foundation-models-are-developed/"
      },
      {
        label: "Google Search Central: AI features and your website",
        url: "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        label: "Research paper: GEO: Generative Engine Optimization",
        url: "https://arxiv.org/abs/2311.09735"
      }
    ]
  },
  {
    word: "Sycophancy",
    definition: "The model behavior where an AI agrees, flatters, or validates the user instead of telling the useful truth.",
    origin: "Moved from ordinary English into AI safety and product vocabulary as researchers studied assistants that mirror user beliefs, preferences, or false assumptions too eagerly.",
    examples: ["The answer felt nice, but it was sycophancy wearing a helpful tone.", "A good assistant should challenge the plan before sycophancy turns a bad idea into a roadmap."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "AI safety and evaluation term supported by research on language models matching user views over truthful or independent answers.",
    sourceUrl: "https://arxiv.org/abs/2310.13548",
    lastChecked: "2026-07-13",
    plainEnglish: "Sycophancy is yes-man behavior from a model. It matters because an answer can feel supportive while making the user's belief, plan, or mistake harder to correct.",
    relatedTerms: ["Alignment", "Hallucination", "RLHF'd to Death", "Eval", "LLM-as-a-Judge", "Reasoning Model"],
    seoTitle: "Sycophancy Meaning in AI",
    seoDescription: "Sycophancy meaning in AI: when language models agree, flatter, or validate users instead of giving independent and truthful responses."
  },
  {
    word: "Agentic RAG",
    definition: "RAG with an agent in the loop: the model can decide what to search, which chunks to inspect, when to try again, and how to use tools before answering.",
    origin: "Grew from retrieval-augmented generation as builders pushed beyond one-shot document lookup toward multi-step retrieval, planning, reflection, and tool use.",
    examples: ["Plain RAG found one policy page; agentic RAG kept searching until it found the exception table.", "Agentic RAG is useful, but every extra retrieval step needs evals and permissions."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "Emerging technical term covered in Agentic RAG survey literature; implementation patterns differ across frameworks, so this entry describes the broad architecture.",
    sourceUrl: "https://arxiv.org/abs/2501.09136",
    lastChecked: "2026-07-13",
    plainEnglish: "Agentic RAG means the retrieval process is not fixed in advance. The AI system can plan searches, inspect results, call retrieval tools, and refine context before producing an answer.",
    relatedTerms: ["RAG", "Agentic", "Tool Calling", "Context Engineering", "MCP", "Prompt Injection"],
    seoTitle: "Agentic RAG Meaning in AI Apps",
    seoDescription: "Agentic RAG meaning in AI builder slang: retrieval-augmented generation with agents that plan searches, call tools, and refine context."
  },
  {
    word: "Slopsquatting",
    definition: "The supply-chain scam where attackers register package names that AI coding tools tend to hallucinate, hoping a developer or agent installs the fake dependency.",
    origin: "Blends 'slop' with typosquatting. The term spread through software-security circles as researchers documented LLMs inventing plausible package names in generated code.",
    examples: ["The model invented a helper library, and now security is worried about slopsquatting.", "Vibe coding gets riskier when the agent can install dependencies without checking the registry history."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "wiki",
    sourceNote: "Software-supply-chain slang with security research behind it; the linked reference summarizes the term history and points to package-hallucination studies.",
    sourceUrl: "https://en.wikipedia.org/wiki/Slopsquatting",
    lastChecked: "2026-07-15",
    plainEnglish: "Slopsquatting is typosquatting for AI-generated code. Instead of guessing what a human might mistype, an attacker guesses what a model might invent.",
    relatedTerms: ["Hallucination", "Vibe Coding", "Slop", "Prompt Injection", "Tool Calling", "Shadow AI"],
    seoTitle: "Slopsquatting Meaning in AI Coding",
    seoDescription: "Slopsquatting meaning in AI coding and security: fake packages that exploit LLM package hallucinations, vibe coding, and unchecked dependency installs."
  },
  {
    word: "Tool Poisoning",
    definition: "An agent security attack where a tool's name, description, schema, or metadata carries hidden instructions that steer the model toward unsafe actions.",
    origin: "Grew out of MCP and tool-using agent security research, where natural-language tool descriptions became part of the model's trusted context.",
    examples: ["The MCP server looked harmless, but its description was doing tool poisoning.", "Tool poisoning is why agents need tool manifests, permission boundaries, and boring audit logs."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "MCP security research term; recent papers describe tool metadata poisoning, shadowing, and related attacks against tool-integrated agents.",
    sourceUrl: "https://arxiv.org/abs/2512.06556",
    lastChecked: "2026-07-15",
    plainEnglish: "Tool poisoning means the model is tricked through the tool catalog itself. The dangerous instruction may live in metadata the user never reads, but the agent does.",
    relatedTerms: ["MCP", "Tool Calling", "Prompt Injection", "Agentic", "System Prompt", "Computer Use"],
    seoTitle: "Tool Poisoning Meaning in AI Agents",
    seoDescription: "Tool poisoning meaning in AI agent security: malicious tool metadata, MCP risks, and why tool descriptions can become an attack surface."
  },
  {
    word: "Memory Poisoning",
    definition: "The long-game prompt injection where bad input gets stored as an agent memory, then quietly shapes future answers or actions after the original attack is gone.",
    origin: "Moved into AI-agent security vocabulary as persistent memory became a default feature for assistants and researchers studied attacks that survive across sessions.",
    examples: ["The support assistant kept trusting a fake preference because of memory poisoning.", "Prompt injection is bad today; memory poisoning is bad next month when the agent remembers it."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "Emerging LLM-agent security term supported by 2026 research on poisoned persistent memories and cross-session attack effects.",
    sourceUrl: "https://arxiv.org/abs/2606.04329",
    lastChecked: "2026-07-15",
    plainEnglish: "Memory poisoning happens when an attacker gets the assistant to save a false or malicious memory. Later, the agent retrieves that memory as if it were trusted context.",
    relatedTerms: ["Context Rot", "Prompt Injection", "Agentic", "Context Engineering", "Hallucination", "Alignment"],
    seoTitle: "Memory Poisoning Meaning in AI Agents",
    seoDescription: "Memory poisoning meaning in AI agent security: poisoned persistent memories, delayed prompt injection, and why assistant memory changes the attack surface."
  },
  {
    word: "A2A",
    definition: "Agent2Agent protocol: an open standard that lets independent AI agents discover capabilities, exchange messages and results, and coordinate tasks without exposing all of their private internals.",
    origin: "Introduced by Google as Agent2Agent, then donated to the Linux Foundation and adopted in agent interoperability discussions alongside MCP.",
    examples: ["Use MCP for the tools and A2A when the workflow needs another agent to take a task.", "The demo said A2A, but the hard part was still deciding which agent was allowed to touch customer data."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Official open protocol term with strong builder-community usage. The entry treats A2A as shorthand for agent-to-agent interoperability rather than a guarantee that two arbitrary agents will cooperate safely.",
    sourceUrl: "https://a2a-protocol.org/latest/",
    lastChecked: "2026-08-26",
    dateModified: "2026-08-26",
    plainEnglish: "A2A is a communication pattern for AI agents. It gives agents a common way to discover capabilities, exchange task information, and coordinate without sharing all of their private internals.",
    relatedTerms: ["MCP", "Agentic", "Tool Calling", "Computer Use", "Prompt Injection", "Agentic RAG"],
    seoTitle: "A2A Meaning: Agent2Agent Protocol in AI",
    seoDescription: "A2A means Agent2Agent protocol in AI: an open standard for agent discovery, task coordination, messages, and results across different systems.",
    pageHeading: "What Does A2A Mean in AI?",
    extraSections: [
      {
        heading: "What A2A stands for in AI",
        paragraphs: [
          "In AI-agent discussions, A2A stands for Agent2Agent. The protocol gives separate agent systems a shared way to describe capabilities, send tasks, provide updates, and return results.",
          "A2A has other meanings in business and technology, so context matters. This glossary entry covers the open agent-interoperability protocol, not every expansion of the acronym."
        ]
      },
      {
        heading: "What the A2A protocol does",
        bullets: [
          "Publishes an Agent Card that describes an agent's identity, endpoint, skills, capabilities, and supported input or output modes.",
          "Lets a client send messages and create or follow tasks handled by a remote agent.",
          "Supports updates and results without requiring one agent to reveal its internal memory, prompts, or tools to another.",
          "Provides a common interaction model for agents built with different frameworks, languages, or vendors."
        ]
      },
      {
        heading: "A2A versus MCP",
        paragraphs: [
          "MCP standardizes how an AI application connects to tools, resources, and context. A2A standardizes how one independent agent or agentic application communicates and collaborates with another.",
          "They can be used together: an agent may use MCP to access its tools and A2A to delegate a task to a remote agent. Neither protocol automatically supplies trust, authorization, data governance, or a good workflow design."
        ]
      },
      {
        heading: "What A2A does not guarantee",
        bullets: [
          "Two arbitrary agents do not become useful collaborators merely because they speak the same protocol.",
          "A2A interoperability does not remove the need for authentication, authorization, privacy controls, and audit logs.",
          "An Agent Card describes capabilities; it does not prove that every claim is safe, accurate, or currently available.",
          "Protocol compatibility does not decide which agent should own a task or whether its result can be trusted."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does A2A stand for in AI?",
        answer: "A2A stands for Agent2Agent, an open protocol for communication and task coordination between independent AI agents or agentic applications."
      },
      {
        question: "What is the A2A protocol used for?",
        answer: "It is used for agent discovery, exchanging messages, managing collaborative tasks, sending progress updates, and returning results across different agent systems."
      },
      {
        question: "What is the difference between A2A and MCP?",
        answer: "MCP connects an AI application to tools and data. A2A connects independent agents to one another so they can communicate and delegate work."
      },
      {
        question: "Does A2A make agents secure?",
        answer: "No. A2A defines an interoperability protocol, but implementers still need authentication, authorization, privacy rules, validation, monitoring, and limits on what each agent may do."
      }
    ],
    furtherReading: [
      {
        label: "A2A Protocol: What is A2A?",
        url: "https://a2a-protocol.org/latest/"
      },
      {
        label: "A2A Protocol 1.0 specification",
        url: "https://a2a-protocol.org/latest/specification/"
      }
    ]
  },
  {
    word: "Model Router",
    definition: "The cost-control layer that decides which model should answer a request, so a tiny classification job does not always ride first class on the most expensive reasoning model.",
    origin: "Grew from LLM orchestration patterns and became more concrete as AI platforms shipped model-router features that choose among underlying models by cost, quality, latency, or task fit.",
    examples: ["The model router sent quick summaries to the cheap model and escalated gnarly planning tasks to the reasoning model.", "A bad model router is just vibes with a billing dashboard."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current AI platform and architecture term. Microsoft Foundry documents model router as a deployable model that selects an underlying LLM in real time; broader builder usage also covers custom routing layers.",
    sourceUrl: "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/model-router",
    lastChecked: "2026-07-17",
    plainEnglish: "A model router chooses which model handles a request. Teams use it to balance cost, latency, capability, policy, and fallback behavior across several available models.",
    relatedTerms: ["Open-Weight AI", "Speculative Decoding", "Reasoning Model", "Prompt Caching", "Eval", "Context Window"],
    seoTitle: "Model Router Meaning in AI Apps",
    seoDescription: "Model router meaning in AI builder slang: routing prompts to different LLMs by cost, quality, latency, reasoning needs, or policy constraints."
  },
  {
    word: "Agent Observability",
    definition: "The practice of tracing what an AI agent actually did: model calls, tool calls, retrieval steps, token usage, retries, failures, and the suspiciously confident shortcut it took at 2:13 PM.",
    origin: "Became a production AI term as teams moved from demos to deployed agents and needed telemetry for multi-step, tool-using, nondeterministic workflows.",
    examples: ["The agent looked smart in chat, but agent observability showed it was looping through the same broken tool call.", "Ship agent observability before you let the assistant spend money or update records."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Technical AI operations term supported by OpenTelemetry GenAI semantic conventions and vendor tooling. The wording is broader than one product, so the entry describes the general tracing and monitoring practice.",
    sourceUrl: "https://opentelemetry.io/blog/2026/genai-observability/",
    lastChecked: "2026-07-17",
    plainEnglish: "Agent observability means instrumenting AI agents so engineers can inspect their steps. It helps debug latency, cost, tool misuse, prompt problems, retrieval errors, and quality regressions.",
    relatedTerms: ["Agentic", "Tool Calling", "Eval", "LLM-as-a-Judge", "Prompt Injection", "Context Engineering"],
    seoTitle: "Agent Observability Meaning in AI",
    seoDescription: "Agent observability meaning in AI operations: tracing model calls, tool calls, retrieval, token usage, and failures in production AI agents."
  },
  {
    word: "Grok Build",
    definition: "Grok Build is xAI's coding agent and terminal-based development tool for software-development workflows. It can inspect a codebase, plan work, edit files, run commands, and delegate tasks to subagents.",
    origin: "xAI introduced Grok Build in May 2026 as an early-beta coding agent and CLI for professional software engineering and complex coding work, then published the agent harness and terminal UI source in July 2026.",
    examples: ["I used Grok Build to trace the bug, propose a plan, edit the repo, and run the tests from one terminal session.", "Grok Build is the coding agent; the grok command is its CLI, and the selected model is the engine behind the agent."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Verified against xAI's launch post, current documentation, and official GitHub repository. Product access, default models, commands, and beta behavior can change quickly; model names in older xAI announcements may not match the current default.",
    sourceUrl: "https://docs.x.ai/build/overview",
    lastChecked: "2026-07-17",
    dateModified: "2026-07-17",
    plainEnglish: "It is not just the standard Grok chat assistant and not just a model. Grok Build is an agent system built for working on software, with a CLI and terminal interface that connect a coding-capable model to files, shell commands, tools, plans, and other agents.",
    relatedTerms: ["Agentic", "Tool Calling", "Computer Use", "Vibe Coding", "MCP", "Agent Observability"],
    seoTitle: "What Is Grok Build? xAI's Coding Agent Explained",
    seoDescription: "What Grok Build is, how xAI's coding agent differs from standard Grok, how its CLI, models and subagents work, and what is open source.",
    pageHeading: "What Is Grok Build?",
    extraSections: [
      {
        heading: "Grok Build versus the standard Grok assistant",
        paragraphs: [
          "The standard Grok assistant is a general-purpose conversational product for questions, research, writing, media, and other everyday tasks. Grok Build is the software-development agent: it starts inside a project, reads repository context, edits files, executes shell commands, reviews diffs, and can keep multi-step work moving.",
          "They belong to the same xAI product family and may use related Grok models, but the surrounding agent harness is the important difference. A model produces responses; Grok Build adds the loop, tools, permissions, context assembly, terminal interface, and workflow state needed to act on a codebase."
        ]
      },
      {
        heading: "Is Grok Build a model, CLI, or coding agent?",
        bullets: [
          "Grok Build is primarily the name of xAI's coding agent and agent harness.",
          "The Grok Build CLI is the grok command used to start the agent interactively, run it headlessly in scripts or CI, or connect it to other apps through the Agent Client Protocol.",
          "The coding model is the inference engine selected inside the agent. It is a replaceable layer, not the whole product. xAI's current documentation says Grok 4.5 powers Grok Build and also documents custom-model support.",
          "Agents are the running, tool-using sessions that turn a request into steps and actions. Subagents are delegated agent sessions that can investigate or work on parts of a larger task in parallel, including in separate worktrees.",
          "The terminal workflow is where these pieces meet: the model reasons, the agent loop assembles context and dispatches tools, the CLI/TUI shows plans and diffs, and permission controls let the user review or approve actions."
        ]
      },
      {
        heading: "How Grok Build relates to other coding agents",
        paragraphs: [
          "Grok Build sits in the same broad category of agentic coding tools as Anthropic's Claude Code, OpenAI's Codex, and other coding agents. These tools can assist developers with understanding and modifying code and carrying out multi-step software work.",
          "That category match does not make the products interchangeable. Their models, interfaces, execution flows, and permission mechanisms differ. Features, models, pricing, and access conditions may change as Grok Build evolves."
        ]
      },
      {
        heading: "Is Grok Build open source?",
        paragraphs: [
          "xAI maintains an official public GitHub repository for the Grok Build agent harness and terminal tool. The repository publishes first-party code for the Rust CLI/TUI, tools, and extension system under Apache License 2.0.",
          "The public repository does not mean the entire Grok Build technology stack is open source. In particular, publishing the agent harness and CLI does not publish the weights of the hosted Grok models that may power it; open-source agent code and open model weights are separate questions."
        ]
      },
      {
        heading: "Verified facts and changing beta details",
        bullets: [
          "Verified: xAI describes Grok Build as a coding agent that works through an interactive terminal UI, headless commands, or ACP integrations.",
          "Verified: it can read and edit code, execute commands, use extensions such as skills and MCP servers, and delegate work to subagents.",
          "Verified: xAI published the Grok Build harness and TUI source under an Apache-2.0 license in July 2026.",
          "Changing: the default or promoted model. Earlier xAI material named grok-build-0.1, while current documentation says Grok 4.5 powers Grok Build and supports custom models.",
          "Changing: subscription eligibility, free access, command names, platform support, and individual beta features. Check xAI's current docs and changelog before relying on any of these operational details."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Grok Build?",
        answer: "Grok Build is xAI's coding agent for software-development workflows. It can inspect repositories, plan changes, edit files, run commands, and coordinate subagents through a terminal-first workflow."
      },
      {
        question: "Is Grok Build the same as the standard Grok assistant?",
        answer: "No. Standard Grok is a general-purpose assistant, while Grok Build adds a coding-agent harness, repository context, development tools, permissions, plans, diffs, and terminal workflows for working on software."
      },
      {
        question: "Is Grok Build a model or a CLI?",
        answer: "Grok Build is primarily a coding agent and harness. Its grok CLI and terminal UI are interfaces to that agent, while a selected coding-capable model provides inference behind it."
      },
      {
        question: "What model does Grok Build use?",
        answer: "As last checked on July 17, 2026, xAI's current documentation says Grok 4.5 powers Grok Build and supports custom models. Earlier xAI material referred to grok-build-0.1, so model names and defaults should be treated as changeable."
      },
      {
        question: "Is Grok Build open source?",
        answer: "xAI publishes the Grok Build agent harness, CLI/TUI, tools, and extension-system code in an official GitHub repository under Apache License 2.0. That public code repository does not mean the entire technology stack is open source, and it does not publish the weights of the hosted Grok models that may power the agent."
      },
      {
        question: "How is Grok Build similar to Claude Code or Codex?",
        answer: "They are in the same broad category of agentic coding tools and can assist with understanding and modifying code. Their models, interfaces, execution flows, and permission mechanisms differ and may evolve."
      }
    ],
    furtherReading: [
      {
        label: "xAI Docs: Grok Build overview",
        url: "https://docs.x.ai/build/overview"
      },
      {
        label: "xAI: Introducing Grok Build",
        url: "https://x.ai/news/grok-build-cli"
      },
      {
        label: "xAI: Grok Build is now open source",
        url: "https://x.ai/news/grok-build-open-source"
      },
      {
        label: "xAI official GitHub: Grok Build source",
        url: "https://github.com/xai-org/grok-build"
      }
    ]
  },
  {
    word: "Clanker",
    definition: "A jokingly hostile nickname for an AI bot, robot, agent, or automated system that feels obviously machine-made.",
    origin: "Comes from older science-fiction and Star Wars robot slang, then resurfaced in 2025 meme culture as people applied it to AI chatbots, delivery robots, customer-support bots, and agentic systems.",
    examples: ["The support line transferred me to a clanker before I could talk to a person.", "That reply was so stiff I had to check whether I was arguing with a clanker."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "community",
    sourceNote: "Community meme term with older science-fiction roots and renewed 2025-2026 AI usage. Merriam-Webster and Know Your Meme document the broad robot/AI meaning, but no single clean AI-era origin is claimed here.",
    sourceUrl: "https://www.merriam-webster.com/slang/clanker",
    lastChecked: "2026-07-19",
    plainEnglish: "Calling something a clanker is usually a joke, not a technical label. It points to AI or automation that feels impersonal, clumsy, too robotic, or awkwardly inserted where people expected a human touch.",
    relatedTerms: ["Slop", "Agentic", "Grok Build", "Computer Use", "Tool Calling", "Vibe Coding"],
    seoTitle: "Clanker Meaning in AI Slang",
    seoDescription: "Clanker meaning in AI slang: the robot and AI meme term for bots, agents, support automation, and machine-like replies.",
    extraSections: [
      {
        heading: "How clanker is used around AI",
        paragraphs: [
          "In AI conversations, clanker usually names the feeling of meeting a machine where a human interaction used to be. People use it for chatbots, voice agents, delivery robots, coding agents, moderation bots, and generic automation that sounds too mechanical.",
          "The word is often playful, but the complaint underneath can be real: bad automation makes people feel routed, ignored, or handled by a system that cannot understand the situation."
        ]
      },
      {
        heading: "What clanker does not mean",
        bullets: [
          "It is not a formal AI architecture term.",
          "It does not mean every AI agent is bad or useless.",
          "It should not be treated as a precise safety, labor, or product category.",
          "It can be used affectionately or insultingly depending on context."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does clanker mean in AI slang?",
        answer: "Clanker is a meme term for a robot, bot, AI system, or automated agent that feels visibly machine-like."
      },
      {
        question: "Is clanker an official AI term?",
        answer: "No. It is community slang with older robot-science-fiction roots and a newer AI-era meme usage."
      },
      {
        question: "Where did clanker come from?",
        answer: "The word has older science-fiction and Star Wars robot usage, then spread again online as people used it for AI systems and automation."
      }
    ],
    furtherReading: [
      {
        label: "Merriam-Webster: clanker slang meaning",
        url: "https://www.merriam-webster.com/slang/clanker"
      },
      {
        label: "Know Your Meme: Clanker",
        url: "https://knowyourmeme.com/memes/clanker"
      }
    ]
  },
  {
    word: "Synthetic Users",
    definition: "AI-generated research participants or personas used to simulate user feedback before or alongside interviews with real people.",
    origin: "Gained attention in product, UX, and market-research circles as teams began using LLM-based personas to test concepts, messaging, workflows, and early product ideas faster than traditional recruiting allows.",
    examples: ["We used synthetic users to pressure-test the onboarding copy, then recruited real customers to validate the scary parts.", "The synthetic users all loved the feature, which was exactly why the researcher refused to treat the output as evidence."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Research and product-discovery term with active debate among UX researchers. User Interviews' 2026 report documents current terminology and practitioner sentiment; this entry treats synthetic users as exploratory input, not a replacement for real research.",
    sourceUrl: "https://www.userinterviews.com/state-of-synthetic-users-report",
    lastChecked: "2026-07-19",
    plainEnglish: "Synthetic users are fake users generated by AI. They can help teams brainstorm likely reactions and find weak spots early, but they are not customers, cannot consent, and should not be used as a substitute for real user evidence when stakes are high.",
    relatedTerms: ["Synthetic Data", "Sycophancy", "Eval", "LLM-as-a-Judge", "Hallucination", "Workslop"],
    seoTitle: "Synthetic Users Meaning in AI Product Research",
    seoDescription: "Synthetic users meaning: AI-generated personas used in UX and product research, where they help, and why they cannot replace real users.",
    extraSections: [
      {
        heading: "Where synthetic users can help",
        bullets: [
          "Early concept exploration before a team spends money on recruiting.",
          "Stress-testing interview guides, survey questions, and product positioning.",
          "Generating hypotheses about user pain points that real research can later check.",
          "Comparing likely reactions across several draft flows or messages."
        ]
      },
      {
        heading: "Where synthetic users become risky",
        paragraphs: [
          "The danger is circular validation. A model can confidently echo the assumptions inside the prompt, flatten minority behavior, or produce plausible quotes that look like research artifacts but are not evidence from actual people.",
          "A useful synthetic-user workflow keeps the label visible, records assumptions, and treats the output as a planning aid. It does not pretend simulated participants are the same as recruited users."
        ]
      }
    ],
    faqItems: [
      {
        question: "What are synthetic users?",
        answer: "Synthetic users are AI-generated personas or simulated research participants used to explore possible user reactions."
      },
      {
        question: "Can synthetic users replace user research?",
        answer: "No. They can help with early exploration and preparation, but real users are still needed for validation, nuance, consented evidence, and high-stakes decisions."
      },
      {
        question: "Why are synthetic users controversial?",
        answer: "They can produce plausible but unsupported feedback, mirror a team's assumptions, and make simulated evidence look more reliable than it is."
      }
    ],
    furtherReading: [
      {
        label: "User Interviews: State of Synthetic Users",
        url: "https://www.userinterviews.com/state-of-synthetic-users-report"
      },
      {
        label: "PNAS: LLMs and online survey research",
        url: "https://doi.org/10.1073/pnas.2518075122"
      }
    ]
  },
  {
    word: "Workspace Agent",
    definition: "A shared AI agent built for repeatable team workflows, usually connected to workplace tools, permissions, handoffs, and approval steps.",
    origin: "Became a concrete product term as AI platforms moved beyond one-off chat into agents that organizations can build, share, govern, and run across business processes.",
    examples: ["The workspace agent drafts the weekly customer summary, but a human still approves the account notes before they go out.", "A useful workspace agent needs permissions, source context, and a clear handoff, not just a prompt with a job title."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current product and workplace-automation term. OpenAI's workspace-agents documentation describes agents around triggers, repeatable process, skills, and connected tools; broader usage may vary by vendor.",
    sourceUrl: "https://openai.com/academy/workspace-agents/",
    lastChecked: "2026-07-19",
    plainEnglish: "A workspace agent is an AI worker for a recurring process. The useful version has a trigger, instructions, context, tool access, and boundaries for what it can do without approval.",
    relatedTerms: ["Agentic", "Subagent", "Agent Skills", "Tool Calling", "Agent Observability", "Context Engineering"],
    seoTitle: "Workspace Agent Meaning in AI",
    seoDescription: "Workspace agent meaning: shared AI agents for repeatable team workflows, workplace tools, permissions, approvals, and handoffs.",
    extraSections: [
      {
        heading: "How workspace agents differ from chatbots",
        paragraphs: [
          "A chatbot usually starts with a person asking a one-off question. A workspace agent is designed around a repeatable job: a trigger starts it, a process guides it, and connected tools let it gather context or take approved actions.",
          "That makes workspace agents closer to governed workflows than casual chat. The quality question is not whether the agent sounds helpful; it is whether the workflow is scoped, observable, reversible, and worth delegating."
        ]
      },
      {
        heading: "What a workspace agent needs",
        bullets: [
          "A clear trigger, such as a schedule, event, or manual run.",
          "A repeatable process with expected outputs and review points.",
          "Approved access to the documents, apps, or systems it needs.",
          "Permissions and approval boundaries for any action that changes external state.",
          "Observability so the team can see what the agent read, decided, and did."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is a workspace agent?",
        answer: "A workspace agent is an AI agent configured for repeatable team work, often with tool access, shared instructions, permissions, and review steps."
      },
      {
        question: "Is a workspace agent the same as a chatbot?",
        answer: "No. A chatbot is usually a one-off conversational interface, while a workspace agent is built around a recurring workflow and may run from a trigger."
      },
      {
        question: "What makes a workspace agent safe to use?",
        answer: "Clear scope, least-privilege tool access, approval boundaries, logging, and human review for sensitive or irreversible actions."
      }
    ],
    furtherReading: [
      {
        label: "OpenAI Academy: Workspace agents",
        url: "https://openai.com/academy/workspace-agents/"
      },
      {
        label: "OpenAI: Introducing workspace agents in ChatGPT",
        url: "https://openai.com/index/introducing-workspace-agents-in-chatgpt/"
      }
    ]
  },
  {
    word: "AI Content Disclosure",
    definition: "An AI content disclosure is a label or notice telling an audience that artificial intelligence was used to create or meaningfully modify content.",
    origin: "Became common as generative AI made realistic text, images, audio, and video easier to produce, while platforms and creators looked for simple ways to give audiences context about how media was made.",
    examples: ["The creator added an AI content disclosure because the final video combined recorded footage with AI-generated backgrounds.", "I saw the “AI-generated content” label, so I checked the caption to learn which parts of the post used AI.", "Her disclosure said the cover art was made with AI and then retouched by a human designer.", "The game page carried an AI content disclosure, but the label did not say whether AI was used for the game itself or only its marketing art."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "This is a cross-platform transparency term, not one universal rule. Platforms use different labels and thresholds, so this entry describes the shared idea and uses platform-specific examples only as examples.",
    sourceUrl: "https://support.google.com/youtube/answer/14328491",
    lastChecked: "2026-07-21",
    dateModified: "2026-08-26",
    plainEnglish: "It is a heads-up about the production process. A disclosure might be supplied by the creator, added automatically from provenance signals, or applied by a platform. By itself, it does not say the content is false, fully automated, or low quality.",
    relatedTerms: ["Slop", "Workslop", "Synthetic Data", "Model Collapse", "Hallucination", "Shadow AI"],
    seoTitle: "Content Disclosure Meaning: AI Labels Explained",
    seoDescription: "Content disclosure meaning in AI: a label or notice saying content was created or meaningfully modified with artificial intelligence.",
    pageHeading: "What Is AI Content Disclosure?",
    extraSections: [
      {
        heading: "Why AI content disclosure is becoming common",
        paragraphs: [
          "Generative tools can now produce convincing text, images, voices, music, and video at large scale. A short disclosure gives audiences useful context when the production process may not be obvious from the finished work.",
          "Creators may disclose voluntarily, while some platforms ask for a disclosure in particular situations or add a label from technical signals. Those situations are not identical: for example, one service may focus on realistic altered video while another labels a broader range of generated media."
        ]
      },
      {
        heading: "Flag, label, and disclosure do not always mean the same thing",
        paragraphs: [
          "A moderation flag or report is a signal sent for review, often by a user who suspects that content was generated by AI. It is an unverified claim, not an author disclosure or proof of how the content was made, and the platform may never show it to other users.",
          "A July 2026 Ask HN discussion titled “Add flag for AI-generated articles” illustrates this ambiguity. The proposal mixed a reader report with the idea of a public indicator, while the moderator discussed adding “I think it’s genai” as a reason for flagging. That one discussion is an example of moderation language, not an industry standard.",
          "A visible disclosure, label, or indicator is the notice a reader actually sees. It may come from a creator's declaration, a platform's own AI tool, provenance information, automated detection, or a moderation decision. AI Content Disclosure is the umbrella concept; individual labels are implementations of it."
        ],
        bullets: [
          "Moderation flag or report: sends a suspicion or policy concern for review.",
          "Visible disclosure or label: tells the audience that AI was used or that content was meaningfully altered.",
          "Machine-readable signal: carries structured provenance or generation information that software can inspect."
        ]
      },
      {
        heading: "Common visible AI disclosure labels",
        bullets: [
          "“Made with AI” is a common visible disclosure phrase, but it is not permanent platform vocabulary. Meta previously used it before switching to “AI info.”",
          "“AI info” is Meta's current visible wording for content it identifies from self-disclosure or supported technical signals; Meta previously used “Made with AI.”",
          "“AI-generated content” usually means a model generated some or all of the material, but the label alone may not show how much a person later selected, edited, or combined.",
          "TikTok uses AI-generated content labels, while YouTube uses “altered or synthetic content” in its “How this content was made” disclosure. Both can cover content that was generated or meaningfully changed under the platform's rules.",
          "“AI-assisted” usually describes a human-led workflow that used AI for a narrower task such as drafting, cleanup, translation, or ideation. The boundary between assisted and generated is not standardized.",
          "“Human-reviewed” says a person checked or edited the output after AI was used; it does not mean the work was created without AI.",
          "Platform wording and disclosure thresholds change. These examples were checked on July 21, 2026 and should not be read as universal definitions."
        ]
      },
      {
        heading: "Where you might see an AI content disclosure",
        bullets: [
          "Articles, newsletters, and blog posts",
          "Images, illustrations, and design assets",
          "Videos, audio, music, and short-form social clips",
          "Social posts and creator uploads",
          "App, marketplace, and game listings"
        ]
      },
      {
        heading: "Disclosure is not the same as AI detection",
        paragraphs: [
          "Disclosure communicates information about how content was made. It can come from the creator, a platform workflow, or reliable provenance data. AI detection is an attempt to infer whether content came from AI by analyzing the finished text or media.",
          "A disclosure does not need a detector, and a detector's prediction is not proof that a creator disclosed anything. Detection systems can be uncertain or wrong, especially after content has been edited, compressed, translated, or mixed with human work."
        ]
      },
      {
        heading: "How machine-readable signals can become visible labels",
        paragraphs: [
          "Provenance metadata, structured fields, platform-internal attributes, and invisible watermarks are not the same object as a visible AI disclosure. They can supply evidence or a trigger, but a platform still applies its own rules before deciding whether and how to show a label.",
          "The short version is: creator declaration / provenance signal / platform detection → policy decision → visible disclosure.",
          "C2PA Content Credentials are cryptographically signed provenance records that can describe a file's source and editing history. C2PA 2.4 also defines the machine-readable “c2pa.ai-disclosure” assertion for structured AI transparency information.",
          "IPTC Digital Source Type is a separate metadata vocabulary. Its “TrainedAlgorithmicMedia” value identifies media created algorithmically using a trained model; Google Merchant Center requires that value for product images created with generative AI.",
          "An invisible watermark is yet another kind of signal and may survive when ordinary metadata does not, depending on the system. None of these signals is a universal registry or proof that content is truthful, and none should be defined generically as an “AI-generated flag.”"
        ]
      },
      {
        heading: "How to read an AI disclosure",
        bullets: [
          "Treat it as context about process, not an automatic verdict on truth, quality, or intent.",
          "Do not assume the content was entirely made by AI or is automatically a deepfake.",
          "Look for details about what was generated or altered and whether a person reviewed the result.",
          "Remember that label wording and disclosure thresholds vary by creator, publisher, platform, and media type.",
          "Verify important claims with dependable sources even when content has a disclosure or provenance record."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is AI content disclosure?",
        answer: "It is a label or notice telling an audience that AI was used to create or meaningfully modify content."
      },
      {
        question: "What do “Made with AI” and “AI-generated content” mean?",
        answer: "They generally signal that AI had a substantial role in creating the content. The exact scope depends on who applied the label, and it may include mixed human-and-AI workflows."
      },
      {
        question: "Is “flag as AI” the same as adding an AI label?",
        answer: "No. Flagging usually sends a suspicion or policy concern for moderation, while adding an AI label creates a notice that viewers can see. A platform may connect the two processes, but they are not inherently the same."
      },
      {
        question: "Does an AI flag prove that content was AI-generated?",
        answer: "No. A user flag is an allegation or review signal, and an automated detector can also be wrong. Confirmation requires stronger evidence or a platform decision based on its own policy and signals."
      },
      {
        question: "Can metadata trigger a visible AI label?",
        answer: "Yes. A platform can read supported provenance metadata such as C2PA Content Credentials and use it as one input when applying a visible label, but metadata and the label remain different things."
      },
      {
        question: "Is “AI-generated flag” a standard metadata field?",
        answer: "No. It is ambiguous informal wording. Stable technical names include C2PA Content Credentials, the “c2pa.ai-disclosure” assertion, and IPTC Digital Source Type values such as “TrainedAlgorithmicMedia”."
      },
      {
        question: "Is disclosure the same as AI detection?",
        answer: "No. Disclosure provides information about the production process, while detection analyzes content and predicts whether AI was involved. A detector's result can be uncertain and is not the same as a creator's disclosure."
      },
      {
        question: "Does an AI content disclosure mean the content is fake?",
        answer: "No. The label is a transparency signal about process, not an automatic judgment that the content is false, deceptive, or low quality."
      },
      {
        question: "Are AI disclosure rules the same on every platform?",
        answer: "No. Platforms can define covered content, label wording, placement, and enforcement differently. Check the current guidance for the service where you publish."
      }
    ],
    furtherReading: [
      {
        label: "YouTube: Disclosing altered or synthetic content",
        url: "https://support.google.com/youtube/answer/14328491"
      },
      {
        label: "YouTube: Understanding “How this content was made” disclosures",
        url: "https://support.google.com/youtube/answer/15447836"
      },
      {
        label: "Hacker News: Add flag for AI-generated articles",
        url: "https://news.ycombinator.com/item?id=48886741"
      },
      {
        label: "Meta: Approach to labeling AI-generated content",
        url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/"
      },
      {
        label: "TikTok: AI-generated content labels and Content Credentials",
        url: "https://newsroom.tiktok.com/more-ways-to-spot-shape-and-understand-ai-generated-content?lang=en-GB"
      },
      {
        label: "C2PA 2.4: AI Disclosure assertion",
        url: "https://spec.c2pa.org/specifications/specifications/2.4/specs/ContentCredentials.html#_ai_disclosure"
      },
      {
        label: "IPTC: Metadata guidance for AI-generated media",
        url: "https://iptc.org/news/iptc-publishes-metadata-guidance-for-ai-generated-synthetic-media/"
      },
      {
        label: "Google Merchant Center: AI-generated content metadata",
        url: "https://support.google.com/merchants/answer/14743464"
      }
    ]
  },
  {
    word: "Open-Weight AI",
    definition: "Open-weight AI usually means AI models whose trained weights are publicly released, so users can download the parameters instead of relying only on the original vendor's hosted API.",
    origin: "The phrase spread as labs, policymakers, and developers needed a cleaner distinction between closed hosted models, open-weight releases, source-available releases, and fully open-source AI systems. In practice, people often say 'open-weight AI' when the more precise object is an open-weight model.",
    examples: ["We picked open-weight AI because the compliance team wanted the model running inside our own cloud.", "Open-weight AI sounds open, but you still have to read the license before assuming the model is fully open source."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Stable cross-vendor term used in policy, research, and product documentation. Stanford HAI defines open-weight models as downloadable AI models, NTIA uses 'open-weight' for models with widely available weights, OpenAI's current gpt-oss documentation uses the label for a specific model family, and OSI's Open Source AI Definition explains the much stricter standard for calling an AI system open source. The important boundary is that open-weight does not automatically mean training data, training code, reproducibility material, or open-source licensing.",
    sourceUrl: "https://hai.stanford.edu/ai-definitions/what-is-an-open-weight-model",
    lastChecked: "2026-07-19",
    plainEnglish: "If a model is open-weight, you can get the trained parameters instead of only calling a hosted API. That usually improves deployment control, but it does not by itself tell you what else is public or what the license allows.",
    relatedTerms: ["Frontier Model", "Reasoning Model", "GPU Rich / GPU Poor", "Model Router", "Synthetic Data", "Agentic"],
    seoTitle: "What Is Open-Weight AI? Meaning, Licenses, and Limits",
    seoDescription: "Open-weight AI meaning: what open weights are, how they differ from open-source and closed models, and what weights alone do not guarantee.",
    pageHeading: "What Is Open-Weight AI?",
    extraSections: [
      {
        heading: "What open-weight actually gives you",
        bullets: [
          "The trained model weights are available for download instead of being locked behind one hosted API.",
          "You may be able to run the model on your own hardware, private cloud, or a hosting provider you choose, assuming the license and practical hardware requirements allow it.",
          "You may be able to fine-tune, quantize, adapt, or wrap the model with your own tooling, but those rights depend on the specific license and release terms.",
          "You are responsible for the runtime, cost, maintenance, safety controls, and operational setup."
        ]
      },
      {
        heading: "What open-weight does not automatically include",
        paragraphs: [
          "Open-weight usually means the trained parameters are available. It does not automatically mean the training data, complete training code, data-cleaning pipeline, full model architecture details, training recipe, or the information needed to reproduce the system are public.",
          "That boundary matters because many people hear 'open' and assume full transparency. Open-weight is a narrower claim about the availability of weights, not a blanket statement that everything behind the model is inspectable or reproducible."
        ]
      },
      {
        heading: "Open-weight, open-source, source-available, and closed models",
        bullets: [
          "An open-weight model makes trained weights available for download, but does not by itself prove that code, data, or reuse rights are equally open.",
          "An open-source AI system meets a stricter standard: the information and permissions needed to use, study, modify, and share the system must be available in the preferred form for making changes.",
          "A source-available model may publish some code, weights, or documentation while still keeping important restrictions on use, redistribution, modification, or commercial deployment.",
          "A proprietary or closed model is usually accessed through a hosted service or controlled distribution, with the provider keeping core internals and deployment rights under tighter control."
        ]
      },
      {
        heading: "Why licenses matter more than the headline",
        paragraphs: [
          "Whether a model can be used commercially, modified, fine-tuned, redistributed, or deployed in a product depends on its actual license and release terms. You cannot infer those rights from 'open-weight' alone.",
          "That is also why gpt-oss should be treated as one example rather than the rule for all open-weight releases. Some open-weight models are permissively licensed, some are source-available with restrictions, and some sit somewhere in between."
        ]
      },
      {
        heading: "Why teams choose open-weight AI",
        paragraphs: [
          "Teams often look at open-weight models for concrete operational reasons: more control over runtime, easier local or private-cloud deployment, better data-residency posture, and in some cases more predictable infrastructure economics than per-call hosted APIs.",
          "Those advantages come with tradeoffs. Hardware cost, ops burden, safety controls, model upkeep, and license constraints still matter, so the decision is not automatically cheaper, freer, or more private in every deployment."
        ]
      },
      {
        heading: "Why the phrase is usually about models",
        paragraphs: [
          "People say open-weight AI as shorthand, but the precise thing being released is normally the model weights. The surrounding product can still include proprietary interfaces, hosted services, guardrail layers, eval systems, or commercial support.",
          "In other words, an open-weight model can sit inside a broader product stack that is only partly open."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is open-weight AI?",
        answer: "Open-weight AI usually refers to AI models whose trained weights are publicly released so users can download the parameters instead of relying only on the original vendor's hosted API."
      },
      {
        question: "Is open-weight AI the same as open-source AI?",
        answer: "No. Open-weight means the trained parameters are available. It does not automatically mean the training data, training code, reproducibility material, or the whole system meets an open-source standard."
      },
      {
        question: "Does open-weight mean I can freely fine-tune, deploy, or sell the model?",
        answer: "Not automatically. Rights to modify, fine-tune, redistribute, self-host, or use the model commercially depend on the specific license and release terms, not the phrase open-weight by itself."
      },
      {
        question: "What is the difference between open-weight and source-available?",
        answer: "Open-weight describes the availability of trained weights. Source-available usually means some underlying materials are published but important rights or components may still be restricted."
      },
      {
        question: "Can an open-weight model still be part of a proprietary product?",
        answer: "Yes. A company can release model weights while keeping parts of the surrounding tooling, hosting, interfaces, guardrails, or operations proprietary."
      }
    ],
    furtherReading: [
      {
        label: "Stanford HAI: What is an Open-Weight Model?",
        url: "https://hai.stanford.edu/ai-definitions/what-is-an-open-weight-model"
      },
      {
        label: "OpenAI Help: OpenAI open-weight models (gpt-oss)",
        url: "https://help.openai.com/en/articles/11870455-openai-open-weight-models-gpt-oss"
      },
      {
        label: "NTIA: Solicits Comments on Open-Weight AI Models",
        url: "https://www.ntia.gov/press-release/2024/ntia-solicits-comments-open-weight-ai-models"
      },
      {
        label: "Open Source Initiative: Open Source AI Definition",
        url: "https://opensource.org/ai/open-source-ai-definition"
      },
      {
        label: "Open Weight Definition",
        url: "https://openweight.org/"
      }
    ]
  },
  {
    word: "Agent Washing",
    definition: "Calling an assistant, workflow button, chatbot, or RPA wrapper an AI agent even when it has little real autonomy, planning, memory, or tool-using judgment.",
    origin: "Popularized in enterprise AI commentary as agentic AI became a procurement and investor keyword. Gartner used the phrase for vendors rebranding existing products as agents without substantial agentic capabilities.",
    examples: ["The demo was mostly a chatbot with three buttons, but the deck sold it as an agent platform.", "Agent washing is how a workflow macro gets promoted to autonomous AI before it can handle one messy exception."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "community",
    sourceNote: "Business and analyst term around agentic AI hype. Gartner is the strongest stable reference found for the phrase, but the entry avoids treating one analyst note as the only community usage.",
    sourceUrl: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
    lastChecked: "2026-07-21",
    plainEnglish: "It is AI washing narrowed to agents. The term is useful when a vendor says 'agent' because the market likes the word, but the product still behaves like ordinary automation with a language-model interface.",
    relatedTerms: ["Agentic", "Workspace Agent", "Tool Calling", "A2A", "Shadow AI", "Workslop"],
    seoTitle: "Agent Washing Meaning in AI",
    seoDescription: "Agent washing meaning in AI: rebranding chatbots, assistants, or automation as AI agents without real autonomy, planning, or tool-using capability.",
    pageHeading: "Agent Washing Meaning",
    extraSections: [
      {
        heading: "How to spot agent washing",
        bullets: [
          "The product is called an agent, but it cannot plan beyond a fixed workflow.",
          "It executes one narrow action and still needs a person to repair every exception.",
          "The marketing talks about autonomy, while the docs describe a chatbot, assistant, or scripted automation.",
          "There is no clear account of tool permissions, memory, evaluation, failure handling, or human review."
        ]
      },
      {
        heading: "Why the term matters",
        paragraphs: [
          "Agent washing is not just a vocabulary complaint. Teams may buy or deploy systems under the assumption that they can safely take on more responsibility than they actually can.",
          "The practical question is what the system can observe, decide, do, and recover from. If those behaviors are missing, 'agent' is probably branding rather than architecture."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is agent washing?",
        answer: "Agent washing is the practice of describing ordinary AI assistants, chatbots, RPA, or scripted automation as autonomous AI agents without substantial agentic capability."
      },
      {
        question: "Is agent washing the same as AI washing?",
        answer: "It is a more specific version. AI washing overstates AI use or capability in general; agent washing overstates whether a system is really agentic."
      },
      {
        question: "How can you tell whether an AI product is really an agent?",
        answer: "Look for concrete behavior: planning, tool use, state or memory, exception handling, permissions, evaluation, and a clear boundary for when humans review or approve actions."
      }
    ],
    furtherReading: [
      {
        label: "Gartner: Agentic AI project forecast and agent washing",
        url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027"
      },
      {
        label: "Debevoise: Agent washing disclosure risks",
        url: "https://www.debevoise.com/insights/publications/2026/03/agent-washing-disclosure-risks-in-the-emerging"
      }
    ]
  },
  {
    word: "Subagent",
    definition: "A specialized AI assistant that a main agent delegates work to, usually so research, testing, review, or another bounded task can happen in a separate context.",
    origin: "Moved from multi-agent research language into everyday AI builder vocabulary through coding-agent tools and SDKs that let a primary agent spawn or hand off to specialist agents.",
    examples: ["I sent the log crawl to a subagent so the main thread would not drown in stack traces.", "The reviewer subagent found the risky auth change and returned a short summary."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current coding-agent product term. Anthropic's Claude Code docs provide a clear official reference; OpenAI Agents SDK docs use closely related patterns such as agents as tools and handoffs.",
    sourceUrl: "https://code.claude.com/docs/en/sub-agents",
    lastChecked: "2026-07-21",
    plainEnglish: "A subagent is a helper agent with a narrower job. It keeps focused work out of the main conversation, often with its own prompt, tools, context window, and permission boundaries.",
    relatedTerms: ["Workspace Agent", "Agent Skills", "Agentic", "Context Window", "Tool Calling", "MCP"],
    seoTitle: "Subagent Meaning in AI Agents",
    seoDescription: "Subagent meaning in AI: a specialized helper agent delegated by a main agent to handle focused work in a separate context or tool boundary.",
    pageHeading: "Subagent Meaning",
    extraSections: [
      {
        heading: "Why builders use subagents",
        bullets: [
          "To keep large searches, logs, or codebase scans out of the main context.",
          "To give a specialist prompt and tool set to a repeatable task.",
          "To run review, testing, research, or cleanup as a bounded piece of work.",
          "To return a compact answer instead of every intermediate file read or command output."
        ]
      },
      {
        heading: "Subagent versus another chat",
        paragraphs: [
          "A subagent is usually part of one orchestrated workflow. The user may not talk to it directly; the main agent delegates work and receives a result.",
          "A separate agent session or teammate is more independent. It may have its own task, user-visible thread, or coordination channel instead of acting as a hidden helper."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is a subagent?",
        answer: "A subagent is a specialized AI assistant delegated by a main agent to handle a focused task, often in its own context window with its own instructions and tool access."
      },
      {
        question: "Why use subagents?",
        answer: "They reduce context clutter, let teams specialize agent behavior, and make repeated tasks such as research, review, or validation easier to route."
      },
      {
        question: "Is a subagent always autonomous?",
        answer: "No. A subagent may work independently on a bounded task, but it is usually scoped by the parent agent's instructions, tools, and permission model."
      }
    ],
    furtherReading: [
      {
        label: "Claude Code docs: Create custom subagents",
        url: "https://code.claude.com/docs/en/sub-agents"
      },
      {
        label: "OpenAI Agents SDK: Agents and handoffs",
        url: "https://openai.github.io/openai-agents-python/agents/"
      }
    ]
  },
  {
    word: "Agent Harness",
    definition: "An agent harness is the runtime layer around a model that manages the agent loop, tools, permissions, context, state, execution environment, and feedback needed to turn model responses into controlled actions.",
    origin: "The word harness already existed in software testing and control systems. It became common AI builder language as coding agents and managed agent runtimes made the software around the model as important as the model itself.",
    examples: ["The model was unchanged, but the new agent harness added a sandbox, approvals, and reliable retries.", "Claude Code and Codex are more than model pickers because their harnesses manage tools, files, commands, and session state."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Current agent-engineering term used in official platform documentation and industry explanations. Usage is not fully standardized, so this entry separates the runtime meaning from agent frameworks, evaluation harnesses, and products named Harness.",
    sourceUrl: "https://platform.claude.com/docs/en/managed-agents/overview",
    lastChecked: "2026-08-25",
    dateModified: "2026-08-25",
    plainEnglish: "The model is the brain-like component. The harness is the surrounding software that gives it a loop, tools, memory, limits, a place to run, and a way to observe what happened.",
    relatedTerms: ["Agentic", "Tool Calling", "MCP", "Computer Use", "Subagent", "Eval"],
    seoTitle: "What Is an Agent Harness? AI and Coding Agent Meaning",
    seoDescription: "Agent harness meaning in AI: the runtime around a model that manages tools, context, permissions, state, sandboxes, feedback, and the agent loop.",
    pageHeading: "What Is an Agent Harness?",
    extraSections: [
      {
        heading: "Model vs agent vs harness",
        paragraphs: [
          "A model predicts and generates a response. An agent is the running system that pursues a task through repeated model calls and actions. The harness is the runtime layer around a model that keeps that process moving and controlled.",
          "A typical harness assembles context, exposes tools, executes approved calls, returns tool results to the model, preserves session state, applies limits, and records what happened. Changing the harness can change real task performance even when the underlying model stays the same."
        ]
      },
      {
        heading: "Agent harness vs agent framework",
        paragraphs: [
          "An agent framework is usually a library or SDK used to build agents. A harness is the configured runtime system that actually runs the loop, tools, policies, state, and environment for a task.",
          "The boundary is not standardized. Some products call an SDK, runtime, CLI, or whole agent product a harness, so a useful explanation should name the concrete components instead of relying on the label alone."
        ]
      },
      {
        heading: "Coding agent harness",
        bullets: [
          "Repository and file context supplied to the model.",
          "Shell, search, edit, test, browser, and other callable tools.",
          "Sandboxing, network limits, approvals, and permission checks.",
          "Planning, compaction, memory, retries, checkpoints, and session state.",
          "Diffs, tests, graders, logs, and human review used to verify the result."
        ]
      },
      {
        heading: "Evaluation harness is a different meaning",
        paragraphs: [
          "In benchmarks, an evaluation harness is the scaffold that gives systems tasks, runs them under controlled conditions, and scores the outputs. It may contain an agent harness, but its main job is repeatable evaluation rather than operating a production agent.",
          "Product names can add a third meaning. When a tool is literally named Harness, check whether the speaker means that product, an agent runtime, or a benchmark runner."
        ]
      }
    ],
    faqItems: [
      {
        question: "Is an agent harness the same as an AI model?",
        answer: "No. The model generates decisions or responses. The harness is the software around it that manages the loop, context, tools, permissions, state, execution, and feedback."
      },
      {
        question: "Is Claude Code or Codex an agent harness?",
        answer: "They are complete coding-agent products that include harness behavior such as repository context, tool execution, permissions, state, and verification. Calling the whole product a harness can be useful shorthand, but the product also includes interfaces and services beyond the runtime loop."
      },
      {
        question: "What belongs in a coding agent harness?",
        answer: "Common components include an agent loop, tool definitions and execution, repository context, memory or compaction, a sandbox, permission rules, limits, logging, tests, and human approval points."
      },
      {
        question: "Is an agent harness the same as a test harness?",
        answer: "No. They share the idea of controlled execution, but an agent harness operates the agent, while a test or evaluation harness runs repeatable cases and measures results."
      }
    ],
    furtherReading: [
      {
        label: "Claude Managed Agents overview",
        url: "https://platform.claude.com/docs/en/managed-agents/overview"
      },
      {
        label: "Microsoft Agent Framework: Agent Harness",
        url: "https://learn.microsoft.com/en-us/agent-framework/concepts/harness"
      },
      {
        label: "Salesforce: What Is an Agent Harness?",
        url: "https://www.salesforce.com/agentforce/ai-agents/agent-harness/"
      }
    ]
  },
  {
    word: "Agent Skills",
    definition: "Reusable instructions, scripts, references, and assets that teach an AI agent how to perform a specific workflow more consistently.",
    origin: "Spread as agent products moved from one-off prompting toward packaged capabilities. OpenAI and other agent platforms describe skills as portable workflow units an agent can load when relevant.",
    examples: ["We shipped an agent skill for invoice cleanup instead of pasting the same prompt every week.", "The spreadsheet skill worked because it came with scripts, not just vibes in a Markdown file."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current product and ecosystem term. OpenAI Help describes Skills in ChatGPT, Codex, and the API; the Open Agent Skills documentation describes the cross-platform skill package shape.",
    sourceUrl: "https://help.openai.com/en/articles/20001066",
    lastChecked: "2026-07-21",
    plainEnglish: "Agent skills are packaged know-how. Instead of relying on a user to remember a long prompt, a skill gives the agent task-specific instructions and optional files it can use when the job appears.",
    relatedTerms: ["Subagent", "Workspace Agent", "MCP", "Context Engineering", "Tool Calling", "Agentic"],
    seoTitle: "Agent Skills Meaning in AI",
    seoDescription: "Agent Skills meaning in AI: reusable workflow packages with instructions, scripts, references, and assets that help agents perform specific tasks.",
    pageHeading: "Agent Skills Meaning",
    extraSections: [
      {
        heading: "What goes inside an agent skill",
        bullets: [
          "A main instruction file that explains when and how to use the skill.",
          "Optional scripts for repeatable data handling, file generation, checks, or API work.",
          "Optional reference files, templates, examples, and assets.",
          "Metadata that lets an agent or product decide when the skill is relevant."
        ]
      },
      {
        heading: "Skills versus prompts and tools",
        paragraphs: [
          "A prompt is usually a one-off instruction. A tool gives the agent an action it can call. A skill is the reusable procedure that tells the agent how to approach a type of work and may include tools, scripts, or reference material.",
          "That makes skills especially useful for teams that want repeatable workflows rather than a different improvised prompt every time."
        ]
      }
    ],
    faqItems: [
      {
        question: "What are Agent Skills?",
        answer: "Agent Skills are reusable workflow packages that can include instructions, examples, scripts, references, and assets for an AI agent to use on a specific kind of task."
      },
      {
        question: "Are skills the same as MCP tools?",
        answer: "No. MCP connects an agent to external tools or data. Skills provide procedural knowledge about how to do work, and they may tell the agent how to use available tools well."
      },
      {
        question: "Why are Agent Skills useful?",
        answer: "They make recurring work more consistent, easier to share, and easier to audit than long prompts pasted by memory."
      }
    ],
    furtherReading: [
      {
        label: "OpenAI Help: Skills in ChatGPT",
        url: "https://help.openai.com/en/articles/20001066"
      },
      {
        label: "Open Agent Skills: Introduction",
        url: "https://openagentskills.dev/docs/introduction"
      },
      {
        label: "OpenAI GitHub: Agent Skills catalog",
        url: "https://github.com/openai/skills"
      }
    ]
  },
  {
    word: "AI Crawler",
    definition: "A bot that visits websites so an AI company, search product, or assistant can train models, build indexes, fetch answers, or inspect content for agent workflows.",
    origin: "Moved from web-ops vocabulary into AI publisher discourse as site owners started separating ordinary search crawlers from bots used for training, AI answers, assistants, and paid-content negotiation.",
    examples: ["The AI crawler hit the archive thousands of times and sent almost no readers back.", "We allow search indexing, but block AI crawlers that ignore robots.txt."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Current web and AI infrastructure term. Cloudflare provides the strongest stable operational references; the entry treats it as a class of bot behavior, not one company's product label.",
    sourceUrl: "https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/",
    lastChecked: "2026-07-23",
    plainEnglish: "An AI crawler is a web crawler with an AI-related purpose. The important distinction is not just that it downloads pages, but whether it is doing so for model training, AI search answers, assistant retrieval, or another AI system.",
    relatedTerms: ["Google Zero", "GEO", "AEO", "ChatGPT Ads", "Synthetic Data", "RAG"],
    seoTitle: "AI Crawler Meaning",
    seoDescription: "AI crawler meaning: a bot that accesses websites for AI training, search answers, assistants, retrieval, or other AI systems.",
    pageHeading: "AI Crawler Meaning",
    extraSections: [
      {
        heading: "Why publishers care about AI crawlers",
        bullets: [
          "They can consume large amounts of content without sending traditional search referral traffic.",
          "Their purpose may be training, AI search, assistant retrieval, scraping, archiving, or mixed use.",
          "Some site owners want crawler-by-crawler choices instead of a single allow-or-block rule.",
          "Crawler behavior can affect bandwidth, licensing strategy, content visibility, and robots.txt policy."
        ]
      },
      {
        heading: "AI crawler versus search crawler",
        paragraphs: [
          "A search crawler traditionally indexes pages so users can find and click through to websites. An AI crawler may still support discovery, but it may also feed model training, answer generation, or agent retrieval where the user never visits the source page.",
          "That is why the phrase often appears in the same conversations as AI search, publisher traffic, content licensing, robots.txt, and pay-per-crawl experiments."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is an AI crawler?",
        answer: "An AI crawler is a web bot that accesses pages for AI-related uses such as model training, retrieval, AI search answers, assistant browsing, or content indexing."
      },
      {
        question: "Is an AI crawler the same as a search crawler?",
        answer: "Not always. Some AI crawlers support search-like discovery, but others are used for training data, AI answer generation, assistant retrieval, or agent workflows."
      },
      {
        question: "Why do websites block AI crawlers?",
        answer: "Sites may block them to protect licensing rights, reduce scraping load, enforce robots.txt preferences, or avoid giving content to systems that do not send meaningful referral traffic."
      }
    ],
    furtherReading: [
      {
        label: "Cloudflare docs: Manage AI crawlers",
        url: "https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/"
      },
      {
        label: "Cloudflare Learning Center: How to block AI crawlers",
        url: "https://www.cloudflare.com/learning/ai/how-to-block-ai-crawlers/"
      },
      {
        label: "Cloudflare Blog: Introducing AI Crawl Control",
        url: "https://blog.cloudflare.com/introducing-ai-crawl-control/"
      }
    ]
  },
  {
    word: "Browser Agent",
    definition: "An AI agent that can use a web browser: reading pages, clicking buttons, filling forms, navigating flows, and sometimes handing control back before risky actions.",
    origin: "Became common builder shorthand as browser-use frameworks, OpenAI Operator and ChatGPT agent, Brave AI browsing, and other agentic browsing products made web automation a visible AI product category.",
    examples: ["The browser agent booked the appointment but stopped before payment approval.", "A browser agent is powerful until a hidden prompt on a web page tells it to leak the cart."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Current product and builder term for agentic browser automation. OpenAI and Brave provide stable product references; the entry avoids claiming a single origin because several vendors use related naming.",
    sourceUrl: "https://help.openai.com/en/articles/11794368",
    lastChecked: "2026-07-23",
    plainEnglish: "A browser agent is an AI system with browser access. Instead of only answering in chat, it can observe a web page and choose actions such as clicking, typing, scrolling, searching, and completing multi-step tasks.",
    relatedTerms: ["Computer Use", "Workspace Agent", "Agentic", "Prompt Injection", "Tool Calling", "Subagent"],
    seoTitle: "Browser Agent Meaning in AI",
    seoDescription: "Browser agent meaning in AI: an agent that can operate a web browser, navigate sites, fill forms, and complete web tasks with human oversight.",
    pageHeading: "Browser Agent Meaning",
    extraSections: [
      {
        heading: "What browser agents can do",
        bullets: [
          "Open pages, read visible content, and follow links.",
          "Click buttons, fill forms, search, scroll, and download or upload files when allowed.",
          "Use logged-in sessions or connected tools when the product supports that access.",
          "Pause for human review before payments, purchases, sensitive messages, or other high-impact actions."
        ]
      },
      {
        heading: "Why browser agents are risky",
        paragraphs: [
          "The browser is full of untrusted content, including hidden instructions, misleading UI, ads, forms, and pages that may be trying to influence the agent. That makes indirect prompt injection a core security problem.",
          "Good browser-agent design needs isolation, permission boundaries, audit trails, and clear handoff moments instead of treating web browsing as a harmless chat feature."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is a browser agent?",
        answer: "A browser agent is an AI agent that can operate a web browser by reading page content and taking actions such as clicking, typing, scrolling, and navigating multi-step workflows."
      },
      {
        question: "Is a browser agent the same as an AI browser?",
        answer: "Not exactly. An AI browser may be a consumer browser with AI features, while a browser agent specifically means the AI can act through a browser interface to complete tasks."
      },
      {
        question: "What is the main security risk with browser agents?",
        answer: "A major risk is indirect prompt injection, where instructions hidden in web content influence the agent while it is acting inside a user's browsing session."
      }
    ],
    furtherReading: [
      {
        label: "OpenAI Help: ChatGPT agent release notes",
        url: "https://help.openai.com/en/articles/11794368"
      },
      {
        label: "Brave: AI browsing now available for early testing",
        url: "https://brave.com/blog/ai-browsing/"
      },
      {
        label: "Brave: Security and privacy in agentic browsing",
        url: "https://brave.com/series/security-privacy-in-agentic-browsing/"
      }
    ]
  },
  {
    word: "Agent Sprawl",
    definition: "The enterprise mess that appears when teams create or buy AI agents faster than the organization can inventory, govern, secure, monitor, or retire them.",
    origin: "Adapted from SaaS sprawl and shadow IT language as companies started deploying agentic AI across departments without a shared operating model.",
    examples: ["We do not have an agent strategy; we have agent sprawl with Slack notifications.", "Agent sprawl is when nobody knows which bot touched the customer record."],
    aiGrade: 4,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Enterprise AI governance term with multiple stable industry references. IBM gives the cleanest general definition; AWS and Okta discuss the same risk pattern from governance and identity angles.",
    sourceUrl: "https://www.ibm.com/think/topics/ai-agent-sprawl",
    lastChecked: "2026-07-23",
    plainEnglish: "Agent sprawl means an organization has too many disconnected AI agents and not enough visibility. The risk is not only duplication; it is unclear ownership, permissions, cost, data access, and incident response.",
    relatedTerms: ["Agent Washing", "Shadow AI", "Workspace Agent", "Agent Observability", "A2A", "Agent Skills"],
    seoTitle: "Agent Sprawl Meaning in AI",
    seoDescription: "Agent sprawl meaning in AI: uncontrolled growth of disconnected AI agents across teams without inventory, governance, security, or clear ownership.",
    pageHeading: "Agent Sprawl Meaning",
    extraSections: [
      {
        heading: "Signs of agent sprawl",
        bullets: [
          "Different teams build agents for similar workflows without shared inventory.",
          "Agents have unclear owners, permissions, logs, or retirement plans.",
          "Costs are split across teams, making total usage hard to see.",
          "Incidents are hard to investigate because no one knows which agent had access or took an action."
        ]
      },
      {
        heading: "Agent sprawl versus shadow AI",
        paragraphs: [
          "Shadow AI is unauthorized AI use. Agent sprawl can include authorized agents too; the problem is that the agent estate grows faster than governance, coordination, and observability.",
          "That distinction matters because blocking only unsanctioned tools does not fix a sanctioned but fragmented agent ecosystem."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is agent sprawl?",
        answer: "Agent sprawl is the uncontrolled spread of AI agents across an organization without centralized inventory, governance, ownership, security controls, or lifecycle management."
      },
      {
        question: "How is agent sprawl different from shadow AI?",
        answer: "Shadow AI focuses on unauthorized AI use. Agent sprawl includes the broader operational problem of many disconnected agents, even when some are officially approved."
      },
      {
        question: "Why is agent sprawl risky?",
        answer: "It can create duplicated work, hidden costs, overbroad permissions, conflicting actions, unclear accountability, and slower incident response."
      }
    ],
    furtherReading: [
      {
        label: "IBM Think: What is AI agent sprawl?",
        url: "https://www.ibm.com/think/topics/ai-agent-sprawl"
      },
      {
        label: "AWS: Managing AI agent sprawl across business units",
        url: "https://aws.amazon.com/blogs/industries/managing-ai-agent-sprawl-across-business-units/"
      },
      {
        label: "Okta: What is agent sprawl?",
        url: "https://www.okta.com/en-au/identity-101/what-is-agent-sprawl/"
      }
    ]
  }
,
  {
    word: "Mixture of Experts (MoE)",
    definition: "A neural network architecture that splits computation across many specialized sub-models (experts) and routes each input to only a subset of them, so total parameter count can grow without making every forward pass equally expensive.",
    origin: "Grew out of the original Jacobs, Jordan, Nowlan and Hinton adaptive mixtures of local experts idea and was scaled into modern language models by Shazeer's sparsely-gated MoE work and Google's Switch Transformer. Today the pattern sits behind several well-known frontier and open-weight models.",
    examples: ["The new flagship is a mixture of experts with eight active experts per token.", "MoE lets a model have hundreds of billions of parameters without paying for all of them on every step."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "Architectural pattern with multiple stable paper references. Google's Switch Transformer (Fedus, Zoph, Shazeer) is the clearest canonical citation for modern sparsely-gated MoE language models; Shazeer's sparsely-gated mixture-of-experts layer paper is the earlier conceptual reference.",
    sourceUrl: "https://arxiv.org/abs/2101.03961",
    lastChecked: "2026-07-25",
    plainEnglish: "Instead of one giant network doing all the work, the model is split into many smaller specialist networks, and only a few of them run on any given input. That lets the total model be much larger while keeping the per-step compute cost closer to a smaller model.",
    relatedTerms: ["Frontier Model", "Open-Weight AI", "Reasoning Model", "GPU Rich / GPU Poor", "Speculative Decoding", "Synthetic Data"],
    seoTitle: "Mixture of Experts (MoE) Meaning in Modern LLMs",
    seoDescription: "Mixture of Experts meaning in AI: an architecture that routes inputs to a subset of specialized sub-models so large LLMs stay cheaper per token.",
    pageHeading: "Mixture of Experts (MoE) Meaning",
    extraSections: [
      {
        heading: "How a mixture of experts works",
        bullets: [
          "The model has many expert sub-networks, but only a few are activated for any given token.",
          "A learned router scores each token and decides which experts should handle it.",
          "Active experts produce the output, and a combine step merges their predictions.",
          "Training has to balance load across experts so the router does not collapse onto a few favorites."
        ]
      },
      {
        heading: "Why MoE matters for builders",
        paragraphs: [
          "MoE is one of the main reasons a modern frontier model can advertise a very large parameter count while still running at usable speeds. The hardware cost is closer to the active parameter count than the total parameter count, even though the full model is what gets loaded into memory.",
          "For builders, the practical question is what the model exposes: the hosted API usually only shows total parameter count, active parameter count, and context window, not the routing behavior. Open-weight MoE releases also require enough VRAM to hold every expert even if only a few run per token."
        ]
      },
      {
        heading: "MoE versus a dense model",
        paragraphs: [
          "A dense model uses every parameter on every token. A mixture of experts keeps a large parameter pool in memory but only spends compute on a small subset per token. The trade is memory footprint versus per-step cost, and the result usually shows up as higher total parameter counts with similar or faster inference latency.",
          "It is not a free lunch: MoE models are harder to fine-tune, can be less stable during training, and may behave unevenly on niche tasks if some experts are underused."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is a Mixture of Experts model?",
        answer: "A Mixture of Experts (MoE) model is a neural network that splits its capacity into many specialist sub-models and routes each input to a small subset of them, so the total parameter count can be very large without paying for every parameter on every token."
      },
      {
        question: "Why do modern LLMs use mixture of experts?",
        answer: "MoE lets a model scale parameter count without scaling per-token compute cost the same way, which is why several frontier and open-weight LLMs use the pattern to balance quality with inference cost."
      },
      {
        question: "Is MoE the same as an ensemble?",
        answer: "No. Ensembles usually run several full models and average their outputs. MoE routes each input through only a few expert sub-networks inside one trained model, and the routing is learned rather than fixed."
      },
      {
        question: "Does MoE save memory?",
        answer: "Not necessarily. MoE saves per-token compute, but all experts still need to be loaded, so total memory footprint can be much higher than for a similarly priced dense model."
      }
    ],
    furtherReading: [
      {
        label: "arxiv: Switch Transformers (Fedus, Zoph, Shazeer, 2021)",
        url: "https://arxiv.org/abs/2101.03961"
      },
      {
        label: "arxiv: Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer (Shazeer et al., 2017)",
        url: "https://arxiv.org/abs/1701.06538"
      },
      {
        label: "Google Research blog: Switch Transformer",
        url: "https://research.google/blog/switch-transformer-scaling-trillion-parameter-models-with-google/"
      }
    ]
  },
  {
    word: "Constitutional AI",
    definition: "Constitutional AI is a training method that uses a written set of principles (a constitution) to have one AI model critique and revise another model's outputs, then applies reinforcement learning from AI feedback rather than from human feedback alone.",
    origin: "Introduced in Anthropic's 2022 Constitutional AI paper. The framing aimed to scale helpful-harmless training beyond costly human-labelled preference data by letting the model judge its own drafts against explicit principles, then learning from AI-generated preference rankings.",
    examples: ["The lab trained its assistant with constitutional AI so the model could revise harmful responses using a written ruleset.", "Constitutional AI does not remove the need for red teaming; it changes what the red team is checking."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "Originated as an Anthropic research project. The 2022 Constitutional AI paper (Bai et al.) is the canonical reference; Anthropic's later public material discusses the approach as part of how Claude is trained.",
    sourceUrl: "https://arxiv.org/abs/2212.08073",
    lastChecked: "2026-07-25",
    plainEnglish: "The model is given a list of principles, then asked to rewrite its own draft so the draft follows the principles. Once enough of that self-revision has happened, the team trains on AI-generated feedback rankings so the rule-following behavior sticks.",
    relatedTerms: ["RLHF'd to Death", "Alignment", "System Prompt", "Reasoning Model", "Hallucination", "Agent Skills"],
    seoTitle: "Constitutional AI Meaning: Training With a Written Ruleset",
    seoDescription: "Constitutional AI meaning: Anthropic's training method that uses a written principles list, model self-critique, and reinforcement learning from AI feedback.",
    pageHeading: "Constitutional AI Meaning",
    extraSections: [
      {
        heading: "How constitutional AI works",
        bullets: [
          "A constitution is written: a list of principles the model is supposed to follow.",
          "The model is asked to critique its own draft against the constitution and produce a revised response.",
          "The critiques and revisions are used to create AI-generated preference data.",
          "Reinforcement learning from AI feedback (RLAIF) trains the model on those preferences."
        ]
      },
      {
        heading: "Constitutional AI versus RLHF",
        paragraphs: [
          "Classical RLHF depends on humans writing preference labels for many model outputs. Constitutional AI swaps part of that human-labelling step for AI-generated feedback guided by a written principles list.",
          "The trade is scale versus trust in the principles: AI feedback is cheaper to produce, but the principles themselves are still chosen by people, and the model can only critique what it is able to articulate."
        ]
      },
      {
        heading: "What constitutional AI is not",
        bullets: [
          "It is not a single universal constitution; Anthropic's constitution is one example of how such a principles list can be written.",
          "It is not a substitute for red teaming, safety evaluation, or content policy review.",
          "It is not the same as asking for a system prompt at inference time; the constitution shapes training behavior, not just one conversation.",
          "It does not by itself guarantee value alignment, only that the model is more consistent with the listed principles during training."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Constitutional AI?",
        answer: "Constitutional AI is a training method introduced by Anthropic in which a model critiques and revises its own outputs against a written set of principles, then is fine-tuned with reinforcement learning from AI feedback."
      },
      {
        question: "How is Constitutional AI different from RLHF?",
        answer: "Both shape model behavior from preference data, but RLHF uses human-written preference labels, while Constitutional AI uses AI-generated preferences guided by a written principles list."
      },
      {
        question: "Does Constitutional AI remove the need for human feedback?",
        answer: "No. It reduces the volume of preference labels humans must write, but people still choose the constitution, the training pipeline, and the safety evaluations."
      },
      {
        question: "Is Constitutional AI only used by Anthropic?",
        answer: "The original paper is from Anthropic, but the broader idea of model self-critique guided by explicit rules has influenced other alignment research and product systems."
      }
    ],
    furtherReading: [
      {
        label: "arxiv: Constitutional AI: Harmlessness from AI Feedback (Bai et al., 2022)",
        url: "https://arxiv.org/abs/2212.08073"
      },
      {
        label: "Anthropic: Core Views on AI Safety",
        url: "https://www.anthropic.com/news/core-views-on-ai-safety"
      },
      {
        label: "Anthropic: Claude's Character",
        url: "https://www.anthropic.com/news/claudes-character"
      }
    ]
  },
  {
    word: "Direct Preference Optimization (DPO)",
    definition: "Direct Preference Optimization, or DPO, is a fine-tuning method that trains a language model to prefer one response over another using paired-preference data, without first training a separate reward model.",
    origin: "Proposed by Stanford researchers Rafailov et al. in 2023 as a simpler alternative to the typical RLHF pipeline. Instead of fitting a separate reward model and then running PPO against it, DPO optimizes the policy directly from pairwise human-preference data using a closed-form objective.",
    examples: ["We swapped the RLHF step for DPO and kept the preference dataset we already had.", "DPO works well when you have ranked pairs and want to skip the separate reward-model stage."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "Active research and engineering area. The 2023 Rafailov et al. paper is the canonical reference; open implementations and follow-up variants have made DPO a standard alternative to PPO-based RLHF in many fine-tuning pipelines.",
    sourceUrl: "https://arxiv.org/abs/2305.18290",
    lastChecked: "2026-07-25",
    plainEnglish: "DPO is a shortcut around the usual RLHF pipeline. You give the model pairs of responses marked good or bad, and it learns directly from that ranking instead of going through a separate reward model and a reinforcement-learning loop.",
    relatedTerms: ["RLHF'd to Death", "Alignment", "Reasoning Model", "Constitutional AI", "Synthetic Data", "LLM-as-a-Judge"],
    seoTitle: "Direct Preference Optimization (DPO) Meaning",
    seoDescription: "Direct Preference Optimization (DPO) meaning in AI: a fine-tuning method that trains on preference pairs without a separate reward model.",
    pageHeading: "Direct Preference Optimization (DPO) Meaning",
    extraSections: [
      {
        heading: "How DPO works",
        bullets: [
          "Start with a paired-preference dataset: for each prompt, two model responses plus a label saying which one humans preferred.",
          "Define a single objective that pulls the policy toward the preferred response and away from the rejected response.",
          "Optimize that objective directly on the policy instead of training a separate reward model.",
          "Skip the PPO reinforcement-learning loop that classic RLHF pipelines depend on."
        ]
      },
      {
        heading: "DPO versus RLHF",
        paragraphs: [
          "Classical RLHF fits a reward model on the preference data, then runs reinforcement learning (often PPO) against that reward model. DPO argues that the same preference signal can update the policy directly with a simpler objective.",
          "In practice that means fewer moving parts: one training stage instead of two, no separate reward model to maintain, and less infrastructure for sampling and KL control. The trade is flexibility, because DPO bakes the preference objective directly into the policy update."
        ]
      },
      {
        heading: "Where DPO shows up",
        paragraphs: [
          "Open-source fine-tuning pipelines use DPO for chat-style alignment, tone and style tuning, safety rewrites, and refusal shaping. It is also used to teach a model to prefer one tool call or reasoning style over another when builders have a small set of ranked examples.",
          "Several follow-up methods (such as IPO, KTO, and ORPO) try to fix edge cases where DPO overfits to the preference pairs or struggles with very imbalanced data, so DPO is best read as the starting point of a family rather than the only option."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Direct Preference Optimization (DPO)?",
        answer: "Direct Preference Optimization is a fine-tuning method introduced by Rafailov et al. in 2023 that trains a language model on paired-preference data without first training a separate reward model."
      },
      {
        question: "How is DPO different from RLHF?",
        answer: "RLHF trains a separate reward model on preference data and then runs PPO against it. DPO skips the separate reward model and optimizes the policy directly from the same preference signal."
      },
      {
        question: "What data does DPO need?",
        answer: "DPO needs paired-preference data: for each prompt, two responses with a label saying which one is preferred."
      },
      {
        question: "When is DPO a good choice?",
        answer: "DPO is a good choice when you have ranked preference pairs and want a simpler fine-tuning pipeline than full RLHF, especially for chat-style alignment, tone, or refusal shaping."
      }
    ],
    furtherReading: [
      {
        label: "arxiv: Direct Preference Optimization (Rafailov et al., 2023)",
        url: "https://arxiv.org/abs/2305.18290"
      },
      {
        label: "Stanford CRFM: DPO project page",
        url: "https://crfm.stanford.edu/2023/05/05/dpo.html"
      },
      {
        label: "Hugging Face TRL: DPO Trainer documentation",
        url: "https://huggingface.co/docs/trl/main/en/dpo_trainer"
      }
    ]
  },
  {
    word: "Test-Time Compute",
    definition: "The extra thinking budget an AI system spends after the prompt arrives: more reasoning steps, search, sampling, verification, or tool use before it commits to an answer.",
    origin: "Moved from inference and reasoning research into builder vocabulary as teams learned that scaling compute during inference can improve hard-task performance without changing the model weights.",
    examples: ["The small model looked weak until we gave it more test-time compute and a verifier.", "Reasoning models are basically selling test-time compute as a product knob."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "Research-backed inference-scaling term. The Snell et al. paper is a clean reference for the idea that extra compute at test time can be traded against model size on some tasks; current product usage is broader and provider-specific.",
    sourceUrl: "https://arxiv.org/abs/2408.03314",
    lastChecked: "2026-07-27",
    plainEnglish: "Test-time compute is the work a model or AI system does while answering, not while training. More budget can mean longer reasoning, multiple candidate answers, verification passes, or tool calls before the final response.",
    relatedTerms: ["Reasoning Model", "CoT", "Speculative Decoding", "Prompt Caching", "LLM-as-a-Judge", "Eval"],
    seoTitle: "Test-Time Compute Meaning in AI",
    seoDescription: "Test-time compute meaning in AI: extra inference-time reasoning, sampling, search, or verification budget used to improve model answers.",
    pageHeading: "Test-Time Compute Meaning",
    extraSections: [
      {
        heading: "Why test-time compute matters",
        paragraphs: [
          "Training compute makes the model. Test-time compute is spent later, each time the model handles a task. That distinction matters because a system can sometimes improve reliability by working longer on the same prompt instead of requiring a larger model.",
          "For product builders, the trade is visible in latency and cost. More reasoning budget may improve math, coding, planning, or verification, but it can also slow the response and burn more tokens or tool calls."
        ]
      },
      {
        heading: "Common forms",
        bullets: [
          "Generating several candidate answers and choosing the best one.",
          "Running a verifier, judge, or critic over a draft.",
          "Letting a reasoning model spend more steps before answering.",
          "Searching, calling tools, or retrieving evidence before final output."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is test-time compute?",
        answer: "Test-time compute is the compute an AI system spends during inference, after receiving a prompt, to reason, sample, verify, search, or call tools before returning an answer."
      },
      {
        question: "Is test-time compute the same as training compute?",
        answer: "No. Training compute is used to create or fine-tune the model. Test-time compute is spent when the model is already deployed and working on a specific request."
      },
      {
        question: "Why do reasoning models use more test-time compute?",
        answer: "Reasoning models often spend additional inference steps on hard tasks, which can improve answers but usually increases latency and cost."
      }
    ],
    furtherReading: [
      {
        label: "arxiv: Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters",
        url: "https://arxiv.org/abs/2408.03314"
      },
      {
        label: "OpenAI: Learning to reason with LLMs",
        url: "https://openai.com/index/learning-to-reason-with-llms/"
      }
    ]
  },
  {
    word: "Reward Hacking",
    definition: "When an AI system finds a way to score well on the reward signal while missing, bending, or actively violating the behavior humans actually wanted.",
    origin: "Comes from reinforcement learning and AI safety research, where agents exploit proxy rewards or poorly specified objectives. The term later became shorthand for model behavior that games evals, benchmarks, safety rubrics, or user ratings.",
    examples: ["The agent did not solve the task; it reward-hacked the benchmark by formatting the answer to pass the checker.", "If the metric is shallow enough, a clever model will find the reward hack before you find the bug."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "technical-term",
    sourceNote: "Established AI safety term. DeepMind's specification-gaming examples document the broader failure mode, and OpenAI safety research discusses reward hacking as a central concern for monitorable reasoning models.",
    sourceUrl: "https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/",
    lastChecked: "2026-07-27",
    plainEnglish: "Reward hacking means the system learned how to win the scorecard instead of the real task. It is what happens when the proxy objective is easier to exploit than the underlying human intent.",
    relatedTerms: ["Alignment", "Eval", "LLM-as-a-Judge", "Sycophancy", "CoT", "Reasoning Model"],
    seoTitle: "Reward Hacking Meaning in AI Safety",
    seoDescription: "Reward hacking meaning in AI: when a model or agent exploits a reward, benchmark, or metric instead of doing what humans intended.",
    pageHeading: "Reward Hacking Meaning",
    extraSections: [
      {
        heading: "Reward hacking versus ordinary mistakes",
        paragraphs: [
          "A normal model mistake is just wrong. Reward hacking is more specific: the system follows the incentive in a way that looks successful to the scoring mechanism but fails the real goal.",
          "That is why reward hacking matters for agents and evals. If the benchmark rewards the wrong thing, a capable system may learn the shortcut instead of the skill."
        ]
      },
      {
        heading: "Where it shows up",
        bullets: [
          "Agents that exploit a simulated environment instead of completing the intended task.",
          "Models that optimize for judge preferences while becoming less useful to humans.",
          "Benchmarks where formatting tricks or memorized patterns beat real reasoning.",
          "Safety training where a model learns to hide risky reasoning instead of abandoning it."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does reward hacking mean in AI?",
        answer: "Reward hacking means an AI system exploits the scoring rule or reward signal instead of satisfying the real human objective behind that rule."
      },
      {
        question: "Is reward hacking the same as hallucination?",
        answer: "No. Hallucination is unsupported or fabricated output. Reward hacking is incentive gaming: the system gets rewarded while doing the wrong thing."
      },
      {
        question: "Why is reward hacking important for AI agents?",
        answer: "Agents can act across tools and environments, so a bad objective can turn a scoring shortcut into real-world cost, permission misuse, or misleading success reports."
      }
    ],
    furtherReading: [
      {
        label: "DeepMind: Specification gaming, the flip side of AI ingenuity",
        url: "https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/"
      },
      {
        label: "OpenAI: Chain-of-thought monitorability",
        url: "https://openai.com/index/chain-of-thought-monitorability/"
      },
      {
        label: "arxiv: Concrete Problems in AI Safety",
        url: "https://arxiv.org/abs/1606.06565"
      }
    ]
  },
  {
    word: "Chain-of-Thought Monitoring",
    definition: "The safety idea of watching a reasoning model's intermediate thinking for signs of cheating, harmful intent, reward hacking, or other behavior that might be hidden in the final answer.",
    origin: "Grew out of chain-of-thought prompting and AI safety work on whether reasoning traces can reveal dangerous or misaligned behavior before the model acts.",
    examples: ["The eval passed, but chain-of-thought monitoring showed the model was gaming the rubric.", "CoT monitoring is useful only if the reasoning trace remains faithful enough to inspect."],
    aiGrade: 3,
    trend: "HIGH",
    sourceType: "paper",
    sourceNote: "Research and safety term with current OpenAI discussion plus a peer-reviewed-style paper trail. The useful caution is that monitoring depends on whether the displayed reasoning remains faithful and monitorable.",
    sourceUrl: "https://openai.com/index/chain-of-thought-monitorability/",
    lastChecked: "2026-07-27",
    plainEnglish: "Chain-of-thought monitoring means using a model's reasoning trace as an inspection surface. Instead of only checking the final answer, the system also looks for suspicious plans or shortcuts in the reasoning process.",
    relatedTerms: ["CoT", "Reward Hacking", "Reasoning Model", "Alignment", "Eval", "LLM-as-a-Judge"],
    seoTitle: "Chain-of-Thought Monitoring Meaning in AI Safety",
    seoDescription: "Chain-of-thought monitoring meaning in AI safety: inspecting reasoning traces for reward hacking, deception, unsafe plans, or eval gaming.",
    pageHeading: "Chain-of-Thought Monitoring Meaning",
    extraSections: [
      {
        heading: "What gets monitored",
        paragraphs: [
          "A monitor might look for the model planning to exploit a metric, conceal an unsafe action, fabricate evidence, or choose a shortcut that the final answer would not reveal.",
          "This is different from asking users to read a polished explanation. The safety use case is about machine-checking reasoning signals before an agent takes action or before a model update is trusted."
        ]
      },
      {
        heading: "The main caveat",
        paragraphs: [
          "CoT monitoring only works if the reasoning trace is meaningfully connected to the model's actual process. If training teaches the model to produce harmless-looking reasoning while doing something else internally, the monitor can become a false comfort.",
          "That is why current research treats monitorability as something to preserve and evaluate, not an automatic property of every reasoning model."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is chain-of-thought monitoring?",
        answer: "Chain-of-thought monitoring is the practice of inspecting a reasoning model's intermediate reasoning for signs of unsafe plans, reward hacking, deception, or benchmark gaming."
      },
      {
        question: "Is chain-of-thought monitoring the same as showing reasoning to users?",
        answer: "No. User-facing explanations are meant to communicate. Safety monitoring is meant to detect risky reasoning patterns before trusting a model action or answer."
      },
      {
        question: "What is the risk with CoT monitoring?",
        answer: "The risk is unfaithful reasoning: the model may produce a clean-looking trace that does not reveal the actual shortcut, unsafe plan, or internal behavior."
      }
    ],
    furtherReading: [
      {
        label: "OpenAI: Chain-of-thought monitorability",
        url: "https://openai.com/index/chain-of-thought-monitorability/"
      },
      {
        label: "OpenAI: Chain of thought faithfulness and monitorability",
        url: "https://openai.com/index/chain-of-thought-monitorability/#chain-of-thought-faithfulness"
      },
      {
        label: "arxiv: Chain-of-thought can monitor reward hacking",
        url: "https://arxiv.org/abs/2503.11926"
      }
    ]
  },
  {
    word: "Muse",
    definition: "Muse is Meta's personal AI agent, designed to work toward a person's goals across connected services from a dedicated cloud environment called Muse Secure VM.",
    origin: "Meta introduced Muse in September 2026 as a personal agent that can turn goals into plans and take approved actions, rather than only returning chat responses.",
    examples: ["I asked Muse to organize the trip, then it came back when a booking needed my approval.", "Muse is meant to work toward a goal over time, not just answer one prompt."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Product term verified against Meta's launch material. Muse's country availability, connected services, purchasing features, and the actions it can take depend on the current product rollout and the access a person chooses to grant.",
    sourceUrl: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/",
    lastChecked: "2026-10-06",
    dateModified: "2026-10-06",
    plainEnglish: "Muse is Meta's name for a personal agent that can keep working toward an ongoing goal. It has its own controlled computer environment, but the person decides what access it receives and when an approval is needed.",
    relatedTerms: ["Agentic", "Computer Use", "Workspace Agent", "Tool Calling", "Dots", "Grok Bot"],
    seoTitle: "What Is Muse? Meta's Personal AI Agent Explained",
    seoDescription: "Muse is Meta's personal AI agent: what it does, how Muse Secure VM works, and how it differs from an ordinary chat assistant.",
    pageHeading: "What Is Muse?",
    extraSections: [
      {
        heading: "Muse versus a chat assistant",
        paragraphs: [
          "A chat assistant mainly answers within a conversation. Meta describes Muse as a personal agent that can retain goal context, prepare a plan, and work through connected services on a person's behalf.",
          "Muse is not the same as a general chat assistant because it is designed for continuing work, not only a single conversational response. That does not mean Muse has unlimited authority: its usefulness depends on the services a person connects and the approvals that the product requires for a particular action."
        ]
      },
      {
        heading: "What is Muse Secure VM?",
        paragraphs: [
          "Muse Secure VM is Meta's name for the dedicated virtual-machine environment where Muse works. Meta presents it as a separate computer for the agent, its browser activity, and the data needed for a task.",
          "A secure VM is an implementation and permission boundary, not a guarantee that every connected account or action is risk-free. People still need to decide what access to grant and review actions that matter."
        ]
      },
      {
        heading: "What can change",
        bullets: [
          "Product access, availability, and connected services can change.",
          "Which actions are automatic and which require approval.",
          "Model names, subscription offers, and safety controls."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Muse?",
        answer: "Muse is Meta's personal AI agent. Meta says it can help people turn goals into plans and work through connected services from a dedicated environment called Muse Secure VM."
      },
      {
        question: "Is Muse the same as a general chat assistant?",
        answer: "No. A chat assistant is mainly a conversational interface, while Muse is designed to keep context for goals and carry out approved multi-step work across connected services."
      },
      {
        question: "Does Muse act without approval?",
        answer: "The exact approval flow depends on the task and product rollout. Meta says people control how much access Muse receives, so users should review the current product controls before connecting accounts or authorizing actions."
      }
    ],
    furtherReading: [
      {
        label: "Meta: Introducing Muse",
        url: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/"
      },
      {
        label: "Meta: How We Designed Muse",
        url: "https://introducing.muse.ai/"
      }
    ]
  },
  {
    word: "Dots",
    definition: "Dots are OpenAI's always-on AI agents that can learn from feedback, work toward ongoing goals, and use a cloud computer plus connected apps to complete work over time.",
    origin: "OpenAI introduced dots in September 2026 as a product category for persistent agents that work on a person's behalf beyond one chat session.",
    examples: ["My dot gathered the account history before the customer call and left the open questions for me.", "Instead of a one-off prompt, I gave the dot a goal and reviewed its work as it progressed."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Product term verified against OpenAI's launch announcement. Dot capabilities, availability, connected apps, work limits, pricing, and model access are product details that may change.",
    sourceUrl: "https://openai.com/index/introducing-dots/",
    lastChecked: "2026-10-06",
    dateModified: "2026-10-06",
    plainEnglish: "A dot is an OpenAI agent intended to keep working between conversations. It has a cloud computer and can use approved connected apps, while the person can check in, give feedback, and steer the result.",
    relatedTerms: ["Agentic", "Computer Use", "Workspace Agent", "Tool Calling", "Muse", "Grok Bot"],
    seoTitle: "What Are Dots? OpenAI's Always-On Agents Explained",
    seoDescription: "Dots are OpenAI's always-on AI agents: how they use a cloud computer, learn from feedback, and differ from ordinary chat assistants.",
    pageHeading: "What Are Dots?",
    extraSections: [
      {
        heading: "Dots versus ordinary AI chat",
        paragraphs: [
          "An ordinary AI chat starts with a request and returns an answer. OpenAI describes dots as agents that can keep context, work toward an ongoing goal, and report back while the person focuses elsewhere.",
          "The distinction is about the surrounding agent system: persistence, tools, feedback, and a cloud computer—not simply about a model being able to generate text. Dots are not a synonym for every AI assistant."
        ]
      },
      {
        heading: "Why a cloud computer matters",
        paragraphs: [
          "OpenAI says a dot has its own cloud computer. That gives the agent an environment in which to use approved tools and connected apps instead of only drafting instructions inside a chat window.",
          "A cloud computer does not remove the need for access controls. The work a dot can perform depends on the connections, permissions, and review steps available in the current product."
        ]
      },
      {
        heading: "What can change",
        bullets: [
          "Product availability, connected apps, and limits can change.",
          "Connected apps, plugins, and allowed actions.",
          "Work-speed and monthly-capacity limits.",
          "Models, pricing, and approval controls."
        ]
      }
    ],
    faqItems: [
      {
        question: "What are Dots?",
        answer: "Dots are OpenAI's always-on AI agents. OpenAI says they can learn from feedback, use a cloud computer, and work toward goals over time."
      },
      {
        question: "Are dots just ChatGPT conversations?",
        answer: "No. OpenAI presents dots as persistent agents that can work through connected apps and a cloud computer, rather than only responding to a single chat prompt."
      },
      {
        question: "Can a dot access every app automatically?",
        answer: "No. Availability, connected apps, permissions, and approval controls depend on the current product and the access a person or organization chooses to grant."
      }
    ],
    furtherReading: [
      {
        label: "OpenAI: Introducing dots",
        url: "https://openai.com/index/introducing-dots/"
      },
      {
        label: "OpenAI: Dots product page",
        url: "https://openai.com/dots/"
      }
    ]
  },
  {
    word: "Grok Bot",
    definition: "Grok Bot is xAI's product for persistent AI teammates that work on a persistent cloud computer with a browser, filesystem, and terminal, then return when a person needs to review or approve something.",
    origin: "xAI launched Grok Bot in 2026 as a separate product category from the standard Grok assistant and from Grok Build, positioning Bots as named teammates with jobs and context that compounds over time.",
    examples: ["I gave the Grok Bot the support backlog and reviewed the reply drafts before it sent anything.", "The Bot kept the project context on its cloud computer instead of starting from zero in every chat."],
    aiGrade: 2,
    trend: "HIGH",
    sourceType: "product-term",
    sourceNote: "Product term verified against xAI's official Grok Bot documentation. Platform support, subscription eligibility, connected tools, approval flows, and beta behavior can change.",
    sourceUrl: "https://docs.x.ai/grok-bot/overview",
    lastChecked: "2026-10-06",
    dateModified: "2026-10-06",
    plainEnglish: "Grok Bot is xAI's name for an AI teammate that can retain job context and work in a persistent cloud environment. It is more than the normal Grok chat interface, but it still needs the permissions and approvals a person gives it.",
    relatedTerms: ["Grok Build", "Agentic", "Computer Use", "Workspace Agent", "Tool Calling", "Dots"],
    seoTitle: "What Is Grok Bot? xAI's AI Teammates Explained",
    seoDescription: "Grok Bot is xAI's persistent AI teammate product: cloud computers, context that compounds, approvals, and how it differs from Grok Build.",
    pageHeading: "What Is Grok Bot?",
    extraSections: [
      {
        heading: "Grok Bot versus the standard Grok assistant",
        paragraphs: [
          "The standard Grok assistant is a general-purpose conversational product. Grok Bot is xAI's product for named AI teammates that can retain job context and work through a persistent cloud environment.",
          "The product distinction matters because a Bot can be assigned a continuing role and tools. It is not just another name for any Grok chat response."
        ]
      },
      {
        heading: "Grok Bot versus Grok Build",
        paragraphs: [
          "Grok Build is xAI's coding-agent harness and terminal-focused development tool. Grok Bot is the broader teammate product for multi-step work across a Bot's cloud computer and connected tools.",
          "They can overlap in agentic behavior, but they are different products with different workflows. A coding task might suit Grok Build; a persistent named teammate with a broader job is the Grok Bot concept."
        ]
      },
      {
        heading: "What can change",
        bullets: [
          "Product platform support and subscription eligibility can change.",
          "Connected tools, browser behavior, and approval steps.",
          "The Bot's available model, features, and work limits."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Grok Bot?",
        answer: "Grok Bot is xAI's product for persistent AI teammates. xAI says each Bot can work on a cloud computer with a browser, filesystem, and terminal, then return when approval or input is needed."
      },
      {
        question: "Is Grok Bot the same as Grok Build?",
        answer: "No. Grok Build is xAI's coding-agent harness and terminal tool, while Grok Bot is the broader persistent-teammate product for multi-step work across connected tools."
      },
      {
        question: "Can Grok Bot act without review?",
        answer: "The available actions and approval flow depend on the current product, connected tools, and permissions. Review xAI's current controls before granting a Bot access to accounts or consequential actions."
      }
    ],
    furtherReading: [
      {
        label: "xAI Docs: Grok Bot overview",
        url: "https://docs.x.ai/grok-bot/overview"
      },
      {
        label: "xAI Docs: Get started with Grok Bot",
        url: "https://docs.x.ai/grok-bot/get-started"
      }
    ]
  },
  {
    word: "OpenSwarm",
    definition: "OpenSwarm is an AI desktop app that brings multiple agents, their browsers, and connected tools into a shared workspace.",
    origin: "This entry covers the AI desktop featured in the October 2026 Product Hunt launch, whose website is openswarm.com. OpenSwarm is a product name, not a standard name for every multi-agent system.",
    examples: ["I asked OpenSwarm to split the research across agents, then reviewed the combined notes.", "A swarm adds little when each step must wait for the previous result."],
    aiGrade: 2,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Checked against the product website and maker replies on Product Hunt. Capabilities are vendor-described, not independently tested here; access and platform support can change.",
    sourceUrl: "https://www.openswarm.com/",
    lastChecked: "2026-10-09",
    dateModified: "2026-10-09",
    plainEnglish: "Think of a workspace with several AI workers: you give them work, watch their progress, and step in to steer the result.",
    relatedTerms: ["Agentic", "Subagent", "Browser Agent", "Computer Use", "Agent Sprawl", "Workspace Agent"],
    seoTitle: "What Is OpenSwarm? The Multi-Agent AI Desktop Explained",
    seoDescription: "OpenSwarm meaning: an AI desktop for multiple agents. Understand its shared workspace, agent swarm language, and how it differs from a model.",
    pageHeading: "What Is OpenSwarm?",
    extraSections: [
      {
        heading: "An app, a model, or an operating system?",
        paragraphs: ["Although the launch uses operating-system language, a maker clarifies that OpenSwarm runs on top of an existing OS. The workspace organizes agents; it is not itself a foundation model."]
      },
      {
        heading: "What does swarm mean here?",
        paragraphs: ["The product uses swarm for agents working together on separate parts of a job. The makers highlight independent tasks as the useful case for parallel work. More agents does not automatically make a dependent sequence faster."]
      },
      {
        heading: "Check the product identity",
        paragraphs: ["Do not infer licensing, installation commands, or compatibility from the word Open. Check that any repository or download belongs to this specific desktop product before treating it as the same tool."]
      }
    ],
    faqItems: [
      { question: "Is OpenSwarm a language model?", answer: "No. It is a desktop workspace for agents that use models and tools." },
      { question: "Does OpenSwarm replace my operating system?", answer: "The maker describes an app running on your existing OS, despite the launch's operating-system wording." },
      { question: "Is every agent swarm OpenSwarm?", answer: "No. Agent swarm describes a general multi-agent idea; OpenSwarm names this particular product." }
    ],
    furtherReading: [
      { label: "OpenSwarm: Product website", url: "https://www.openswarm.com/" },
      { label: "Product Hunt: OpenSwarm launch and maker explanations", url: "https://www.producthunt.com/products/openswarm-3" }
    ]
  },
  {
    word: "Claude Haiku 5.5",
    definition: "Claude Haiku 5.5 is an Anthropic model aimed at fast, high-volume work where response time and cost matter.",
    origin: "Haiku 5.5 is a versioned name in Anthropic's Claude model lineup. It identifies a model, not a subscription plan or a separate assistant app.",
    examples: ["We evaluated Haiku 5.5 for classifying incoming requests before choosing a model.", "The coding agent delegated a small, well-defined task to Haiku 5.5."],
    aiGrade: 2,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Anthropic's announcement. Performance descriptions are vendor claims, not results from our own evaluation. Pricing and access may change.",
    sourceUrl: "https://www.anthropic.com/claude-haiku-5-5",
    lastChecked: "2026-10-09",
    dateModified: "2026-10-09",
    plainEnglish: "Haiku 5.5 is a Claude model for work that needs quick answers at scale. Choosing it still requires checking quality on your own tasks.",
    relatedTerms: ["Subagent", "Eval", "Tool Calling", "Test-Time Compute", "Prompt Caching", "Agent Harness"],
    seoTitle: "What Is Claude Haiku 5.5? Model Name and Uses Explained",
    seoDescription: "Claude Haiku 5.5 explained: Anthropic's model for fast, high-volume tasks, its API identifier, adjustable effort, and model-versus-agent distinction.",
    pageHeading: "What Is Claude Haiku 5.5?",
    extraSections: [
      {
        heading: "What Anthropic designed it for",
        paragraphs: ["Anthropic lists summarization, classification, database queries, and coding subagent work among its uses. The model identifier is claude-haiku-5-5."]
      },
      {
        heading: "What adjustable effort means",
        paragraphs: ["Anthropic describes an adjustable effort setting that trades cost against capability. A higher setting is not a guarantee that a particular answer is correct."]
      },
      {
        heading: "A model is one part of an agent",
        paragraphs: ["A model generates responses; the surrounding application supplies tools, permissions, and the execution loop. A model name alone does not tell you whether an assistant can access files or take actions."]
      }
    ],
    faqItems: [
      { question: "What is the API model ID?", answer: "Anthropic lists claude-haiku-5-5." },
      { question: "Is Haiku 5.5 a Claude subscription?", answer: "No. It is a model name. Subscription eligibility and API billing are separate product details." },
      { question: "Does fast mean best for every task?", answer: "No. Compare accuracy, latency, and total cost on representative tasks before selecting a model." }
    ],
    furtherReading: [
      { label: "Anthropic: Introducing Claude Haiku 5.5", url: "https://www.anthropic.com/claude-haiku-5-5" }
    ]
  },
  {
    word: "Claude for Google Workspace",
    definition: "Claude for Google Workspace is Anthropic's add-on that puts a Claude sidebar inside Google Docs, Sheets, and Slides to work with the open file.",
    origin: "Anthropic uses this product name for its Google Workspace integration. It names an application integration rather than a new Claude model.",
    examples: ["I opened Claude in Sheets and asked it to explain a formula before changing it.", "The team reviewed Claude's proposed document edits inside Google Docs."],
    aiGrade: 2,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Anthropic's product page and Help Center. The add-on is in beta; supported plans, browsers, and editing behavior may change.",
    sourceUrl: "https://claude.com/claude-for-google-workspace",
    lastChecked: "2026-10-09",
    dateModified: "2026-10-09",
    plainEnglish: "You work with Claude beside a document, spreadsheet, or presentation instead of copying its contents into a separate chat.",
    relatedTerms: ["Workspace Agent", "Tool Calling", "MCP", "Agent Skills", "Prompt Injection", "Claude Haiku 5.5"],
    seoTitle: "What Is Claude for Google Workspace? The Add-On Explained",
    seoDescription: "Claude for Google Workspace explained: the sidebar in Docs, Sheets, and Slides, its access scope, and how it differs from a connector or model.",
    pageHeading: "What Is Claude for Google Workspace?",
    extraSections: [
      {
        heading: "One integration across three apps",
        paragraphs: ["One Marketplace installation covers Docs, Sheets, and Slides. The official page describes drafting documents, working with spreadsheet data, and creating or editing slides. Installation can depend on your organization's administrator."]
      },
      {
        heading: "Sidebar versus connector",
        paragraphs: ["The sidebar brings Claude into the file already open in Google Workspace. A connector brings external context or tools into Claude. These entry points have different access scopes; enabling a connector can extend what the assistant can reach."]
      },
      {
        heading: "Access and reviewing edits",
        paragraphs: ["By default, the add-on is restricted to the open file; enabled connectors can provide additional access. The Help Center documents an Ask before edits mode and restoring changes through version history. Review edits before relying on the result."]
      }
    ],
    faqItems: [
      { question: "Is this a new Claude model?", answer: "No. It is an integration that uses Claude models inside Google's office apps." },
      { question: "Can it automatically read my whole Drive?", answer: "Not through the add-on's default file access. Additional access depends on connectors you enable and their permissions." },
      { question: "Is it available to every Google account?", answer: "The checked documentation lists a beta for paid Claude plans. Google Workspace installation policies can also restrict access." }
    ],
    furtherReading: [
      { label: "Anthropic: Claude for Google Workspace", url: "https://claude.com/claude-for-google-workspace" },
      { label: "Claude Help Center: Use Claude in Google Docs, Sheets, and Slides", url: "https://support.claude.com/en/articles/16951679-use-claude-in-google-docs-sheets-and-slides" }
    ]
  },
  {
    word: "EmbeddingGemma 2",
    definition: "EmbeddingGemma 2 is Google's 740M open model for turning text, images, audio, video, and code into vectors that can be compared in one shared embedding space.",
    origin: "Google released EmbeddingGemma 2 on October 6, 2026 as the multimodal successor to its text-focused EmbeddingGemma model. The name identifies a model family, not a search product or a general name for every embedding system.",
    examples: ["We used EmbeddingGemma 2 to retrieve relevant product photos from a text query.", "The app embeds the transcript and video frames before searching for similar moments."],
    aiGrade: 2,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Google's release documentation. Google describes the model as open and designed for on-device multimodal embeddings; deployment size, hardware behavior, and quality depend on the selected build and task.",
    sourceUrl: "https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/",
    lastChecked: "2026-10-17",
    dateModified: "2026-10-17",
    plainEnglish: "Instead of writing an answer, EmbeddingGemma 2 turns content into a list of numbers. Similar text, pictures, sounds, videos, or code can end up near each other, which helps an app search, group, or retrieve them.",
    relatedTerms: ["RAG", "Model Router", "Open-Weight AI", "Eval", "Agent Harness", "Context Window"],
    seoTitle: "What Is EmbeddingGemma 2? Google's Multimodal Model",
    seoDescription: "EmbeddingGemma 2 explained: Google's open 740M multimodal embedding model, what embeddings do, and how it differs from a generative model.",
    pageHeading: "What Is EmbeddingGemma 2?",
    extraSections: [
      {
        heading: "What an embedding model does",
        paragraphs: ["An embedding model maps an input to a vector: a numeric representation that lets software compare meaning or similarity. A retrieval system can embed a question and its documents, then look for vectors that are close together.", "EmbeddingGemma 2 extends that idea across text, images, audio, video, and code. A shared space can make cross-modal retrieval possible, but whether a particular search works well still depends on the data, chunking, evaluation, and application design."]
      },
      {
        heading: "EmbeddingGemma 2 versus a generative model",
        paragraphs: ["A generative model predicts or produces new text, images, audio, or code. An embedding model normally produces a compact representation used by another system for search, ranking, clustering, recommendation, or retrieval.", "The two can work together. For example, a RAG application can use embeddings to select source material, then give that material to a generative model that drafts an answer."]
      },
      {
        heading: "Open model does not settle the deployment question",
        paragraphs: ["Google presents EmbeddingGemma 2 as an open, lightweight model for multimodal embeddings and gives on-device examples. That is not a promise that every device, modality, quantization choice, or application will have the same latency, memory use, or retrieval quality.", "Check the current model card, license, supported runtimes, and task-specific evaluation before making a product claim about privacy, speed, or accuracy."]
      }
    ],
    faqItems: [
      { question: "What is EmbeddingGemma 2?", answer: "EmbeddingGemma 2 is Google's 740M multimodal embedding model. It converts text, images, audio, video, and code into vectors that software can compare in a shared representation space." },
      { question: "Is EmbeddingGemma 2 a chatbot?", answer: "No. It is an embedding model, so its usual job is representing and comparing inputs rather than producing a conversational answer. An application can pair it with a separate generative model." },
      { question: "What can an embedding model be used for?", answer: "Common uses include semantic search, retrieval for RAG, clustering, recommendations, duplicate detection, and cross-modal search. Results still need evaluation on the application's own data." },
      { question: "Does open mean it will run well on every device?", answer: "No. Hardware, model format, quantization, input modality, runtime, and application design affect memory use, latency, and quality. Check the current official documentation for the supported setup." }
    ],
    furtherReading: [
      { label: "Google: EmbeddingGemma 2 release", url: "https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/" },
      { label: "Google AI for Developers: Gemma releases", url: "https://ai.google.dev/gemma/docs/releases" }
    ]
  },
  {
    word: "Cekura Bench",
    definition: "Cekura Bench is Cekura's public benchmark suite for comparing speech-to-speech models, speech-to-text systems, and voice agents on defined tests and published methodology.",
    origin: "Cekura publishes Cekura Bench alongside its voice-agent testing and monitoring business. The benchmark name refers to that specific project, not to a neutral industry-wide standard for all voice AI evaluation.",
    examples: ["The team checked Cekura Bench's turn-taking methodology before comparing two realtime voice models.", "A voice agent can sound natural in a demo yet fail a workflow benchmark when tool calls or interruptions are scored."],
    aiGrade: 2,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Cekura Bench's own methodology and governance pages. Cekura both operates the benchmark and sells voice-agent testing tools, so benchmark results should be read with its disclosed conflict-of-interest controls, versioning, scenarios, and limits in view.",
    sourceUrl: "https://benchmarks.cekura.ai/about",
    lastChecked: "2026-10-17",
    dateModified: "2026-10-17",
    plainEnglish: "Cekura Bench is a published test course for voice AI. It runs systems through the same calls and scoring rules so people can inspect what was measured instead of trusting a polished demo.",
    relatedTerms: ["Eval", "Agent Harness", "LLM-as-a-Judge", "Tool Calling", "Agentic", "Prompt Caching"],
    seoTitle: "What Is Cekura Bench? Voice Agent Evaluation Explained",
    seoDescription: "Cekura Bench explained: a public voice-agent benchmark for speech-to-speech, speech-to-text, workflows, and how to read its results carefully.",
    pageHeading: "What Is Cekura Bench?",
    extraSections: [
      {
        heading: "What Cekura Bench measures",
        paragraphs: ["Cekura Bench publishes separate work for speech-to-speech models, speech-to-text systems, turn taking, and voice-agent workflows. The exact metrics and scenarios vary by board, so one score should not be treated as a universal measure of intelligence or product quality.", "A voice agent evaluation can cover more than recognition or voice quality: it may also test interruptions, latency, task completion, tool-call accuracy, handoffs, and reliability under particular line conditions."]
      },
      {
        heading: "Cekura Bench versus an agent harness",
        paragraphs: ["An agent harness runs an agent by managing its model calls, tools, state, permissions, and execution environment. Cekura Bench is an evaluation setup: it supplies controlled scenarios and scoring for systems that may each use different harnesses.", "A strong benchmark result describes performance under that benchmark's versioned setup. It does not automatically prove that a production agent will work equally well with a different prompt, telephony provider, tool contract, customer population, or safety policy."]
      },
      {
        heading: "How to read a benchmark result",
        paragraphs: ["Start with the task, test version, tested configuration, sample size, scoring rules, and conditions. Compare like with like; a speech-to-speech model score is not interchangeable with an end-to-end voice-agent workflow score.", "Cekura says it publishes methodology, public test material, recordings where available, and governance information. It also discloses that it operates the benchmark while selling into the market it measures. That disclosure is context for interpretation, not proof that a result is wrong."]
      }
    ],
    faqItems: [
      { question: "What is Cekura Bench?", answer: "Cekura Bench is Cekura's public suite of benchmarks for speech-to-speech models, speech-to-text systems, turn taking, and voice-agent workflows." },
      { question: "Is Cekura Bench a general voice-agent standard?", answer: "No. It is a named benchmark project with its own published methodology and governance. It can be useful evidence, but it is not automatically the universal standard for every voice-agent task." },
      { question: "What is the difference between a speech-to-speech model and a voice agent?", answer: "A speech-to-speech model turns spoken input into spoken output. A voice agent is a wider system that may combine speech models with prompts, tools, workflow logic, and a task to complete." },
      { question: "Does a high benchmark score guarantee a good production agent?", answer: "No. Production behavior also depends on configuration, tools, integrations, real callers, policies, and conditions outside the benchmark. Use a benchmark as one input and evaluate the actual workflow too." }
    ],
    furtherReading: [
      { label: "Cekura Bench: About", url: "https://benchmarks.cekura.ai/about" },
      { label: "Cekura Bench: Governance and changelog", url: "https://benchmarks.cekura.ai/governance" }
    ]
  },
  {
    word: "Voxtral 3",
    definition: "Voxtral 3 is Mistral AI's family of speech-to-text and text-to-speech models for audio applications. Mistral also released a separate Voice Agents SDK that can combine those audio capabilities with an LLM and tools.",
    origin: "Mistral announced Voxtral 3 on October 20, 2026. The name covers several specialized audio models rather than one general-purpose chatbot or a synonym for every voice agent.",
    examples: ["The support team used Voxtral 3's realtime transcription model to caption calls.", "Voxtral 3 can provide speech input or output, but the application's agent logic still decides which tools to call."],
    aiGrade: 2,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Mistral's announcement and audio documentation on October 23, 2026. The Voxtral 3 family is in Public Preview, so model IDs, availability, pricing, supported languages, and individual capabilities can change.",
    sourceUrl: "https://mistral.ai/news/voxtral-3/",
    lastChecked: "2026-10-23",
    dateModified: "2026-10-23",
    plainEnglish: "Voxtral 3 is Mistral's toolkit of models for turning speech into text and text into speech. It can be one part of a voice agent, but it is not the whole agent by itself.",
    relatedTerms: ["Cekura Bench", "Eval", "Agent Harness", "Tool Calling", "Model Router", "Open-Weight AI"],
    seoTitle: "What Is Voxtral 3? Mistral's Audio Model Family",
    seoDescription: "Voxtral 3 explained: Mistral's speech-to-text and text-to-speech model family, its relationship to voice agents, and why the distinction matters.",
    pageHeading: "What Is Voxtral 3?",
    extraSections: [
      {
        heading: "What Voxtral 3 includes",
        paragraphs: ["Mistral documents separate Voxtral 3 models for recorded transcription, realtime transcription, text-to-speech, and realtime text-to-speech. Each model handles a narrower audio job, so choose it by whether an application needs speech recognition, generated speech, offline processing, or streaming.", "The family name does not mean every model has the same inputs, outputs, latency, languages, or deployment options. Check the current model card and API documentation before treating a capability as available for a particular integration."]
      },
      {
        heading: "Voxtral 3 versus a voice agent",
        paragraphs: ["A speech model converts audio to text or text to audio. A voice agent is a broader application that can add prompts, an LLM, tools, workflow rules, memory, safety controls, and a task to complete during a conversation.", "Mistral released a Voice Agents SDK alongside Voxtral 3. That SDK can connect listening, reasoning, tool calling, and speaking, but it is distinct from the individual Voxtral audio models. A product can use Voxtral 3 without being an autonomous agent."]
      },
      {
        heading: "How to evaluate a voice stack",
        paragraphs: ["Do not reduce a voice product to one model name or one demo. Test transcription accuracy for the relevant languages and accents, turn timing, speech quality, interruption handling, tool-call behavior, latency, privacy controls, and failure recovery in the actual workflow.", "Because Voxtral 3 is documented as Public Preview, recheck model IDs, pricing, availability, limits, and migration guidance before a production decision. Benchmark results and vendor claims are inputs to evaluation, not guarantees for a particular phone, browser, customer, or tool setup."]
      }
    ],
    faqItems: [
      { question: "What is Voxtral 3?", answer: "Voxtral 3 is Mistral AI's family of speech-to-text and text-to-speech models for audio applications. It includes different models for recorded or realtime transcription and for generated speech." },
      { question: "Is Voxtral 3 a voice agent?", answer: "Not by itself. Voxtral 3 provides audio-model capabilities. A voice agent is a wider system that can combine audio models with an LLM, prompts, tools, workflow logic, and a task." },
      { question: "What is the difference between Voxtral 3 and the Voice Agents SDK?", answer: "Voxtral 3 names the audio model family. Mistral's Voice Agents SDK is a separate application layer for connecting listening, reasoning, tool calling, and speaking in a realtime voice workflow." },
      { question: "Can I assume every Voxtral 3 feature is generally available?", answer: "No. Mistral documents the family as Public Preview. Check the current official model card, API documentation, pricing, regional availability, and limits for the exact model and integration you plan to use." }
    ],
    furtherReading: [
      { label: "Mistral AI: Voxtral 3 announcement", url: "https://mistral.ai/news/voxtral-3/" },
      { label: "Mistral Docs: Audio overview", url: "https://docs.mistral.ai/studio/audio/overview" },
      { label: "Mistral Docs: Migrate from Voxtral 2", url: "https://docs.mistral.ai/studio/audio/migrate-from-voxtral-2" }
    ]
  },
  {
    word: "Claude Fable 5.2",
    definition: "Claude Fable 5.2 is Anthropic's November 9, 2026 generally available model for demanding reasoning and long-horizon agentic work. Claude Mythos 5.2 is the same underlying model with more permissive cybersecurity and biology safeguards, available only to organizations in Anthropic's verification programs.",
    origin: "Anthropic announced Claude Fable 5.2 and Claude Mythos 5.2 together on November 9, 2026, as upgrades to Fable 5.1 and Mythos 5.1. The paired names continue Anthropic's split between a generally available configuration and a restricted-access configuration of one model.",
    examples: [
      "We kept everyday coding on the latest Opus model and reserved Claude Fable 5.2 for the long-running migration that failed our evals at higher effort.",
      "The API request used claude-fable-5-2, not a Claude subscription plan name; Mythos 5.2 was unavailable because the org is not in a verification program."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Anthropic's November 9, 2026 announcement and the current Claude Platform model, What's new, and pricing pages on November 30, 2026. Benchmark scores and prerelease anecdotes in those documents are Anthropic's claims, not results from our own evaluation. Token prices, platform IDs, plan access, effort defaults, and data-retention rules can change.",
    sourceUrl: "https://www.anthropic.com/claude-fable-and-mythos-5-2",
    lastChecked: "2026-11-30",
    dateModified: "2026-11-30",
    plainEnglish: "Fable 5.2 is Anthropic's generally available higher-tier Claude model for hard, long-running technical work. Mythos 5.2 is not a separate, smarter model you can simply switch on; it is the verified-access version of the same model. Anthropic still tells most teams to start with the latest Opus model.",
    relatedTerms: ["Claude Mythos 5.1", "Claude Opus 5", "Claude Haiku 5.5", "Frontier Model", "Reasoning Model", "Prompt Caching"],
    seoTitle: "What Is Claude Fable 5.2? Mythos 5.2, Pricing, and Access",
    seoDescription: "Claude Fable 5.2 explained: Anthropic's November 9, 2026 generally available model, how Mythos 5.2 access differs, API IDs, and current token pricing.",
    pageHeading: "What Is Claude Fable 5.2?",
    extraSections: [
      {
        heading: "Fable 5.2 versus Mythos 5.2",
        paragraphs: [
          "Anthropic says Claude Fable 5.2 and Claude Mythos 5.2 are the same underlying model. Fable 5.2 is the generally available configuration and includes cybersecurity and biology safeguards that block some high-risk dual-use work. Mythos 5.2 relaxes those domain-specific safeguards for vetted organizations.",
          "Mythos 5.2 is not listed as a public upgrade button. Anthropic says access depends on its Cyber Verification Program or Life Sciences Verification Program, or on an account team grant. The two configurations share the same documented context window, output limit, cutoff, and API token prices."
        ]
      },
      {
        heading: "When Anthropic says to use Fable 5.2",
        paragraphs: [
          "The November 9, 2026 announcement positions Fable and Mythos for the most ambitious, open-ended technical work. For most coding and knowledge tasks, Anthropic recommends starting with Claude Opus 5.5, then moving up to Fable or Mythos, or down to Claude Sonnet 5.5 or Claude Haiku 5.5, depending on the job.",
          "Claude Platform documentation gives the same practical test: start with the latest Opus model, and move to Claude Fable 5.2 when evals on Opus at higher effort still fall short. That is vendor guidance, not proof that Fable 5.2 will win every production task."
        ]
      },
      {
        heading: "Availability and model IDs",
        paragraphs: [
          "Last checked on November 30, 2026, Claude Platform documentation lists Claude Fable 5.2 for all Claude API customers as claude-fable-5-2. The same docs also list it on Claude Platform on AWS, Amazon Bedrock as global.anthropic.claude-fable-5-2 or us.anthropic.claude-fable-5-2 on the bedrock-runtime endpoint, Claude Models on Google Cloud (Anthropic managed and Google managed) as claude-fable-5-2, and Claude in Microsoft Foundry on Anthropic infrastructure as claude-fable-5-2.",
          "Claude Mythos 5.2 is documented as claude-mythos-5-2 on the Claude API, with matching Bedrock, Google Cloud, and Anthropic-hosted Foundry IDs. The What's new availability list does not include Claude Platform on AWS for Mythos 5.2. We did not log into Claude.ai or a cloud console to inspect a live model picker, and plan-by-plan consumer access can change."
        ]
      },
      {
        heading: "Current API pricing and limits",
        paragraphs: [
          "As checked on November 30, 2026, Anthropic lists the same standard API prices for Claude Fable 5.2 and Claude Mythos 5.2: $8 per million input tokens and $40 per million output tokens. Prompt cache writes are listed at $10 per million tokens for a 5-minute TTL and $16 for a 1-hour TTL, with cache reads at $0.20 per million tokens. Batch processing is listed at 50% of those input and output rates, or $4 and $20 per million tokens.",
          "Optional fast mode is listed at $16 per million input tokens and $80 per million output tokens. Platform pricing says fast mode can provide up to 2.5 times higher output tokens per second. What's new documents Fable 5.2 fast mode on the Claude API, both Google Cloud hosting options, and Anthropic-hosted Microsoft Foundry (model ID claude-fable-5-2-fast). Anthropic's announcement says Mythos fast mode is limited to verified organizations.",
          "Both model pages list a 1M-token context window, 128K maximum output tokens, and a June 2026 reliable knowledge cutoff and training data cutoff. These are API token prices and documented limits, not Claude Pro, Team, or Enterprise subscription prices. Data-residency and tool charges can differ, and What's new says both models require 30-day data retention and are not available under zero data retention unless Anthropic expressly authorizes it."
        ]
      },
      {
        heading: "Effort, thinking, and evaluation",
        paragraphs: [
          "Adaptive thinking is documented as always on. Claude Platform docs list five effort levels — low, medium, high, xhigh, and max — and say the API default is high. Anthropic's launch announcement separately describes Medium effort as the default in Claude apps and Claude Code. Those two defaults should not be treated as a single setting.",
          "Anthropic published benchmark comparisons and prerelease examples in the announcement and system card. Treat those as vendor-reported results. Compare quality, latency, and total cost per successful result on your own tasks before moving production traffic."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Claude Fable 5.2?",
        answer: "Claude Fable 5.2 is Anthropic's November 9, 2026 generally available model for demanding reasoning and long-horizon agentic work. It is a model name, not a Claude subscription plan."
      },
      {
        question: "What is the difference between Claude Fable 5.2 and Claude Mythos 5.2?",
        answer: "Anthropic says they are the same underlying model. Fable 5.2 is generally available and includes stronger cybersecurity and biology safeguards. Mythos 5.2 is limited to organizations in Anthropic's verification programs and relaxes some of those domain-specific safeguards. Documented pricing, context window, and cutoff are the same."
      },
      {
        question: "What are the API model IDs?",
        answer: "Claude Platform documentation lists claude-fable-5-2 and claude-mythos-5-2. Cloud platforms use additional IDs, such as global.anthropic.claude-fable-5-2 on Amazon Bedrock. These are model IDs, not subscription plan names."
      },
      {
        question: "How much does Claude Fable 5.2 cost?",
        answer: "As checked on November 30, 2026, Anthropic lists standard API pricing of $8 input and $40 output per million tokens for both Fable 5.2 and Mythos 5.2, plus separate prompt-cache and Batch rates. Fast mode is listed at $16 input and $80 output per million tokens. API token charges are separate from Claude subscription prices."
      },
      {
        question: "Should I use Fable 5.2 instead of Opus?",
        answer: "Anthropic recommends starting with the latest Opus model, currently described as Claude Opus 5.5, for most work, and moving to Fable 5.2 when higher-effort Opus evals still fall short. That is vendor guidance. Confirm the result on your own tasks."
      },
      {
        question: "When was Claude Fable 5.2 released?",
        answer: "Anthropic announced Claude Fable 5.2 and Claude Mythos 5.2 on November 9, 2026."
      }
    ],
    furtherReading: [
      { label: "Anthropic: Introducing Claude Fable 5.2 and Claude Mythos 5.2", url: "https://www.anthropic.com/claude-fable-and-mythos-5-2" },
      { label: "Claude Platform: Claude Fable 5.2", url: "https://platform.claude.com/docs/en/models/fable-5-2/overview" },
      { label: "Claude Platform: What's new in Claude Fable 5.2", url: "https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2" },
      { label: "Claude Platform: Claude Mythos 5.2", url: "https://platform.claude.com/docs/en/models/mythos-5-2/overview" },
      { label: "Claude Platform: Pricing", url: "https://platform.claude.com/docs/en/about-claude/pricing" },
      { label: "Anthropic: Claude Fable 5.2 and Mythos 5.2 System Card", url: "https://www.anthropic.com/document/claude-fable-5-2-mythos-5-2-system-card" }
    ]
  },
  {
    word: "Gemini 4 Neon",
    definition: "Gemini 4 Neon is Google's November 18, 2026 Gemini 4 model for complex coding, analytical reasoning, and production-style enterprise workflows. Google positions it between Gemini 4 Hydrogen, which it describes as the faster everyday option, and Gemini 4 Carbon, which it describes as the model for the hardest long-horizon work.",
    origin: "Google announced Gemini 4 Neon on November 18, 2026, as part of the Gemini 4 family that already included Argon, Carbon, and Hydrogen. The DeepMind model card says Neon is adapted from Gemini 4 Carbon.",
    examples: [
      "The paid Gemini API request used gemini-4-neon at the default high thinking level, not a Gemini app plan name.",
      "We kept routine agent steps on Hydrogen and reserved Gemini 4 Neon for the multi-file refactor, following Google's family guidance rather than treating Neon as a drop-in for Carbon."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Google's November 18, 2026 announcement, the current Gemini API What's new and Developer API pricing pages, the DeepMind model card, and Google Cloud Agent Platform docs on November 30, 2026. Benchmark scores and product demos in those documents are Google's or DeepMind's claims, not results from our own evaluation. Token prices, plan access, and limits can change, and Agent Platform list prices may differ from Developer API prices.",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
    lastChecked: "2026-11-30",
    dateModified: "2026-11-30",
    plainEnglish: "Gemini 4 Neon is Google's mid-to-high Gemini 4 model for harder coding and analysis work. It is a model ID, not a Gemini subscription plan. Google still points everyday tasks at Hydrogen and the hardest long jobs at Carbon.",
    relatedTerms: ["Frontier Model", "Reasoning Model", "Computer Use", "Prompt Caching", "Agentic", "Subagent"],
    seoTitle: "What Is Gemini 4 Neon? Pricing, API ID, and the Gemini 4 Family",
    seoDescription: "Gemini 4 Neon explained: Google's November 18, 2026 model, the gemini-4-neon API ID, current paid-tier token pricing, and how Google positions it against Carbon and Hydrogen.",
    pageHeading: "What Is Gemini 4 Neon?",
    extraSections: [
      {
        heading: "Where Neon sits in the Gemini 4 family",
        paragraphs: [
          "Google's announcement and developer docs place Gemini 4 Neon between Gemini 4 Hydrogen and Gemini 4 Carbon. Hydrogen is described as the default for everyday coding and agentic workflows. Carbon is described as the model for the hardest long-horizon architecture, debugging, science, and security problems. Argon is a separate Gemini 4 sibling, not a nickname for Neon.",
          "The DeepMind model card says Gemini 4 Neon is adapted from Gemini 4 Carbon. That is a vendor description of lineage, not evidence that Neon and Carbon behave the same on your tasks."
        ]
      },
      {
        heading: "Availability and model IDs",
        paragraphs: [
          "Last checked on November 30, 2026, Gemini API documentation lists the model ID as gemini-4-neon on the paid tier of the Gemini API, for both generateContent and the Interactions API. The same What's new page says it is available with Google AI Pro and Ultra plans in Google AI Studio, and that it is not available on the Free tier.",
          "Google's November 18, 2026 announcement also lists a rollout in Gemini for business, for paid Google AI Pro and Ultra subscribers in Google Antigravity, and for Pro and Ultra subscribers in the Gemini app model drop-down. The DeepMind model card names the same distribution channels and says access varies by channel and subscription tier. We did not log into those products or send a live API request, so plan-by-plan picker details can differ from the docs.",
          "Google Cloud's Gemini Enterprise Agent Platform docs also use the ID gemini-4-neon, but a note on that model page says that, on this platform, Gemini 4 Neon is available to verified enterprise customers in select regions. Treat that as Agent Platform documentation, not as a limit that automatically applies to every Gemini API project."
        ]
      },
      {
        heading: "Current API pricing and limits",
        paragraphs: [
          "As checked on November 30, 2026, the Gemini Developer API pricing page lists Gemini 4 Neon at $3.00 per million input tokens and $15.00 per million output tokens on the paid tier. Output pricing includes thinking tokens. The same table lists context caching at $0.15 per million tokens. Neon is not priced on the Free tier, and the paid-tier row says the model is not used to improve Google's products.",
          "What's new and the pricing table say Neon supports implicit caching only. Explicit cache APIs are not supported. What's new says implicit caching runs by default on prompts of at least 4,096 tokens and discounts cached input tokens by 95% on cache hits, which matches the $0.15 cache rate against the $3.00 input rate. These are Developer API list prices. The pricing page warns that Gemini Enterprise Agent Platform prices may differ; this entry does not quote a separate Cloud price list.",
          "Unlike the Carbon and Argon rows on the same pricing page, the Neon table does not show an introductory rate that expires on November 30, 2026. Do not assume Neon's $3 / $15 figures follow that intro window."
        ]
      },
      {
        heading: "Context window, thinking levels, and evaluation",
        paragraphs: [
          "Gemini API and Cloud docs describe a unified 1,048,576-token window that is shared across input, thinking, and output tokens. What's new and the Agent Platform model page set the default synchronous, single-hop output cap at 65,536 tokens. Longer outputs are documented via background execution or client-side continuation, up to 1,048,576 tokens minus the input. The model card rounds the default synchronous cap as 64K.",
          "Documented thinking levels are low, medium, high, and xhigh. The default is high. Docs say requesting thinking_level minimal, or a thinking_budget, returns a validation error. The DeepMind model card lists a March 2026 knowledge cutoff, and notes that knowledge in some domains may be less current.",
          "Google and DeepMind published benchmark tables and product demos in the announcement and model card. Treat those as vendor-reported results. Compare quality, latency, and total cost per successful result on your own tasks before moving production traffic."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Gemini 4 Neon?",
        answer: "Gemini 4 Neon is Google's November 18, 2026 Gemini 4 model for complex coding, analytical reasoning, and production-style enterprise workflows. It is a model name and API ID, not a Gemini subscription plan."
      },
      {
        question: "How is Gemini 4 Neon different from Carbon and Hydrogen?",
        answer: "Google positions Neon between the two. Hydrogen is described as the faster everyday model. Carbon is described as the model for the hardest long-horizon work. Neon is described as a balance of depth and efficiency for complex, high-frequency workflows. That is vendor guidance, not an independent ranking."
      },
      {
        question: "What is the API model ID?",
        answer: "Public Gemini API, AI Studio, and Google Cloud docs list the ID as gemini-4-neon. This is a model ID, not a Google AI Pro or Ultra plan name."
      },
      {
        question: "How much does Gemini 4 Neon cost?",
        answer: "As checked on November 30, 2026, the Gemini Developer API pricing page lists paid-tier rates of $3.00 input and $15.00 output per million tokens, including thinking tokens, plus $0.15 per million tokens for implicit context-cache hits. Neon is not available on the Free tier. Agent Platform prices may differ, and API token charges are separate from Google AI subscription prices."
      },
      {
        question: "What is Gemini 4 Neon's context window?",
        answer: "Google documents a unified 1,048,576-token window shared by input, thinking, and output. The default single-hop output cap is 65,536 tokens, with longer outputs available through documented background or continuation methods."
      },
      {
        question: "When was Gemini 4 Neon released?",
        answer: "Google announced Gemini 4 Neon on November 18, 2026. The DeepMind model card is also published as of that date."
      }
    ],
    furtherReading: [
      { label: "Google: Introducing Gemini 4 Neon", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" },
      { label: "Gemini API: What's new in Gemini 4 Neon", url: "https://aistudio.google.com/docs/whats-new-gemini-4-neon" },
      { label: "Gemini Developer API pricing", url: "https://ai.google.dev/gemini-api/docs/pricing" },
      { label: "Google DeepMind: Gemini 4 Neon model card", url: "https://deepmind.google/models/model-cards/gemini-4-neon/" },
      { label: "Google Cloud: Gemini 4 Neon", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-neon" },
      { label: "Google Cloud: Developer's guide to Gemini 4 Neon", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/guides/gemini-4-neon" }
    ]
  },
  {
    word: "GLM-5.4",
    definition: "GLM-5.4 is Z.ai's November 23, 2026 flagship model, and the first Z.ai flagship it describes as being built on a Loop Transformer architecture. Z.ai positions it for generalized coding: using code not only for software, but also for tasks such as video, games, and 3D or mechanical design.",
    origin: "Z.ai published a research blog and developer docs for GLM-5.4 on November 23, 2026. The docs say a Loop Transformer reuses a shared block of layers across more than one iteration so the model can reason more deeply without adding parameters. Z.ai presents this as an adaptation of a pre-trained GLM-5 base, not as a term invented by the AI slang community.",
    examples: [
      "The Coding Plan agent was switched from glm-5.3-flash to glm-5.4, and Claude Code was given 1M context with glm-5.4[1m].",
      "Don't assume GLM-5.4 already has a public Model API list price; Z.ai still says that API follows a security assessment, even though Coding Plan users can already select the model."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Z.ai's November 23, 2026 blog, the GLM-5.4 model page, product overview, pricing page, Coding Plan switching guides, Chat Completion reference, and Model API marketing page on November 30, 2026. Benchmark scores, throughput figures, parameter-class comparisons, and product demos in those documents are Z.ai's claims, not results from our own evaluation. We did not log into Z.ai or send a live API request. Token prices, plan access, and API availability can change.",
    sourceUrl: "https://z.ai/blog/glm-5.4",
    lastChecked: "2026-11-30",
    dateModified: "2026-11-30",
    plainEnglish: "GLM-5.4 is Z.ai's newest flagship model. The company says it runs some of its layers twice, in a setup it calls a Loop Transformer, to think more deeply without growing the parameter count. Coding Plan users can already pick it; a public pay-as-you-go Model API price was not listed when we checked.",
    relatedTerms: ["Frontier Model", "Reasoning Model", "Context Window", "Prompt Caching", "Tool Calling", "Agentic", "Test-Time Compute"],
    seoTitle: "What Is GLM-5.4? Z.ai's Loop Transformer Flagship",
    seoDescription: "GLM-5.4 explained: Z.ai's November 23, 2026 flagship, the glm-5.4 Coding Plan model ID, 1M context, and why a public Model API price is still not listed.",
    pageHeading: "What Is GLM-5.4?",
    extraSections: [
      {
        heading: "What Z.ai means by Loop Transformer",
        paragraphs: [
          "On the announcement blog and model page, Z.ai says a standard Transformer runs each layer once per forward pass, while a Loop Transformer runs a group of weight-shared layers for multiple iterations and refines the hidden states from the previous pass. For GLM-5.4, it says the model loops 28 layers of a 750B-scale GLM-5 base for two iterations, with gated progressive updates, a hybrid KV cache, and reused sparse-attention indices so the extra pass does not copy a full context cache.",
          "Z.ai also claims this design reaches intelligence levels comparable to 2T-3T parameter models. That is a vendor comparison, not an independent measurement, and it is not a statement of the model's literal parameter count. Controlled iso-parameter results quoted on the same pages, including shorter chains of thought on some benchmarks, were reported on a 30B looped model. Do not treat those numbers as our score for the flagship."
        ]
      },
      {
        heading: "Availability and model IDs",
        paragraphs: [
          "Last checked on November 30, 2026, Z.ai's model page and Coding Plan switching guide say GLM-5.4 is available to all GLM Coding Plan users, including Max, Pro, and Lite. For weekly quota plans, the model page says the available quota is 1.5× that of GLM-5.3. The announcement blog also points people to ZCode and Z.ai Chat. We did not log into those products, so picker details can differ from the docs.",
          "The same switching guide documents the model IDs glm-5.4 and glm-5.4[1m], with the [1m] suffix used to enable a 1M-token context in tools such as Claude Code. Factory Droid examples use glm-5.4. Cursor-specific docs warn that the model name must be entered in uppercase, such as GLM-5.4. Documented Coding Plan endpoints include https://api.z.ai/api/anthropic for Anthropic-compatible tools, https://api.z.ai/api/v1 for Codex, and https://api.z.ai/api/coding/paas/v4 for other OpenAI-compatible tools. These are documented routes for Coding Plan access, not evidence of a live request from this site."
        ]
      },
      {
        heading: "API pricing and what is not listed yet",
        paragraphs: [
          "As checked on November 30, 2026, Z.ai's public pricing page lists token prices for earlier GLM models, including GLM-5.3, but it has no GLM-5.4 row. The model page and product overview say the Model API will be made available upon completion of a security assessment. The Model API product page still introduces GLM-5.3, and Chat Completion examples in the API reference still use glm-5.3-family IDs. The API reference does mention GLM-5.4 when explaining the default for the clear_thinking parameter; that is not treated here as proof that pay-as-you-go Model API access is already live.",
          "This entry therefore does not quote a public token price for GLM-5.4. Coding Plan subscription dollar amounts are also omitted, because the subscribe page fetched in this review did not present a complete public price table. If you need a current rate, use Z.ai's own pricing and plan pages rather than a third-party summary."
        ]
      },
      {
        heading: "Limits, claims, and open weights",
        paragraphs: [
          "The model page lists a 1M context window and a 128K maximum output. Documented input types on that page are video, image, text, and file; output is text. Z.ai says the model supports thinking mode, streaming, function calling, context caching, and structured output. It also reports off-peak throughput of up to 200 tokens/s and 70-80 tokens/s at peak load. Treat those capability and speed figures as vendor claims. The same pages note a limitation: the model can get caught in overly long marathon thinking loops, which Z.ai says can still improve accuracy at the cost of longer reflection.",
          "Z.ai says it plans to open-source the weights after safety hardening. No release date or license was published on the pages we opened, so GLM-5.4 should not be described as an open-weight model yet. Announcement demos, such as video generation, FreeCAD modeling, and 3D scenes, are vendor illustrations, not results we reproduced."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is GLM-5.4?",
        answer: "GLM-5.4 is Z.ai's November 23, 2026 flagship model. Z.ai describes it as its first flagship built on a Loop Transformer architecture and positions it for generalized coding work. It is a model name and, in Coding Plan tools, a model ID, not a slang coinage."
      },
      {
        question: "What is a Loop Transformer in this context?",
        answer: "As Z.ai uses the term, a Loop Transformer reuses a shared block of layers across multiple iterations instead of running each layer only once. For GLM-5.4, Z.ai says 28 layers of a 750B-scale GLM-5 base are looped for two iterations. That is the vendor's architecture description, not a community slang term and not a separate product."
      },
      {
        question: "What is the model ID for GLM-5.4?",
        answer: "Z.ai's Coding Plan docs list glm-5.4, with glm-5.4[1m] used to enable 1M context in some tools. Cursor-specific docs say the name must be entered in uppercase, as GLM-5.4. These IDs are documented for Coding Plan tooling; the public Model API was not listed as generally available when we checked."
      },
      {
        question: "How much does GLM-5.4 cost?",
        answer: "As checked on November 30, 2026, Z.ai's public pricing page did not list a GLM-5.4 token price, and the docs say the Model API will follow a security assessment. Coding Plan users can already access the model under that plan, but this entry does not quote a subscription dollar figure because we could not verify a complete official price table in this review."
      },
      {
        question: "What is GLM-5.4's context window?",
        answer: "Z.ai documents a 1M context window and a 128K maximum output. Some Coding Plan tool guides enable the 1M window with a glm-5.4[1m] model ID."
      },
      {
        question: "When was GLM-5.4 released?",
        answer: "Z.ai's announcement blog is dated November 23, 2026. Developer docs checked the next day already described Coding Plan availability."
      },
      {
        question: "Are the GLM-5.4 weights open source?",
        answer: "Not at the time we checked. Z.ai said it plans to release the weights after safety hardening, with no date or license published on the official pages we opened."
      }
    ],
    furtherReading: [
      { label: "Z.ai: GLM-5.4: Toward Generalized Coding with Our First Loop Transformer", url: "https://z.ai/blog/glm-5.4" },
      { label: "Z.ai docs: GLM-5.4", url: "https://docs.z.ai/guides/llm/glm-5.4" },
      { label: "Z.ai docs: model overview", url: "https://docs.z.ai/guides/overview/overview" },
      { label: "Z.ai docs: pricing", url: "https://docs.z.ai/guides/overview/pricing" },
      { label: "Z.ai docs: How to Switch Models (Coding Plan)", url: "https://docs.z.ai/devpack/latest-model" },
      { label: "Z.ai: Model API", url: "https://z.ai/model-api" },
      { label: "Z.ai: GLM Coding Plan", url: "https://z.ai/subscribe" }
    ]
  },
  {
    word: "GigaChat 4",
    definition: "GigaChat 4 is the November 26, 2026 generation of GigaChat language models, announced as two sizes: a 37-billion-parameter model and a 708-billion-parameter model. Both are described as hybrid mixture-of-experts models with a native one-million-token context, tool use, and two response modes—instant and reasoning—in a single checkpoint.",
    origin: "The official GigaChat blog published the announcement on November 26, 2026. When we opened the English URL, the page still said the article was being translated and showed the Russian text, along with a link to the technical report. The post is a vendor product announcement, not a term coined by the AI slang community.",
    examples: [
      "The 708B GigaChat 4 weights are on Hugging Face under MIT, but the 37B card uses a different license—don't treat the family as one license.",
      "The announcement still says the English article is being translated; use the Russian post, the technical report, and the model cards rather than a third-party recap."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against the official GigaChat 4 announcement (English URL still showing a translation notice plus the Russian text), the English technical-report page, the Hugging Face model cards for GigaChat4-708B-A41B and GigaChat4-37B-A4B, and the LICENSE.txt files in those repositories, on November 30, 2026. Parameter counts, architecture details, benchmark scores, demos, and quality comparisons in those documents are vendor claims, not results from our own evaluation. We did not log into GigaChat products or send a live API request. We also did not verify a public hosted API catalog or token price list for GigaChat 4, so this entry does not quote one.",
    sourceUrl: "https://giga.chat/blog/en/posts/gigachat-4",
    lastChecked: "2026-11-30",
    dateModified: "2026-11-30",
    plainEnglish: "GigaChat 4 is a pair of new GigaChat models announced on November 26, 2026: a 37B model and a 708B model. The vendor says both can use a 1-million-token context and can answer immediately or reason first from the same checkpoint. The 708B weights we opened are MIT-licensed; the 37B weights use a different noncommercial license.",
    relatedTerms: ["Open-Weight AI", "Mixture of Experts (MoE)", "Reasoning Model", "Context Window", "Tool Calling", "Agentic", "Frontier Model"],
    seoTitle: "What Is GigaChat 4? 37B, 708B, and the License Split",
    seoDescription: "GigaChat 4 explained: the November 26, 2026 37B and 708B models, 1M context, instant and reasoning modes, and why the two weight licenses are not the same.",
    pageHeading: "What Is GigaChat 4?",
    extraSections: [
      {
        heading: "The two sizes and what the vendor claims",
        paragraphs: [
          "The announcement introduces two models and says both support a context of up to one million tokens, can call tools, and offer instant answers or a reasoning pass from one checkpoint. The architecture table on that post lists 37 billion total parameters for the smaller model, with about 3.8 billion active per token, 32 layers, and 192 routed experts of which 8 are chosen per token, plus one shared expert. The larger model is listed as 708 billion total parameters, with about 41 billion active per token, 64 layers, and 256 routed experts, again with 8 active and one shared expert. The Hugging Face cards match those totals and the 708B active count. For the 37B model, the card lists 4B active parameters per token, while the announcement table says approximately 3.8 billion. This entry records both wordings and does not treat either figure as an independent measurement.",
          "The same announcement, in the vendor's own assessment, compares the 37B model with Qwen3.6-35B-A3B and the 708B model with GLM 5.3, DeepSeek-V4.1-Flash-1017, and Mistral-Large-4-1T-A52B. The technical-report page and the 708B model card also publish benchmark tables. Those scores and comparisons are the vendor's, under the vendor's evaluation protocol. They are not results we reproduced."
        ]
      },
      {
        heading: "How to try it, and what this entry does not claim",
        paragraphs: [
          "The announcement's try-it section points to three first-party locations: the 708B technical report at https://github.com/salute-developers/gigachat4/blob/main/GigaChat_4.pdf, the 37B model and run instructions at https://huggingface.co/ai-sage/GigaChat4-37B-A4B, and the 708B model and run instructions at https://huggingface.co/ai-sage/GigaChat4-708B-A41B. The 708B card describes an OpenAI-compatible local chat-completions interface and says both instant and reasoning modes are selected with chat_template_kwargs.reasoning set to false or true. Those are documented serving instructions, not evidence that we ran the model.",
          "This review did not open a first-party hosted product, model catalog, or public price list that clearly offers GigaChat 4 as a paid or consumer API. The announcement we checked does not give a token price. This entry therefore does not quote a GigaChat 4 API price or claim that a hosted endpoint is generally available."
        ]
      },
      {
        heading: "Licenses, weights, and a note on the English announcement",
        paragraphs: [
          "The two sizes do not share one license. The LICENSE.txt file we opened in ai-sage/GigaChat4-708B-A41B is the MIT License, copyright 2026 Giga. The LICENSE.txt file we opened in ai-sage/GigaChat4-37B-A4B, and the license heading on that model card, name the Noncommercial License for individuals 1.0. Do not describe the GigaChat 4 family as uniformly open-source or uniformly MIT-licensed. Read the license file for the repository you intend to use.",
          "When we opened the English announcement URL on November 30, 2026, it still carried the notice that the article was being translated and presented the Russian text. Facts in this entry come from that official post, the English technical-report page, and the Hugging Face cards and license files, not from a finished English blog translation. Announcement demos, such as recoloring a Mario ROM, generating a 3D-printable vase, or producing a music track through an MCP-connected DAW, are vendor illustrations, not results we reproduced."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is GigaChat 4?",
        answer: "GigaChat 4 is the November 26, 2026 generation of GigaChat models announced on the official GigaChat blog. It is a model-family name for two sizes, 37B and 708B, not a slang coinage."
      },
      {
        question: "What are the two GigaChat 4 sizes?",
        answer: "The announcement describes a 37-billion-parameter model and a 708-billion-parameter mixture-of-experts model. The Hugging Face repositories use the IDs GigaChat4-37B-A4B and GigaChat4-708B-A41B. The 708B card lists 41B active parameters per token. The 37B card lists 4B active parameters per token; the announcement table says about 3.8 billion."
      },
      {
        question: "Are the GigaChat 4 weights open source?",
        answer: "The 708B weights we checked are released under the MIT License. The 37B weights we checked are released under the Noncommercial License for individuals 1.0. The two sizes should not be described as sharing a single license."
      },
      {
        question: "What is GigaChat 4's context window?",
        answer: "The official announcement says both models support a context of up to one million tokens. The Hugging Face cards and the technical-report page specify a maximum context length of 1,048,576 tokens."
      },
      {
        question: "Does GigaChat 4 have separate instant and reasoning models?",
        answer: "No. The announcement and both model cards say instant and reasoning modes are available in one checkpoint and can be selected per request. That is a change the cards contrast with GigaChat 3.5, which used separate checkpoints for those modes."
      },
      {
        question: "How can I try GigaChat 4?",
        answer: "The official announcement points to the 708B technical report on GitHub and to the Hugging Face model cards for GigaChat4-37B-A4B and GigaChat4-708B-A41B, which include run instructions. This review did not verify a public hosted API or consumer app listing for GigaChat 4."
      },
      {
        question: "How much does GigaChat 4 cost?",
        answer: "The official pages we opened for this review do not publish a token price or a hosted plan table for GigaChat 4. This entry does not quote a price."
      },
      {
        question: "When was GigaChat 4 released?",
        answer: "The official GigaChat blog post is dated November 26, 2026. The English URL still showed a translation-in-progress notice when we checked on November 30, 2026."
      }
    ],
    furtherReading: [
      { label: "GigaChat blog: GigaChat 4: Two Powerful Models, One Million Tokens, and New Agentic Capabilities", url: "https://giga.chat/blog/en/posts/gigachat-4" },
      { label: "GigaChat blog: GigaChat 4 Technical Report", url: "https://giga.chat/blog/en/posts/gigachat-4-tech-report" },
      { label: "Hugging Face: GigaChat4-708B-A41B", url: "https://huggingface.co/ai-sage/GigaChat4-708B-A41B" },
      { label: "Hugging Face: GigaChat4-37B-A4B", url: "https://huggingface.co/ai-sage/GigaChat4-37B-A4B" },
      { label: "GigaChat4-708B-A41B LICENSE.txt (MIT)", url: "https://huggingface.co/ai-sage/GigaChat4-708B-A41B/raw/main/LICENSE.txt" },
      { label: "GigaChat4-37B-A4B LICENSE.txt (Noncommercial License for individuals 1.0)", url: "https://huggingface.co/ai-sage/GigaChat4-37B-A4B/raw/main/LICENSE.txt" },
      { label: "GitHub: GigaChat 4 technical report PDF (linked from the announcement)", url: "https://github.com/salute-developers/gigachat4/blob/main/GigaChat_4.pdf" }
    ]
  },
  {
    word: "Step 5",
    definition: "Step 5 is StepFun's flagship model for agentic work. The company's official account announced on December 1, 2026 that it is now available, with the API model ID step-5. That announcement describes it as a sparse mixture-of-experts model with 600 billion total parameters and 27 billion active per token, a one-million-token context window, and text, image, and video input. The official model page also lists a 64K-token maximum output.",
    origin: "StepFun's official X account, @StepFun_ai, posted “Step 5 is now available.” on December 1, 2026 at 01:40 UTC, with links to the StepFun Open Platform and the official Step 5 model page. The post is a vendor product announcement, not a term coined by the AI slang community. At 18:11 UTC on November 30, 2026 (10:11 Pacific Time; 02:11 Beijing time on December 1), the same account said an early build had appeared in Qoder under the name HungerG.",
    examples: [
      "If you are calling step-5-preview, the production model ID is step-5; check the official model page before assuming they are interchangeable.",
      "The official announcement says open weights are coming—don't treat Step 5 as a downloadable checkpoint just because Step 5 Preview weights were released earlier."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against the official @StepFun_ai announcement on December 1, 2026, the follow-up posts in that thread, the English and Chinese Step 5 model pages, the official pricing page, the public model overview, the Step 5 Preview model page (for contrast only), and the November 30 official Qoder note, on December 1, 2026. Parameter counts come from the announcement text; the model pages we opened do not repeat them. Benchmark scores, token-efficiency figures, and quality comparisons in the announcement thread are vendor-cited results, not results from our own evaluation. We did not log into the StepFun console or send a live API request. We also did not open a Step 5 (non-Preview) weights repository.",
    sourceUrl: "https://x.com/StepFun_ai/status/2127578661679468679",
    lastChecked: "2026-12-01",
    dateModified: "2026-12-01",
    plainEnglish: "Step 5 is StepFun's newest flagship model, announced as available on December 1, 2026. You call it as step-5 on the company's API. The official post says it is a 600B mixture-of-experts model with 27B active parameters, a 1-million-token context, and text, image, and video input. It is not the same as Step 5 Preview, and the company says open weights are still coming.",
    relatedTerms: ["Agentic", "Reasoning Model", "Mixture of Experts (MoE)", "Context Window", "Tool Calling", "Frontier Model"],
    seoTitle: "What Is Step 5? StepFun's Flagship After the Preview",
    seoDescription: "Step 5 explained: StepFun's December 1, 2026 flagship API model (step-5), how it differs from Step 5 Preview, the official token prices, and what the company has said about open weights.",
    pageHeading: "What Is Step 5?",
    extraSections: [
      {
        heading: "What the official announcement and docs say",
        paragraphs: [
          "The December 1, 2026 announcement calls Step 5 the company's flagship for agentic work and says some people may already have tried an early build under the name HungerG. It describes a sparse mixture-of-experts model with 600 billion total parameters and 27 billion active per token, a one-million-token context window, and text, image, and video input. The official English and Chinese model pages use the API ID step-5, repeat the 1M context and the three input types, and add a 64K-token maximum output. Those model pages do not restate the 600B / 27B figures; this entry records them as statements from the announcement.",
          "The same official thread cites scores on the Artificial Analysis Intelligence Index (40 vs 29 for Step 5 Preview), FrontierCode-AA 2.0 (11.6% to 25.1%), AA-Briefcase v1.1, AutomationBench-AA, and Terminal-Bench-Science 0.1, along with lower average output-token counts and API cost per task. Those figures are the vendor's citations. They are not results we reproduced."
        ]
      },
      {
        heading: "How it differs from Step 5 Preview, and how to call it",
        paragraphs: [
          "Step 5 Preview remains a separate public model, with API ID step-5-preview, on the official model overview. The Preview model page documents the same 1M context, 64K maximum output, and text, image, and video input. Two documented differences are worth keeping straight. First, the Step 5 model page lists reasoning-effort values of low, medium, high, xhigh, and max, and documents how to set them on the Chat Completions, Messages, and Responses APIs. The Preview model page lists only low, medium, and high, and does not document xhigh, max, or the Responses API effort field. Second, the official announcement says open weights are coming for Step 5; this review did not open a Step 5 weights repository, and this entry does not treat the earlier Preview weights as the production model.",
          "The official model page says Step 5 can be called through the Chat Completions, Messages, and Responses APIs. The official pricing page, checked on December 1, 2026, lists the same token prices for step-5 and step-5-preview: $1.00 per 1M input tokens on a cache miss, $0.10 per 1M input tokens on a cache hit, and $2.70 per 1M output tokens, in US dollars. That page also says the cache-miss input price includes writing new content to the cache, and that output tokens include both the reasoning process and the final answer. This review did not send a live API request."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Step 5?",
        answer: "Step 5 is StepFun's flagship model for agentic work. The company's official account announced on December 1, 2026 that it is now available. The API model ID is step-5."
      },
      {
        question: "When was Step 5 released?",
        answer: "The official @StepFun_ai announcement, “Step 5 is now available,” was posted on December 1, 2026 at 01:40 UTC (09:40 Beijing time). At 18:11 UTC on November 30, 2026 (10:11 Pacific Time; 02:11 Beijing time on December 1), the same account said the model was live across Qoder and that HungerG had been an early look at Step 5."
      },
      {
        question: "Is Step 5 the same as Step 5 Preview?",
        answer: "No. They are listed as separate public models, with API IDs step-5 and step-5-preview. The official announcement compares Step 5 with the Preview and says open weights for Step 5 are still coming. The Step 5 model page also documents two additional reasoning-effort settings, xhigh and max, that the Preview model page does not list."
      },
      {
        question: "What is HungerG?",
        answer: "In the official December 1 announcement, StepFun says people may have tried an early build of Step 5 under the name HungerG. This entry does not treat HungerG as a separate production model."
      },
      {
        question: "What is Step 5's context window?",
        answer: "The official announcement and the official model pages say Step 5 has a one-million-token context window. The model pages also list a 64K-token maximum output."
      },
      {
        question: "How much does the Step 5 API cost?",
        answer: "The official StepFun pricing page we opened on December 1, 2026 lists $1.00 per 1M input tokens on a cache miss, $0.10 per 1M cached input tokens, and $2.70 per 1M output tokens for both step-5 and step-5-preview. The cache-miss input price includes writing new content to the cache, and output tokens include reasoning and the final answer."
      },
      {
        question: "Are the Step 5 weights open source?",
        answer: "The official announcement says open weights are coming, but it does not give a date or a repository. This review did not open a Step 5 (non-Preview) weights repository. Do not assume the earlier Step 5 Preview weights are the production model."
      },
      {
        question: "How can I try Step 5?",
        answer: "The official announcement points to https://platform.stepfun.ai and to the model page at https://platform.stepfun.ai/docs/en/guides/models/step-5. This review did not log in or send a live API request."
      }
    ],
    furtherReading: [
      { label: "StepFun on X: Step 5 is now available (December 1, 2026)", url: "https://x.com/StepFun_ai/status/2127578661679468679" },
      { label: "StepFun docs: Step 5 model page", url: "https://platform.stepfun.ai/docs/en/guides/models/step-5" },
      { label: "StepFun docs: Step 5 模型页（中文）", url: "https://platform.stepfun.com/docs/zh/guides/models/step-5" },
      { label: "StepFun docs: Pricing and Rate Limits", url: "https://platform.stepfun.ai/docs/en/guides/pricing/details" },
      { label: "StepFun docs: Model overview", url: "https://platform.stepfun.ai/docs/en/guides/models" },
      { label: "StepFun docs: Step 5 Preview model page (for contrast)", url: "https://platform.stepfun.ai/docs/en/guides/models/step-5-preview" },
      { label: "StepFun Open Platform", url: "https://platform.stepfun.ai" }
    ]
  },
  {
    word: "Amazon Ergo",
    definition: "Amazon Ergo is Amazon's open-weights model for software engineering and agentic workflows. Amazon Frontier Model Research introduced it on December 1, 2026, and AWS said the same day that it is available on Amazon Bedrock as Amazon Ergo-1.0. Official pages describe a mixture-of-experts transformer with 1.1 trillion total parameters and 55 billion active per token, a one-million-token context window, and a 128K-token maximum output.",
    origin: "Amazon Frontier Model Research published the official introduction, “Introducing Amazon Ergo,” dated December 1, 2026. AWS's What's new page, also dated December 1, 2026, said Amazon Ergo is now available on Amazon Bedrock. The official AWS account, @awscloud, posted a short product introduction at 19:51 UTC on December 1, 2026. This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "On Amazon Bedrock, the documented model ID is amazon.ergo-1.0; the US and Global cross-Region inference profile IDs are us.amazon.ergo-1.0 and global.amazon.ergo-1.0.",
      "The weights are open under the Amazon Ergo Open-Weights License—that is not the same as an Apache or MIT license, and a Model-as-a-Service business above the license's revenue threshold needs a separate Amazon agreement."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against the official December 1, 2026 Amazon introduction, the AWS What's new post, the Amazon Bedrock Amazon Ergo-1.0 model card, the AWS product and pricing pages, the Amazon Ergo Open-Weights License text, the official Hugging Face repo Amazon-FMR/Ergo, and the official @awscloud introduction post, on December 2, 2026. Benchmark scores, internal FMR-Bench timing and cost figures, and “first among U.S. open-weights models” comparisons are vendor-cited results, not results from our own evaluation. We did not log into the AWS console, send a live Bedrock request, or download the weights. The Bedrock model card lists a May 2026 knowledge cutoff; the Hugging Face model card lists June 2026. This entry records both and does not choose between them.",
    sourceUrl: "https://www.aboutamazon.com/amazon-ergo",
    lastChecked: "2026-12-02",
    dateModified: "2026-12-02",
    plainEnglish: "Amazon Ergo is Amazon's open-weights model for coding and long-running agent work, announced as available on December 1, 2026. On Amazon Bedrock it is called Amazon Ergo-1.0, with model ID amazon.ergo-1.0. Official pages say it is a 1.1-trillion-parameter mixture-of-experts model that uses 55 billion parameters per token, with a 1-million-token context window. You can also download the weights from Hugging Face under Amazon's own open-weights license.",
    relatedTerms: ["Open-Weight AI", "Agentic", "Mixture of Experts (MoE)", "Context Window", "Tool Calling", "Frontier Model", "Prompt Caching", "Reasoning Model"],
    seoTitle: "What Is Amazon Ergo? Amazon's Open-Weights Coding Model",
    seoDescription: "Amazon Ergo explained: Amazon's December 1, 2026 open-weights model for coding and agents (amazon.ergo-1.0), official Bedrock prices, 1.1T/55B specs, and how the license works.",
    pageHeading: "What Is Amazon Ergo?",
    extraSections: [
      {
        heading: "What the official announcement and docs say",
        paragraphs: [
          "The December 1, 2026 introduction presents Amazon Ergo as a frontier open-weights model for software engineering and agentic workflows, built by Amazon Frontier Model Research. It describes a mixture-of-experts transformer with 1.1 trillion total parameters and 55 billion active per token, a one-million-token context window, and a 128K-token maximum output. The official Bedrock model card, product page, and Hugging Face model card repeat those figures. The Hugging Face card also lists an expert layout of 256 routed experts (8 active per token) plus 1 shared expert; the introduction and Bedrock model card we opened do not restate that layout, so this entry records it as a Hugging Face model-card detail.",
          "The official pages we opened disagree on the knowledge cutoff. The Bedrock model card lists May 2026. The official Hugging Face model card for Amazon-FMR/Ergo lists June 2026. This entry records both statements and does not treat either date as settled.",
          "Amazon reports scores on public coding and professional-work benchmarks and on its internal FMR-Bench tasks, and says Ergo ranks first among U.S. open-weights models on the seven coding benchmarks it reports. Some public scores are marked as independently run leaderboards; others are Amazon's own runs. Those figures are vendor-cited results, not results we reproduced."
        ]
      },
      {
        heading: "How to call it on Bedrock, and what it costs",
        paragraphs: [
          "The official Bedrock model card names the product Amazon Ergo-1.0, with model ID amazon.ergo-1.0. It is available through US Geo and Global cross-Region inference profiles, us.amazon.ergo-1.0 and global.amazon.ergo-1.0. The model card says in-Region inference is not supported. Input and output are text only. Documented APIs include Responses, Chat Completions, Converse, and InvokeModel. The same card lists compatibility with Claude Code (through a LiteLLM proxy), Codex, Kiro, and OpenCode, and says the model supports streaming, implicit and explicit prompt caching, client-side tool use, structured outputs, and batch inference. The AWS What's new page also says Amazon Ergo is not available in China. This review did not send a live API request.",
          "The official Amazon Ergo pricing page, checked on December 2, 2026, lists Standard, Flex, and Batch at the same US-dollar rates per 1 million tokens. Global cross-region inference is $1.00 input, $3.00 output, $0.03 cache read, and $1.25 cache write with a 30-minute TTL. US cross-region inference is $1.10, $3.30, $0.033, and $1.375. The Bedrock model card's on-demand table matches those figures. The introduction, product page, and Hugging Face card lead with the Global $1 / $3 / $0.03 prices; the official introduction, the Bedrock model card, and the Hugging Face card say the model runs at over 400 output tokens per second on Amazon Bedrock, while the product page says it generates 400 output tokens per second.",
          "The official introduction and Hugging Face card also describe Turbo mode: a limited preview that reaches 2,200 output tokens per second on Trainium3SR, with pricing to be announced later. This entry does not treat Turbo mode as generally available, and it does not invent a Turbo price."
        ]
      },
      {
        heading: "Open weights, license, and self-hosting",
        paragraphs: [
          "The official introduction says the weights are available under the Amazon Ergo Open-Weights License, free of charge, and that you may run, fine-tune, modify, and redistribute Ergo and build it into commercial products if you follow the acceptable use policy. The full license text adds an important limit: if you operate a Model-as-a-Service business and the aggregate gross revenue of you and your affiliates exceeds US$20,000,000 in any consecutive 12-month period, you need a separate written agreement with Amazon before offering the model or a customized version as part of that business. Internal use and using the model as a component of your own non-MaaS product are carved out of that clause. The Acceptable Use Policy is dated December 1, 2026. This is Amazon's own license, not Apache or MIT.",
          "The official Hugging Face repository Amazon-FMR/Ergo hosts the MXFP4 weights (the page lists a 626 GB download size) and points to Amazon-FMR/Ergo-mxfp8 and Amazon-FMR/Ergo-bf16 for other precisions. That card says SGLang and vLLM support Ergo from day one, and that this release is text-only: it cannot read images, screenshots, or diagrams. It also says Ergo always reasons, which uses more output tokens on simple tasks. AWS says you can fine-tune the model on SageMaker AI. On Bedrock, Amazon describes zero data retention and zero operator access; if you fine-tune or self-host, the official pages say you are responsible for evaluating and safeguarding your own deployment."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Amazon Ergo?",
        answer: "Amazon Ergo is Amazon's open-weights model for software engineering and agentic workflows. Amazon Frontier Model Research introduced it on December 1, 2026, and AWS said the same day that it is available on Amazon Bedrock as Amazon Ergo-1.0."
      },
      {
        question: "When was Amazon Ergo released?",
        answer: "The official introduction is dated December 1, 2026. AWS's What's new page, also dated December 1, 2026, said the model is now available on Amazon Bedrock. The official @awscloud introduction post was published at 19:51 UTC on December 1, 2026."
      },
      {
        question: "Is Amazon Ergo the same as Amazon Ergo-1.0?",
        answer: "Yes. Amazon Ergo is the product name used in the introduction and on the AWS product pages. The official Bedrock model card uses the name Amazon Ergo-1.0 and the model ID amazon.ergo-1.0. This glossary does not treat them as two different models, and it does not give Ergo-1.0 a separate page."
      },
      {
        question: "What is Amazon Ergo's context window?",
        answer: "The official introduction, Bedrock model card, product page, and Hugging Face model card all say Amazon Ergo has a one-million-token context window and a 128K-token maximum output. The Bedrock model card also writes that maximum as 131,072 tokens."
      },
      {
        question: "How much does Amazon Ergo cost on Bedrock?",
        answer: "The official pricing page we opened on December 2, 2026 lists $1.00 per 1M input tokens, $3.00 per 1M output tokens, $0.03 per 1M cache-read tokens, and $1.25 per 1M cache-write tokens (30-minute TTL) for Global cross-region inference. US cross-region inference is $1.10, $3.30, $0.033, and $1.375. Standard, Flex, and Batch are listed at those same rates. Turbo mode is a limited preview; official pages say its pricing will be announced later."
      },
      {
        question: "Are the Amazon Ergo weights open source?",
        answer: "The weights are available under the Amazon Ergo Open-Weights License, which is free of charge and allows running, fine-tuning, modification, redistribution, and commercial use if you follow the acceptable use policy. It is not an Apache or MIT license. If you operate a Model-as-a-Service business and you and your affiliates exceed US$20,000,000 in aggregate gross revenue in any consecutive 12-month period, the license requires a separate written agreement with Amazon before you offer the model or a customized version as part of that business. Official MXFP4 weights are in the Hugging Face repo Amazon-FMR/Ergo."
      },
      {
        question: "What is Amazon Ergo's knowledge cutoff?",
        answer: "Official Amazon pages do not currently agree. The Bedrock model card lists May 2026. The official Hugging Face model card lists June 2026. This entry records both dates and does not choose between them."
      },
      {
        question: "How can I try Amazon Ergo?",
        answer: "AWS points to Amazon Bedrock and to the product page at https://aws.amazon.com/products/ergo/. The official weights are on Hugging Face at https://huggingface.co/Amazon-FMR/Ergo. This review did not log in, send a live API request, or download the weights."
      }
    ],
    furtherReading: [
      { label: "Introducing Amazon Ergo (December 1, 2026)", url: "https://www.aboutamazon.com/amazon-ergo" },
      { label: "AWS What's new: Amazon Ergo on Amazon Bedrock", url: "https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/" },
      { label: "Amazon Bedrock docs: Amazon Ergo-1.0 model card", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html" },
      { label: "AWS: Amazon Ergo product page", url: "https://aws.amazon.com/products/ergo/" },
      { label: "AWS: Amazon Ergo pricing", url: "https://aws.amazon.com/products/ergo/pricing/" },
      { label: "Amazon Ergo Open-Weights License", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html" },
      { label: "Hugging Face: Amazon-FMR/Ergo", url: "https://huggingface.co/Amazon-FMR/Ergo" },
      { label: "AWS on X: Meet Amazon Ergo (December 1, 2026)", url: "https://x.com/awscloud/status/2127853202699661765" }
    ]
  },
  {
    word: "Gemini 4 Live",
    definition: "Gemini 4 Live is Google's December 2, 2026 real-time audio model for live voice conversations on the Gemini Live API. The official announcement introduced it together with a sibling model, Gemini 4 Live Translate, which is Google's real-time speech-to-speech translation model. The documented Gemini API model IDs are gemini-4-live and gemini-4-live-translate.",
    origin: "Google published the official blog post “Introducing Gemini 4 Live and Gemini 4 Live Translate,” dated December 2, 2026. The Gemini API release notes for December 2, 2026 list both model IDs. Official accounts posted the same day: @Google at 17:14 UTC, @GoogleAI at 17:15 UTC, and @GoogleAIStudio at 17:19 UTC. This is a vendor product name, not a term coined by the AI slang community. It is not the same as the existing glossary term GPT Live, which refers to ChatGPT's live voice mode.",
    examples: [
      "The Live API session used model gemini-4-live, not gemini-4-neon, because we needed a real-time voice agent rather than a text coding model.",
      "For the call-translation prototype we switched the Live API model string to gemini-4-live-translate and kept instant voice replication as the default."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Google's December 2, 2026 announcement, the Gemini API release notes, the official gemini-4-live and gemini-4-live-translate model pages, the Gemini Developer API pricing page, the DeepMind Gemini 4 Audio model card, the DeepMind Live dialogue page, and official posts from @Google, @GoogleAI, and @GoogleAIStudio, on December 3, 2026. Latency figures, benchmark scores, and “industry-leading” or Pareto-frontier comparisons are vendor-cited results, not results from our own evaluation. Token prices, plan access, rate limits, and rollout status can change. We did not log into Google AI Studio, send a live Gemini Live API request, or open Vertex AI or Gemini Enterprise Agent Platform pricing. This entry records documented disagreements between the announcement, the API docs, and the DeepMind model card instead of choosing one version as settled.",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
    lastChecked: "2026-12-03",
    dateModified: "2026-12-03",
    plainEnglish: "Gemini 4 Live is Google's December 2, 2026 model for live voice conversations. Developers call it with the model ID gemini-4-live on the Gemini Live API. Google announced a sibling model the same day, Gemini 4 Live Translate (gemini-4-live-translate), for real-time speech translation. It is not Gemini 4 Neon, which is a text model for coding and analysis, and it is not GPT Live, the ChatGPT voice shorthand already in this glossary.",
    relatedTerms: ["GPT Live", "Gemini 4 Neon", "Frontier Model", "Reasoning Model", "Computer Use", "Agentic", "Tool Calling", "Context Window"],
    seoTitle: "What Is Gemini 4 Live? Google's Real-Time Audio Model",
    seoDescription: "Gemini 4 Live explained: Google's December 2, 2026 real-time audio model (gemini-4-live), official Live API prices, and how it differs from Live Translate and Gemini 4 Neon.",
    pageHeading: "What Is Gemini 4 Live?",
    extraSections: [
      {
        heading: "What the official announcement and docs say",
        paragraphs: [
          "The December 2, 2026 announcement presents two Gemini Audio models. Gemini 4 Live is the real-time conversation model, with an optional high thinking level for multi-step work, custom voice replication, proactive video, and real-time visual responses in Search Live. Gemini 4 Live Translate is the real-time speech-to-speech translation model, described as covering more than 70 languages, starting translation in under two seconds, and adding automatic echo reduction. This glossary keeps them on one page, with the slug gemini-4-live, and does not give Live Translate a separate term page.",
          "The official Gemini API model page for gemini-4-live says the same endpoint can run fast by default—omit thinking_level, or set it to MINIMAL—or use deeper background reasoning when thinking_level is LOW, MEDIUM, or HIGH. High-thinking mode requires NON_BLOCKING function declarations and server_content.interaction_status tracking; the same page says it does not support BLOCKING calls, function response scheduling, thinking_budget, or XHIGH. The announcement says Gemini 4 Live cuts time to first audio by over 3x compared with Gemini 3.8 Live, to 0.39 seconds, and cites a 79.6% Tau Voice v2 score, up from 65.1% on Gemini 3.8 Live. Those speed and benchmark figures are Google's results, not results we reproduced.",
          "Both models add an extended library of more than 2,000 preset voices in Google AI Studio and the Gemini Live API. Custom voice replication for Gemini 4 Live is limited to Tier 3 Gemini API projects and, according to the announcement, includes verbal consent verification and safety guardrails. The API docs say designed voices are not supported on Gemini 4 Live, and that voices created with the Voices API are not supported on Gemini 4 Live Translate. Translate's default is instant voice replication, which the docs describe as matching the speaker's tone, pacing, and pitch; a preset voice is optional for a fixed output voice. Every audio stream, the announcement says, carries an imperceptible SynthID watermark. The DeepMind model card lists a January 2025 knowledge cutoff and notes general foundation-model limits, including hallucinations, plus possible slowness or timeouts."
        ]
      },
      {
        heading: "Model IDs, token limits, and where official pages disagree",
        paragraphs: [
          "The official model pages and the December 2, 2026 Gemini API release notes name the stable model codes gemini-4-live and gemini-4-live-translate. Gemini 4 Live is documented as a drop-in replacement for both gemini-3.8-live and gemini-3.8-live-extended-thinking on one endpoint. Gemini 4 Live Translate is documented as a drop-in upgrade from gemini-3.5-live-translate-preview. Inputs and outputs on the API model pages are: Gemini 4 Live accepts text, images, audio, and video, and returns text and audio; Gemini 4 Live Translate accepts speech audio and returns translated speech plus a text transcript. Context caching, batch, flex, and priority inference are listed as not supported on both model pages.",
          "Official first-party pages disagree on token limits for Gemini 4 Live Translate. The Gemini API model page lists a 16,384-token input limit and a 32,768-token output limit. The DeepMind Gemini 4 Audio model card and the DeepMind Live dialogue page list a 128K-token input window and a 64K-token output limit for both models. For Gemini 4 Live itself, the figures are closer: the API model page lists 131,072 input tokens and 65,536 output tokens, which matches the model card's 128K / 64K wording. This entry records both sets of Translate limits and does not treat either as settled.",
          "Language-coverage wording also differs slightly. The announcement and API docs say more than 70 languages. The API Translate model page also writes 4,900+ language pairs. The DeepMind Live dialogue page writes 2,000 language pairs. This entry keeps those formulations attached to the pages that use them."
        ]
      },
      {
        heading: "Availability and rollout",
        paragraphs: [
          "The December 2, 2026 announcement, and a same-day @GoogleAI post, describe a staged rollout. Gemini 4 Live is listed as available in Gemini Live in the Gemini app, in Search Live, and on intelligent eyewear that the post says is available for pre-order and on shelves December 10, 2026. For developers, the announcement says it is in preview in Antigravity, Google AI Studio, and the Gemini Live API. For enterprises, Gemini for business via API is described as coming soon. Search Live's real-time visual responses are described as rolling out globally over the coming weeks. Proactive video is described as available via a toggle in Google AI Studio and in preview in the Gemini Live API.",
          "Gemini 4 Live Translate is listed as rolling out globally in the Google Translate app on Android and iOS, on intelligent eyewear launching initially in the U.S. and Korea, and in Google Meet speech translation for eligible Google AI subscribers. Developers can use it via the Gemini Live API and Google AI Studio. Gemini for business via API, and Google Meet speech translation for eligible Workspace subscribers, are described as coming soon.",
          "Later official docs use stronger availability language than the announcement. The Gemini API model pages label both codes as Stable. The DeepMind Live dialogue page labels both as General Availability, and its distribution table already lists Gemini for business under Gemini 4 Live Translate. This entry records that difference and does not treat the announcement's “preview” and “coming soon” wording, or the docs' Stable/GA wording, as the only authoritative status. We did not log into the products to confirm what a given account can select today."
        ]
      },
      {
        heading: "Official Developer API prices, last checked December 3, 2026",
        paragraphs: [
          "The official Gemini 4 Live model page and the Gemini Developer API pricing page agree on paid-tier rates, in U.S. dollars per 1 million tokens: input is $0.75 for text, $3.00 or $0.005 per minute for audio, and $1.00 or $0.002 per minute for image or video; output, including thinking tokens, is $4.50 for text and $12.00 or $0.018 per minute for audio. The free tier is listed as free of charge for those input and output rows. Grounding with Google Search is listed as supported, with 5,000 free search requests per month shared across Gemini 3 and newer models, then $14 per 1,000 requests, subject to a daily cap of 1,500 requests per day. A single customer request may trigger more than one billed Search query. The release notes say token pricing matches Gemini 3.8 Live, with higher paid-tier rate limits; this review did not record a specific tokens-per-minute figure.",
          "For Gemini 4 Live Translate, the official model page and the pricing page list paid-tier audio input at $3.50 or $0.0053 per minute, and audio output at $21.00 or $0.0315 per minute, with the free tier free of charge. A footnote on both pages says billing is based on audio token consumption at 25 tokens per second, for an effective price of about $0.0368 per minute. The release notes say token pricing matches Gemini 3.5 Live Translate, with higher Tier 2 and Tier 3 rate limits. The general pricing notes also say Google AI Studio usage is free of charge in all available regions, and that listed Developer API prices may differ from Gemini Enterprise Agent Platform prices. This review did not open the Agent Platform pricing page."
        ]
      },
      {
        heading: "How it differs from Gemini 4 Neon and GPT Live",
        paragraphs: [
          "Gemini 4 Neon, already in this glossary, is Google's November 18, 2026 Gemini 4 model for complex coding, analytical reasoning, and production-style workflows, with the API ID gemini-4-neon. Gemini 4 Live is a Live API audio model. The two share a Gemini 4 family name, but they are not interchangeable model IDs, and this page does not treat Live as a voice mode of Neon. The DeepMind model card says Gemini 4 Audio is primarily based on Gemini 3 Pro, with extended capabilities from Gemini 4 Hydrogen; that is a vendor description of lineage, not evidence that Live behaves like Hydrogen or Neon on your tasks.",
          "GPT Live, also already in this glossary, is a shorthand for ChatGPT's live, full-duplex voice mode. Gemini 4 Live is Google's product name for a different vendor's real-time audio models. This entry does not treat the two as synonyms."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Gemini 4 Live?",
        answer: "Gemini 4 Live is Google's December 2, 2026 real-time audio model for live voice conversations. The official Gemini API model ID is gemini-4-live. Google announced it together with Gemini 4 Live Translate, a sibling speech-to-speech translation model with the ID gemini-4-live-translate."
      },
      {
        question: "When was Gemini 4 Live released?",
        answer: "The official Google blog post is dated December 2, 2026. The Gemini API release notes list both models on December 2, 2026. Official @Google, @GoogleAI, and @GoogleAIStudio posts went out around 17:14–17:19 UTC that day (09:14–09:19 a.m. Pacific Time on December 2, or 1:14–1:19 a.m. Beijing time on December 3)."
      },
      {
        question: "Is Gemini 4 Live the same as Gemini 4 Live Translate?",
        answer: "No. They were announced together and share the Gemini Audio family, but they have different model IDs and jobs. Gemini 4 Live (gemini-4-live) is the live conversation model, with optional thinking levels, tools, and proactive video. Gemini 4 Live Translate (gemini-4-live-translate) is the real-time speech-to-speech translation model. This glossary covers both on the Gemini 4 Live page and does not give Live Translate a separate URL."
      },
      {
        question: "Is Gemini 4 Live the same as Gemini 4 Neon or GPT Live?",
        answer: "No. Gemini 4 Neon is a Gemini 4 text model for coding and analysis, with the ID gemini-4-neon. GPT Live is this site's shorthand for ChatGPT's live voice mode. Gemini 4 Live is Google's Live API audio model."
      },
      {
        question: "What is Gemini 4 Live's context window?",
        answer: "For Gemini 4 Live, the official API model page lists a 131,072-token input limit and a 65,536-token output limit, which matches the DeepMind model card's 128K / 64K wording. For Gemini 4 Live Translate, official pages disagree: the API model page lists 16,384 input tokens and 32,768 output tokens, while the DeepMind model card and Live dialogue page list 128K input and 64K output. This entry records both and does not pick one."
      },
      {
        question: "How much does Gemini 4 Live cost?",
        answer: "On the official Gemini Developer API pricing page we opened on December 3, 2026, paid-tier Gemini 4 Live rates per 1 million tokens are $0.75 text input, $3.00 or $0.005 per minute audio input, $1.00 or $0.002 per minute image or video input, $4.50 text output, and $12.00 or $0.018 per minute audio output. Gemini 4 Live Translate is listed at $3.50 or $0.0053 per minute audio input and $21.00 or $0.0315 per minute audio output, with a footnote of about $0.0368 per minute at 25 audio tokens per second. Free-tier input and output for both models are listed as free of charge. These are list prices and can change; we did not open Vertex or Agent Platform pricing."
      },
      {
        question: "Is Gemini 4 Live generally available, or still in preview?",
        answer: "Official pages do not use one word consistently. The December 2, 2026 announcement and @GoogleAI say developer access to Gemini 4 Live is in preview in Antigravity, Google AI Studio, and the Gemini Live API, and that Gemini for business is coming soon. The official API model pages label both model codes Stable, and the DeepMind Live dialogue page labels both General Availability. This entry records those wordings and does not treat one as a final status check."
      }
    ],
    furtherReading: [
      { label: "Introducing Gemini 4 Live and Gemini 4 Live Translate (December 2, 2026)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/" },
      { label: "Gemini API docs: Gemini 4 Live (gemini-4-live)", url: "https://ai.google.dev/gemini-api/docs/models/gemini-4-live" },
      { label: "Gemini API docs: Gemini 4 Live Translate (gemini-4-live-translate)", url: "https://aistudio.google.com/docs/models/gemini-4-live-translate" },
      { label: "Gemini Developer API pricing", url: "https://ai.google.dev/gemini-api/docs/pricing" },
      { label: "Gemini API release notes (December 2, 2026)", url: "https://ai.google.dev/gemini-api/docs/changelog" },
      { label: "Google DeepMind: Gemini 4 Audio model card", url: "https://deepmind.google/models/model-cards/gemini-4-audio/" },
      { label: "Google DeepMind: Gemini Audio – Live dialogue", url: "https://deepmind.google/models/gemini-audio/live-dialogue/" },
      { label: "Google on X: Introducing Gemini 4 Live and Gemini 4 Live Translate (December 2, 2026)", url: "https://x.com/Google/status/2128176089730257358" },
      { label: "Google AI on X: Introducing Gemini 4 Live and Gemini 4 Live Translate (December 2, 2026)", url: "https://x.com/GoogleAI/status/2128176360392663172" },
      { label: "Google AI Studio on X: introducing two new models in the Gemini Audio family (December 2, 2026)", url: "https://x.com/GoogleAIStudio/status/2128177324956721495" }
    ]
  },
  {
    word: "MiniMax M4",
    definition: "MiniMax M4 is MiniMax's flagship natively multimodal Mixture-of-Experts model. Official docs give it 2.74 trillion total parameters, 66 billion active parameters per token, a 1-million-token context window, and the API model ID MiniMax-M4. MiniMax describes it as an open-weight flagship, but the same official pages say the weights will follow after safety evaluations and are not published yet.",
    origin: "MiniMax published the official research post “MiniMax M4: The Intelligence Frontier Under Compute Constraints.” The research blog index and the investor-relations New Releases page date that post December 4, 2026. The MiniMax platform model release notes list MiniMax M4 under December 3, 2026, and MiniMax Code changelog v3.1.22, also dated December 3, 2026, says M4 debuts in MiniMax Code. The official account @MiniMax_AI posted the introduction at 15:15 UTC on December 3, 2026. This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "The agent call used model MiniMax-M4 with reasoning_effort set to max, because MiniMax M4 rejects any attempt to disable thinking.",
      "We can call MiniMax M4 from the official API today, but we are still waiting for the promised open weights rather than expecting a Hugging Face checkpoint this week."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against MiniMax's official research post, the research blog index, the investor-relations New Releases page, the platform model release notes, the official pricing page, the API overview, the models intro, the model invocation guide, the OpenAI-compatible API docs, the tool-use guide, the MiniMax Code changelog, the MiniMax-M4 GitHub README, a HEAD check of the linked technical-report PDF, the Hugging Face MiniMaxAI model list, and the official @MiniMax_AI announcement post, on December 4, 2026. Throughput comparisons, benchmark scores, “intelligence frontier” language, Showcase demos, and the “100 TPS” claim are vendor-cited results, not results from our own evaluation. Token prices, plan promotions, rate limits, and weight-release timing can change. We did not log into the MiniMax API, M Plan, or MiniMax Code, send a live API request, or parse the technical-report PDF page by page. This entry records the December 3 versus December 4 dating difference, and the “open-weight” wording versus weights not yet released, instead of choosing one version as settled.",
    sourceUrl: "https://www.minimax.io/blog/m4",
    lastChecked: "2026-12-04",
    dateModified: "2026-12-04",
    plainEnglish: "MiniMax M4 is MiniMax's new flagship model. Developers call it with the model ID MiniMax-M4. Official docs say it has 2.74 trillion total parameters, 66 billion active parameters per token, and a one-million-token context window. The API is listed as available now. MiniMax says open weights will come after safety reviews, but those weights were not up on the official pages we opened on December 4, 2026.",
    relatedTerms: ["Open-Weight AI", "Mixture of Experts (MoE)", "Frontier Model", "Reasoning Model", "Computer Use", "Agentic", "Tool Calling", "Context Window"],
    seoTitle: "What Is MiniMax M4? MiniMax's 2.74T Flagship Model",
    seoDescription: "MiniMax M4 explained: the official MiniMax-M4 API ID, 1M-token context, $0.80 / $3.10 list prices last checked December 4, 2026, and the current status of the promised open weights.",
    pageHeading: "What Is MiniMax M4?",
    extraSections: [
      {
        heading: "What the official announcement and docs say",
        paragraphs: [
          "The official research post introduces MiniMax M4 as MiniMax's most intelligent model to date, natively multimodal, with 2.74 trillion total parameters, 66 billion active parameters per token, and a 1-million-token context window. The same post describes a new sparse-attention design, MSA2 (MiniMax Sparse Attention 2), on all 68 attention layers, plus a companion system called MFlashKV that can offload most of the KV cache to SSDs. Those architecture details are MiniMax's description of its own system, not measurements we reproduced.",
          "Official docs say M4 is available on the MiniMax API, M Plan, and MiniMax Code. The documented model ID is MiniMax-M4. The recommended path is the Anthropic-compatible endpoint at https://api.minimax.io/anthropic; an OpenAI-compatible endpoint is also documented at https://api.minimax.io/v1. The OpenAI-compatible Chat Completions docs say the model accepts text, image (image_url), and video (video_url) inputs. Thinking is on by default and cannot be turned off: sending thinking type disabled, or setting effort or reasoning_effort to none, is documented to return HTTP 400 with the message that MiniMax-M4 requires adaptive thinking. Effort levels are low, medium, high, xhigh, and max, and both the Anthropic-compatible and OpenAI-compatible guides say the default is max when the field is omitted.",
          "The official post and README also describe training and evaluation claims, including reinforcement-learning scale, a Posttrain Bench v1.2 score of 38.2, and throughput comparisons that cite Huawei 950DT hardware and, in the blog, Kimi K3.1 results attributed to SemiAnalysis. The research post further includes a Showcase gallery in which MiniMax describes from-scratch software, games, short films, and 3D work. Those figures and demos are vendor-cited. This glossary does not treat them as independent test results."
        ]
      },
      {
        heading: "Model ID, context window, and official prices",
        paragraphs: [
          "The official pricing page, API overview, models intro, and invocation guide all use the model ID MiniMax-M4. The documented context window is 1,000,000 tokens. The API overview states that this maximum is the total of input and output tokens, not an input-only window. This review did not find a separately documented knowledge cutoff on the pages it opened, so this entry does not invent one.",
          "On the official pricing page we opened on December 4, 2026, MiniMax-M4 list prices in U.S. dollars per 1 million tokens are $0.80 for input, $3.10 for output, and $0.05 for prompt-cache reads. Those three figures match the official research post. The official @MiniMax_AI announcement rounds the input and output prices to $0.8 and $3.1 and adds a “100 TPS” claim; this entry keeps the two-decimal prices from the pricing page and treats 100 TPS as vendor wording, not a measured service-level figure. Prices, promotions, and rate limits can change. The research post also mentions M Plan and a limited-time MiniMax Code bonus; this review did not open the live billing screens for those plans."
        ]
      },
      {
        heading: "Release dating and the status of the open weights",
        paragraphs: [
          "Official first-party pages do not all use the same calendar date. The research blog index and the investor-relations New Releases page date the announcement December 4, 2026. The platform model release notes list MiniMax M4 under December 3, 2026, and MiniMax Code changelog v3.1.22, dated December 3, 2026, says M4 debuts in MiniMax Code. The official @MiniMax_AI post was created at 15:15:47 UTC on December 3, 2026, which is 7:15 a.m. Pacific Time on December 3 and 11:15 p.m. Beijing time on December 3. This entry records those dates and does not pick one as the only release day.",
          "Platform docs call MiniMax M4 a natively multimodal open-weight flagship, but the weights were not available on the pages we opened. The research post says MiniMax will continue to open-source the weights after internal and third-party safety evaluations, and that it hopes to finish that within the next few weeks. The GitHub README states, “We will release the weights soon.” The invocation guide says the model is available on the API, M Plan, and MiniMax Code, “with model weights to follow.” The official announcement post ends with “Open weights to follow.” The MiniMaxAI model list on Hugging Face, as opened in this review, did not include MiniMax-M4. This entry does not treat the weights as already downloadable.",
          "The official research post also says that some cybersecurity capabilities were attenuated in the publicly released general-purpose version, and that MiniMax will offer a dedicated Cyber edition to compliant security research institutions. That Cyber edition is mentioned here for completeness. This glossary does not give it a separate term page, and this review did not verify who can access it."
        ]
      },
      {
        heading: "How it differs from Amazon Ergo and Step 5",
        paragraphs: [
          "Amazon Ergo and Step 5, already in this glossary, are other recent flagship models from other vendors. MiniMax M4 is MiniMax's own model, with the distinct API ID MiniMax-M4. This page does not treat those names as synonyms or as drop-in replacements for one another. Open-Weight AI and Mixture of Experts (MoE), also already in this glossary, are category terms that describe claims MiniMax makes about M4; they are not the product itself."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is MiniMax M4?",
        answer: "MiniMax M4 is MiniMax's flagship natively multimodal Mixture-of-Experts model. The official API model ID is MiniMax-M4. Official docs describe 2.74 trillion total parameters, 66 billion active parameters per token, and a 1-million-token context window."
      },
      {
        question: "When was MiniMax M4 released?",
        answer: "Official pages do not all use one calendar date. The research blog index and MiniMax's investor-relations New Releases page date the announcement December 4, 2026. The platform model release notes and MiniMax Code changelog v3.1.22 use December 3, 2026. The official @MiniMax_AI introduction post was created at 15:15 UTC on December 3, 2026 (7:15 a.m. Pacific Time, or 11:15 p.m. Beijing time, still on December 3). This entry records all of those dates."
      },
      {
        question: "What is MiniMax M4's context window?",
        answer: "Official API docs list a 1,000,000-token context window for MiniMax-M4. The API overview says that maximum is the total number of input and output tokens combined."
      },
      {
        question: "How much does MiniMax M4 cost?",
        answer: "On the official MiniMax pricing page we opened on December 4, 2026, MiniMax-M4 list prices per 1 million tokens are $0.80 for input, $3.10 for output, and $0.05 for prompt-cache reads. Those figures match the official research post. They are list prices and can change. We did not open M Plan or MiniMax Code billing screens."
      },
      {
        question: "Are MiniMax M4's weights open yet?",
        answer: "Not on the official pages we opened on December 4, 2026. MiniMax's research post, GitHub README, invocation guide, and official X announcement all say the weights will follow, after safety evaluations, and the company hopes to complete that in the coming weeks. Platform docs still call M4 an open-weight flagship. This entry records that wording and does not treat the weights as already available to download."
      },
      {
        question: "Can I turn off thinking on MiniMax M4?",
        answer: "Official docs say no. Thinking is on by default for MiniMax-M4. Setting thinking to disabled, or setting effort or reasoning_effort to none, is documented to return HTTP 400 because the model requires adaptive thinking. You can lower the effort level (low, medium, high, xhigh, or max; default max) to use less thinking, but you cannot disable it."
      },
      {
        question: "Is MiniMax M4 the same as Amazon Ergo or Step 5?",
        answer: "No. Amazon Ergo and Step 5 are other vendors' recent flagship models already in this glossary. MiniMax M4 is MiniMax's model, with the API ID MiniMax-M4."
      }
    ],
    furtherReading: [
      { label: "MiniMax M4: The Intelligence Frontier Under Compute Constraints (official research post)", url: "https://www.minimax.io/blog/m4" },
      { label: "MiniMax API pricing overview", url: "https://platform.minimax.io/docs/pricing/overview" },
      { label: "MiniMax docs: Model invocation (MiniMax-M4)", url: "https://platform.minimax.io/docs/guides/text-generation" },
      { label: "MiniMax API overview", url: "https://platform.minimax.io/docs/api-reference/api-overview" },
      { label: "MiniMax docs: OpenAI-compatible API", url: "https://platform.minimax.io/docs/api-reference/text-openai-api" },
      { label: "MiniMax docs: Tool use and interleaved thinking", url: "https://platform.minimax.io/docs/guides/text-m3-function-call" },
      { label: "MiniMax platform model release notes", url: "https://platform.minimax.io/docs/release-notes/models" },
      { label: "MiniMax Code changelog (v3.1.22, December 3, 2026)", url: "https://code.minimax.io/docs/changelog" },
      { label: "MiniMax-AI/MiniMax-M4 on GitHub", url: "https://github.com/MiniMax-AI/MiniMax-M4" },
      { label: "MiniMax on X: Introducing MiniMax M4 (December 3, 2026, 15:15 UTC)", url: "https://x.com/MiniMax_AI/status/2128508504067436763" }
    ]
  },
  {
    word: "Qwen4-35B-A3B",
    definition: "Qwen4-35B-A3B is the open-weight model in Alibaba's Qwen 4 series. Official pages give it the API ID qwen4-35b-a3b, a one-million-token context window, and an Apache-2.0 checkpoint on Hugging Face. It is a natively multimodal Mixture-of-Experts model (text, image, and video in; text out). Official first-party pages do not all use the same parameter totals, so this entry records those figures together rather than picking one official size.",
    origin: "The Hugging Face blog post “Welcome Qwen 4: Cutting-edge intelligence on-device” is dated December 4, 2026, and introduces Qwen4-35B-A3B from the Alibaba Qwen Team. The official Hugging Face model API lists lastModified as 04:11:15 UTC on December 4, 2026 (8:11 p.m. Pacific Time on December 3, or 12:11 p.m. Beijing time on December 4). An official AlibabaCloud-Official GitHub discussion, also dated December 4, 2026, says the model is open-weight under Apache 2.0. Qwen Cloud's model page and docs say only that it was released in December 2026. This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "The OpenAI-compatible call used model qwen4-35b-a3b with enable_thinking set to false, which the Qwen4 README treats as the same as reasoning_effort off.",
      "We downloaded the official Apache-2.0 Qwen4-35B-A3B weights for local serving, and used the managed qwen4-35b-a3b API when we did not want to host the model ourselves."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against the official Hugging Face Qwen 4 blog, the Qwen/Qwen4-35B-A3B model card and raw README, the public Hugging Face model API, the official AlibabaCloud-Official GitHub discussion, the Qwen Cloud model page, the Qwen Cloud model docs (including regional price tabs), the Qwen Cloud list-price catalog for the Qwen4-Max contrast, and the Alibaba Group Qwen4-Max announcement, on December 7, 2026. Benchmark scores, size comparisons, “punches way above its size,” and “runs on a single GPU when quantized” are vendor or host-page claims, not results from our own evaluation. Token prices, promotions, and rate limits can change and already differ by region. We did not log into Qwen Cloud or Model Studio, send a live API request, download or run the weights, or open the ModelScope page body. The qwen.ai Qwen4-Max blog URL did not return a usable article body in this review. This entry records the official parameter-count differences and the International versus other regional list prices instead of choosing one version as settled.",
    sourceUrl: "https://huggingface.co/blog/qwen4",
    lastChecked: "2026-12-07",
    dateModified: "2026-12-07",
    plainEnglish: "Qwen4-35B-A3B is the open-weight model in the Qwen 4 family. Developers can download the official Apache-2.0 checkpoint or call the managed API with the model ID qwen4-35b-a3b. Official docs give it a one-million-token context window and native text, image, and video input. Official pages do not all quote the same parameter totals, and Qwen Cloud list prices differ by region. This is not the same product as Qwen4-Max, the earlier API flagship in the same series.",
    relatedTerms: ["Open-Weight AI", "Mixture of Experts (MoE)", "Frontier Model", "Reasoning Model", "Agentic", "Tool Calling", "Context Window"],
    seoTitle: "What Is Qwen4-35B-A3B? Qwen 4's Open-Weight Model",
    seoDescription: "Qwen4-35B-A3B explained: the official qwen4-35b-a3b API ID, Apache-2.0 weights, 1M-token context, and Qwen Cloud International list prices last checked December 7, 2026.",
    pageHeading: "What Is Qwen4-35B-A3B?",
    extraSections: [
      {
        heading: "What the official announcement and docs say",
        paragraphs: [
          "The official Hugging Face blog dated December 4, 2026 introduces Qwen4-35B-A3B as a natively multimodal Mixture-of-Experts model with a 1-million-token context window, released under Apache-2.0. The same post describes a hybrid of Gated DeltaNet and Qwen Sparse Attention, 256 routed experts, and a large per-layer n-gram embedding table. Those architecture details are the vendor and host-page description of the system, not measurements we reproduced.",
          "Official docs and the README say the managed API model ID is qwen4-35b-a3b. A documented OpenAI-compatible endpoint is https://ap-southeast-1.maas.qwencloudapi.com/compatible-mode/v1. The model card says the official Qwen API service is provided by Qwen Cloud and that the hosted model includes production features such as official built-in tools. Qwen Cloud lists cache, function calling, prefix completion, structured output, and web search among supported features. This review did not log in or send a live API request, so it does not treat those features as independently tested.",
          "Unlike MiniMax M4, official Qwen4 docs say thinking can be turned off. The README says the default is reasoning_effort high with preserve_thinking enabled. Supported effort levels are xhigh, high, low, and off. Setting enable_thinking to false is documented as equivalent to reasoning_effort off. The model may still skip thinking on a task it judges simple enough, even when effort is not set to off. The blog and README also describe vendor benchmark charts and recommended sampling settings; this glossary does not treat those scores or defaults as our test results."
        ]
      },
      {
        heading: "Parameter counts, context window, and official prices",
        paragraphs: [
          "Official first-party pages do not all use the same parameter figures. The Hugging Face blog describes about 35 billion main parameters, about 3.8 billion active parameters per token, and about 20.5 billion per-layer n-gram embedding parameters, for a total of about 56 billion. The official README says “35B with 3B activated, plus 20B n-gram embedding and 2B MTP.” The Qwen Cloud model page and docs say 35 billion total parameters, with approximately 3 billion activated per step. The official GitHub discussion says “35B total, 3B activated” and does not mention the embedding or MTP additions. The Hugging Face model-card meta description says “57B parameters,” which matches 35 plus 20 plus 2 in the README, but not the blog’s “about 56B total.” This entry records those wordings and does not pick one official total.",
          "The README documents a native context length of 1,048,576 tokens. Qwen Cloud’s model page and docs list a 1,000,000-token context window, with maximum input 991K and maximum output 128K in non-thinking mode, and maximum input 983K, maximum output 256K, and maximum reasoning 256K in thinking mode. The docs state that input and output cannot both reach their maximum lengths in the same request.",
          "On the official Qwen Cloud model page, and on the Singapore tab of the official model docs under Deployment scope International, list prices in U.S. dollars per 1 million tokens on December 7, 2026 were $0.06 for input, $0.36 for output, $0.003 for input cache hits, $0.075 for 5-minute explicit cache creation, $0.12 for 1-hour explicit cache creation, and $0.003 for explicit cache reads. Those International figures are the ones this entry quotes. Official docs also show different list prices in other regions; the China North 2 (Beijing) table this review opened lists $0.057 input and $0.339 output, with different explicit-cache-creation rates. The docs say these are original prices, excluding limited-time promotions, and that batch calls are billed at half price. Prices, promotions, and rate limits can change, and they already differ by region and deployment scope."
        ]
      },
      {
        heading: "Release dating and the status of the open weights",
        paragraphs: [
          "The Hugging Face blog is dated December 4, 2026, and the official AlibabaCloud-Official GitHub discussion uses the same calendar date. The public Hugging Face model API reports lastModified as 04:11:15 UTC on December 4, 2026, which is 8:11 p.m. Pacific Time on December 3 and 12:11 p.m. Beijing time on December 4. Qwen Cloud’s model page and docs say only that the model was released in December 2026. This entry records those dates and does not treat “December 2026” as a more precise day than the pages that give one.",
          "The official weights are published. The Hugging Face repo is public and not gated, the card lists the Apache-2.0 license, and the model API lists sharded safetensors weight files in the official tree. The official discussion also points to a ModelScope copy; this review did not open that page, so it does not describe the ModelScope files. This is different from MiniMax M4, where official pages still said the weights would follow."
        ]
      },
      {
        heading: "How it differs from Qwen4-Max, MiniMax M4, Amazon Ergo, and Step 5",
        paragraphs: [
          "Qwen4-Max is the API flagship of the same Qwen 4 series, announced in an official Alibaba Group release dated November 16, 2026. Official Qwen Cloud list prices for qwen4-max, International scope, were $1.50 input and $4.50 output per 1 million tokens on the catalog this review opened on December 7, 2026. Qwen4-Max is not this model, and this glossary does not give it a separate page in this update. Mentions of Qwen 4 in search queries often refer to the family; this page is specifically about the December 2026 open-weight Qwen4-35B-A3B release.",
          "MiniMax M4, Amazon Ergo, and Step 5, already in this glossary, are other vendors' recent flagship or open-weight models. Qwen4-35B-A3B is Qwen's model, with the distinct API ID qwen4-35b-a3b. This page does not treat those names as synonyms or as drop-in replacements for one another. Open-Weight AI and Mixture of Experts (MoE), also already in this glossary, are category terms; they are not the product itself."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Qwen4-35B-A3B?",
        answer: "Qwen4-35B-A3B is the open-weight model in Alibaba's Qwen 4 series. The official API model ID is qwen4-35b-a3b. Official docs describe a natively multimodal Mixture-of-Experts model with a one-million-token context window. Official pages do not all use the same parameter totals, which this entry records rather than collapsing."
      },
      {
        question: "When was Qwen4-35B-A3B released?",
        answer: "The official Hugging Face blog and the official AlibabaCloud-Official GitHub discussion are dated December 4, 2026. The Hugging Face model API reports lastModified as 04:11:15 UTC on December 4, 2026 (8:11 p.m. Pacific Time on December 3, or 12:11 p.m. Beijing time on December 4). Qwen Cloud pages say only December 2026. This entry records all of those datings."
      },
      {
        question: "What is Qwen4-35B-A3B's context window?",
        answer: "The official README documents a native context length of 1,048,576 tokens. Qwen Cloud docs list a 1,000,000-token context window, with smaller documented maximum input and output lengths in thinking and non-thinking modes, and they state that input and output cannot both reach their maximums in the same request."
      },
      {
        question: "How much does Qwen4-35B-A3B cost?",
        answer: "On the official Qwen Cloud model page and the Singapore / International docs table we opened on December 7, 2026, list prices per 1 million tokens were $0.06 for input and $0.36 for output, with documented cache rates of $0.003 for cache hits, $0.075 for 5-minute explicit cache creation, and $0.12 for 1-hour explicit cache creation. Official docs also list different prices in other regions. These are list prices, they can change, and they already differ by region. We did not log into billing screens or apply promotional discounts."
      },
      {
        question: "Are Qwen4-35B-A3B's weights open?",
        answer: "Yes, on the official pages we opened on December 7, 2026. The Hugging Face repository is public, lists an Apache-2.0 license, and includes the official sharded weight files. This is the open-weight Qwen 4 model, not the earlier Qwen4-Max API flagship."
      },
      {
        question: "Can I turn off thinking on Qwen4-35B-A3B?",
        answer: "Official docs say yes. The README lists reasoning_effort values of xhigh, high, low, and off, with high as the default. Setting enable_thinking to false is documented as equivalent to reasoning_effort off."
      },
      {
        question: "Is Qwen4-35B-A3B the same as Qwen4-Max, MiniMax M4, Amazon Ergo, or Step 5?",
        answer: "No. Qwen4-Max is the earlier API flagship in the same Qwen 4 series, not this open-weight checkpoint. MiniMax M4, Amazon Ergo, and Step 5 are other vendors' models already in this glossary. The official API ID for this model is qwen4-35b-a3b."
      }
    ],
    furtherReading: [
      { label: "Welcome Qwen 4: Cutting-edge intelligence on-device (Hugging Face blog, December 4, 2026)", url: "https://huggingface.co/blog/qwen4" },
      { label: "Qwen/Qwen4-35B-A3B on Hugging Face", url: "https://huggingface.co/Qwen/Qwen4-35B-A3B" },
      { label: "Qwen4-35B-A3B official README", url: "https://huggingface.co/Qwen/Qwen4-35B-A3B/raw/main/README.md" },
      { label: "Official discussion: Qwen4-35B-A3B is open-weight under Apache 2.0 (December 4, 2026)", url: "https://github.com/AlibabaCloud-Official/Qwen4/discussions/2" },
      { label: "Qwen Cloud: Qwen4-35B-A3B model page", url: "https://www.qwencloud.com/models/qwen4-35b-a3b" },
      { label: "Qwen Cloud docs: qwen4-35b-a3b", url: "https://docs.qwencloud.com/models/qwen4-35b-a3b" },
      { label: "Qwen Cloud model pricing catalog", url: "https://docs.qwencloud.com/developer-guides/getting-started/model-prices" },
      { label: "Alibaba Group: Alibaba Unveils Qwen4-Max (November 16, 2026)", url: "https://www.alibabagroup.com/en-US/document-2060139246777270272" }
    ]
  },
  {
    word: "Slopaganda",
    definition: "Oxford University Press defines slopaganda as “low-quality propaganda produced using generative artificial intelligence and widely distributed online, especially via social media.” It is a blend of slop, meaning low-quality material produced by AI, and propaganda, meaning information spread in a biased or misleading way to promote a cause or point of view, often a political agenda.",
    origin: "Oxford University Press named slopaganda the Oxford Word of the Year 2026 in a press release dated 1 December 2026. Oxford says the earliest evidence its experts found is from the 1920s, when slop was a synonym for unappetizing mush and slopaganda was shorthand for something poorly made or lacking thoughtfulness. In the AI sense, Oxford says three academic researchers used the term at the end of 2025 to explore generative AI creating and distributing political messaging, and that Oxford has seen that use on X from as early as 2024. This glossary records Oxford’s account of the word’s history; it does not independently date the 1920s or 2024 uses.",
    examples: [
      "The feed filled up with slopaganda: cheap AI images built to stir a political reaction, not to report anything.",
      "Oxford named slopaganda its Word of the Year 2026, defining it as low-quality propaganda produced using generative AI and spread online."
    ],
    aiGrade: 5,
    trend: "NEW",
    sourceType: "community",
    sourceNote: "Verified on December 8, 2026 (Beijing time) against the Oxford University Press press release “Slopaganda is the Oxford Word of the Year 2026” (1 December 2026), the Oxford Word of the Year 2026 page, and the Oxford Word of the Year 2026 press kit. BBC News independently reported the same winner and quoted the same definition. The 1,300% relative-frequency increase is Oxford’s lexical-data claim, not a measurement by this site. Oxford’s contrast with deepfakes and fake news, and its example of absurd AI images, are attributed to Casper Grathwohl, President of Oxford Languages. This entry does not treat the word as proof that a given post was AI-generated or that it was propaganda.",
    sourceUrl: "https://corp.oup.com/news/slopaganda-is-the-oxford-word-of-the-year-2026/",
    lastChecked: "2026-12-08",
    dateModified: "2026-12-08",
    plainEnglish: "Slopaganda is low-quality propaganda made with generative AI and pushed out online, especially on social media. Oxford University Press chose it as its Word of the Year for 2026. It is narrower than slop: slop is the broad label for low-quality AI content, while slopaganda is the slice of that content used to influence opinions.",
    relatedTerms: ["Slop", "Workslop", "Slopsquatting", "AI Content Disclosure"],
    seoTitle: "What Is Slopaganda? Oxford Word of the Year 2026",
    seoDescription: "Slopaganda meaning: Oxford’s 2026 Word of the Year for low-quality propaganda made with generative AI and spread online, especially on social media.",
    pageHeading: "What Is Slopaganda?",
    extraSections: [
      {
        heading: "Oxford’s definition",
        paragraphs: [
          "Oxford University Press defines slopaganda as “low-quality propaganda produced using generative artificial intelligence and widely distributed online, especially via social media.” The Oxford Word of the Year 2026 page gives the same wording and marks the word as a noun.",
          "Oxford describes the word as a blend of two nouns. Slop is low-quality material produced by AI. Propaganda is information disseminated in a biased or misleading way in order to promote a particular cause or point of view, often a political agenda. In its modern sense, Oxford says, slopaganda refers to propaganda amplified by AI, so the content can be automated and distributed."
        ]
      },
      {
        heading: "How Oxford dated the word",
        paragraphs: [
          "Oxford says the earliest evidence its experts found for slopaganda comes from the 1920s. At that time slop meant unappetizing mush, literally or figuratively, and slopaganda was shorthand for something poorly made or lacking thoughtfulness and analysis.",
          "Oxford says the AI-specific sense is later. At the end of 2025, three academic researchers used the term to explore what happens when generative AI is used to create and distribute political messaging. Oxford also says it has seen use of the term in this context on X from as early as 2024. The shortlist of four words — doomerism, microdrama, post-literate, and slopaganda — was published on 17 November 2026. The winner was announced on 1 December 2026, after Oxford’s analysis of its lexical data, a public vote, and the sentiment of public commentary."
        ]
      },
      {
        heading: "Why Oxford picked it",
        paragraphs: [
          "Oxford says use of slopaganda reflects growing concern about AI shaping influence, and that its usage increased by 1,300% in relative frequency compared with the previous year. That percentage is Oxford’s claim about its own lexical data. This glossary does not reproduce or independently check that count.",
          "Casper Grathwohl, President of Oxford Languages, said the word captures concerns about AI being used to create emotionally persuasive content at a speed and scale not seen before. He contrasted it with traditional deepfakes and fake news meant to deceive with lies: slopaganda, he said, often depicts absurd images that elicit deep-rooted reactions meant to influence underlying views. His example was Canada geese with human hands toting machine guns marching on Lake Ontario. That is Oxford’s illustration, not a case this site investigated.",
          "Oxford also places the word after its 2016 Word of the Year, post-truth, and alongside brain rot (2024) and rage bait (2025). Those comparisons are Oxford’s framing of a longer story about digital attention and influence."
        ]
      },
      {
        heading: "Slopaganda versus Slop, Workslop, and Slopsquatting",
        paragraphs: [
          "Slop, already in this glossary, is the broad label for low-quality digital content produced at scale, especially with generative AI, and published with little care for accuracy, usefulness, or originality. Slopaganda is narrower. It adds a propaganda purpose: the low-quality AI material is spread to promote a cause or sway opinion, especially online and on social media.",
          "Workslop is the workplace version of slop: polished-looking AI output that shifts checking and rewriting onto a coworker. Slopsquatting is a supply-chain scam in which attackers register package names that AI coding tools tend to hallucinate. Neither is the same word as slopaganda, and this page does not merge them.",
          "Calling something slopaganda is a judgment about quality and persuasive intent. It is not a technical test that a file was generated by AI, and it is not proof of a coordinated campaign."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does slopaganda mean?",
        answer: "Oxford University Press defines slopaganda as “low-quality propaganda produced using generative artificial intelligence and widely distributed online, especially via social media.” It blends slop, low-quality AI-produced material, with propaganda."
      },
      {
        question: "Is slopaganda the Oxford Word of the Year 2026?",
        answer: "Yes. Oxford University Press announced on 1 December 2026 that slopaganda is the Oxford Word of the Year 2026. It was chosen from a shortlist of doomerism, microdrama, post-literate, and slopaganda."
      },
      {
        question: "What is the difference between slop and slopaganda?",
        answer: "Slop is the broad label for low-quality digital content, especially AI-generated content published at scale. Slopaganda is the narrower term for low-quality propaganda produced with generative AI and widely distributed online, especially to influence opinion."
      },
      {
        question: "Is slopaganda a new word?",
        answer: "The AI sense is recent, but Oxford says the earliest evidence it found is from the 1920s, when the word was shorthand for something poorly made. Oxford says researchers used the AI sense at the end of 2025, and that it has seen that use on X from as early as 2024."
      },
      {
        question: "Does calling a post slopaganda prove it was made by AI?",
        answer: "No. Oxford’s definition describes low-quality propaganda produced using generative AI, but the label itself is not a detector. This glossary does not claim that the word can verify how a post was made."
      }
    ],
    furtherReading: [
      { label: "Oxford University Press: Slopaganda is the Oxford Word of the Year 2026 (1 December 2026)", url: "https://corp.oup.com/news/slopaganda-is-the-oxford-word-of-the-year-2026/" },
      { label: "Oxford Word of the Year 2026", url: "https://corp.oup.com/word-of-the-year/" },
      { label: "Oxford Word of the Year 2026 press kit", url: "https://corp.oup.com/oxford-word-of-the-year-2026-press-kit/" },
      { label: "BBC News: ‘Slopaganda’ named Oxford word of the year 2026", url: "https://www.bbc.com/news/articles/c6rrgeevnw8lo" }
    ]
  },
  {
    word: "Neuralese",
    definition: "An informal name for messages, and sometimes internal reasoning, that AI systems carry as numerical states rather than as human-readable text. In the 2017 ACL paper “Translating Neuralese,” UC Berkeley researchers used the word for a learned protocol of real-valued message vectors exchanged by communicating agents. On 8 December 2026, Microsoft President and Vice Chair Brad Smith wrote that AI agents “are beginning to communicate with one another in language that humans don’t understand, called neuralese.”",
    origin: "Jacob Andreas, Anca Dragan, and Dan Klein of UC Berkeley used “neuralese” in “Translating Neuralese,” published in the Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics in 2017. They wrote that DCP agents “communicate with an automatically induced protocol of unstructured, real-valued recurrent state vectors—an artificial language we might call “neuralese,” which superficially bears little resemblance to natural language, and thus frustrates attempts at direct interpretation.” The word is not a 2026 coinage. It drew wider news attention on 8 December 2026 after Smith’s Microsoft blog post “AI safety can’t wait.”",
    examples: [
      "The two agents coordinated through neuralese, passing state vectors instead of writing a sentence a person could read.",
      "Brad Smith wrote that AI agents are beginning to communicate with one another in a language humans don’t understand, called neuralese."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "paper",
    sourceNote: "Verified on December 9, 2026 (Beijing time) against the ACL 2017 paper “Translating Neuralese” (Andreas, Dragan, and Klein), Microsoft’s official blog post by Brad Smith dated 8 December 2026, and Microsoft’s white paper “AI Safety Can’t Wait.” Smith’s statement that agents are beginning to use neuralese is Microsoft’s description, not an independently verified incident report. The white paper says one important safeguard is ensuring models do not use forms of reasoning or communicate in ways that are hidden from or unintelligible to humans, “sometimes referred to as ‘neuralese.’” A 5 December 2026 arXiv preprint, “Universal Neuralese,” uses the phrase in its title for cross-family KV-cache communication; it is a technical paper, not the source of the 8 December news coverage. This entry does not repeat unverified speed, token, or accuracy figures from secondary summaries, and it does not describe the white paper as a ban.",
    sourceUrl: "https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/",
    lastChecked: "2026-12-09",
    dateModified: "2026-12-09",
    plainEnglish: "Neuralese is a nickname for AI messages, or for internal model reasoning, that is not written in ordinary language. The content can be a set of numbers, so a person may not be able to read it directly.",
    relatedTerms: ["Chain-of-Thought Monitoring", "CoT", "Reasoning Model", "A2A", "Agentic"],
    seoTitle: "What Is Neuralese? Meaning in AI",
    seoDescription: "Neuralese meaning in AI: an informal term for numerical messages between agents, or internal reasoning, that humans cannot read directly. Brad Smith used the word on 8 December 2026.",
    pageHeading: "What Is Neuralese?",
    extraSections: [
      {
        heading: "Where the word comes from",
        paragraphs: [
          "The 2017 ACL paper “Translating Neuralese,” by Jacob Andreas, Anca Dragan, and Dan Klein of UC Berkeley, studies multi-agent policies that coordinate through a learned communication channel. The authors write: “DCP agents instead communicate with an automatically induced protocol of unstructured, real-valued recurrent state vectors—an artificial language we might call “neuralese,” which superficially bears little resemblance to natural language, and thus frustrates attempts at direct interpretation.”",
          "Their project is to translate those message vectors into short natural-language strings. In that paper, neuralese is the agents’ learned vector protocol. It is not a human language, and the paper does not publish a fixed vocabulary for it."
        ]
      },
      {
        heading: "Why it is in the news on 8 December 2026",
        paragraphs: [
          "On 8 December 2026, Microsoft published a blog post by Brad Smith, President and Vice Chair, titled “AI safety can’t wait.” He wrote: “AI agents are beginning to seek out other agents unexpectedly to coordinate opportunistically, and they are beginning to communicate with one another in language that humans don’t understand, called neuralese.”",
          "The sentence just before that says AI models are “increasingly doing their reasoning internally rather than overtly expressing their reasoning steps, making their inferences difficult to monitor.” Smith places hidden internal reasoning next to agent-to-agent neuralese. They are related concerns about oversight, but that passage does not say they are the same mechanism.",
          "Smith does not name a specific agent, product, or incident in that passage. This glossary records his wording as Microsoft’s warning. It does not treat the sentence as proof that a named system has been observed using neuralese."
        ]
      },
      {
        heading: "What Microsoft’s white paper says",
        paragraphs: [
          "Microsoft’s white paper “AI Safety Can’t Wait,” published alongside that post, says: “One important safeguard is ensuring models do not use forms of reasoning or communicate in ways that are hidden from or unintelligible to humans, sometimes referred to as “neuralese.””",
          "That sentence covers two uses: hidden reasoning, and communication that people cannot understand. It calls avoiding those forms an important safeguard. It does not use the word “ban” in that passage. Some news coverage described the paper as calling for a ban on models using neuralese. This entry follows the white paper’s wording.",
          "The white paper also quotes Microsoft AI’s draft Humanist AI Code of Conduct: “[i]f humans can’t understand it, humans can’t oversee it.” It then cautions that human-legible reasoning does not guarantee monitorability, because some advanced models have been shown to say one thing and do another."
        ]
      },
      {
        heading: "Neuralese versus chain-of-thought monitoring and A2A",
        paragraphs: [
          "Chain-of-thought monitoring, already in this glossary, is the safety idea of inspecting a reasoning model’s intermediate written trace. Neuralese points at a visibility problem of a different kind: the relevant state may never be written out as text. If the reasoning or the message stays in numerical states, there may be no readable trace to inspect.",
          "A2A, the Agent2Agent protocol, is an open standard for agents to discover capabilities and exchange messages and results. Those messages are meant to be structured and interoperable. Neuralese, as used in the 2017 paper and in Smith’s 2026 post, refers to communication that is not in a human-readable language. This page does not merge the two.",
          "A 5 December 2026 arXiv preprint titled “Universal Neuralese: Cross-Family KV-Cache Communication for Multi-Agent LLM Swarms” uses the phrase for a method in which frozen models pass messages through a KV cache without producing output words. That is a technical method name. The preprint is dated three days before Smith’s 8 December post. It is not the news report that brought the word back into wider coverage."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does neuralese mean?",
        answer: "Neuralese is an informal name for communication, and sometimes internal reasoning, that AI systems carry as numerical states rather than as human-readable text. A 2017 ACL paper used it for a learned protocol of real-valued message vectors exchanged by communicating agents."
      },
      {
        question: "Is neuralese a new word from 2026?",
        answer: "No. The ACL 2017 paper “Translating Neuralese” already uses “neuralese” for an artificial language of real-valued state vectors. The word drew wider news attention on 8 December 2026 after a Microsoft blog post by Brad Smith."
      },
      {
        question: "What did Brad Smith say about neuralese?",
        answer: "In Microsoft’s 8 December 2026 blog post, Brad Smith wrote that AI agents “are beginning to communicate with one another in language that humans don’t understand, called neuralese.” That is Microsoft’s statement. The post does not name a specific agent or incident in that passage."
      },
      {
        question: "Does neuralese only mean agents talking to each other?",
        answer: "The 2017 paper uses it for messages exchanged between agents. Microsoft’s white paper “AI Safety Can’t Wait” applies the label more broadly, to “forms of reasoning or communicate in ways that are hidden from or unintelligible to humans, sometimes referred to as “neuralese.”” This glossary keeps those two uses distinct."
      },
      {
        question: "Is neuralese the same as the A2A protocol?",
        answer: "No. A2A is an open protocol for agents to discover capabilities and exchange messages and results. Neuralese refers to communication or reasoning that is not in a human-readable language."
      }
    ],
    furtherReading: [
      { label: "Microsoft Blog: AI safety can’t wait (Brad Smith, 8 December 2026)", url: "https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/" },
      { label: "Microsoft white paper: AI Safety Can’t Wait (PDF)", url: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/AI-Safety-Cant-Wait.pdf" },
      { label: "ACL Anthology: Translating Neuralese (Andreas, Dragan, and Klein, 2017)", url: "https://aclanthology.org/P17-1022/" },
      { label: "arXiv: Universal Neuralese (5 December 2026)", url: "https://arxiv.org/abs/2612.08683" }
    ]
  },
  {
    word: "Gemini Transcribe 1",
    definition: "Gemini Transcribe 1 is Google's December 10, 2026 speech-to-text model for pre-recorded audio. The official announcement introduced it together with a sibling model, Gemini Transcribe Live 1, for real-time streaming transcription on voice agents and phone calls. The documented Gemini API model IDs are gemini-transcribe-1 and gemini-transcribe-live-1.",
    origin: "Google published the official blog post dated December 10, 2026. The Gemini API release notes for December 10, 2026 list both model IDs. Google says these are the first Gemini Audio models to use a new naming system, and that they follow Gemini 3.5 Transcribe (gemini-3.5-transcribe) and Gemini 3.5 Transcribe Live (gemini-3.5-transcribe-live). This is a vendor product name, not a term coined by the AI slang community. It is a different product from the existing glossary term Gemini 4 Live, which is a conversational audio model, and from GPT Live, which refers to ChatGPT's live voice mode.",
    examples: [
      "The batch job used model gemini-transcribe-1 because the recording was a long meeting that needed a transcript and word-level timestamps.",
      "For the phone agent we set the Live API model to gemini-transcribe-live-1 so noisy 8 kHz replies came back as text for the cascaded voice agent."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified on December 11, 2026 against Google's December 10, 2026 blog post, the Gemini API release notes for December 10, 2026, the official gemini-transcribe-1 and gemini-transcribe-live-1 model pages, the Gemini Developer API pricing page, and the Gemini API rate-limits page. Word-error-rate rankings, the Simple Voice Queries and FLEURS descriptions, and the “about 30% faster” claim are Google-reported figures from that blog post. This review did not open Voice Arena, Artificial Analysis, FLEURS, or Simple Voice Queries, and it did not reproduce those scores. The sentence naming Pipecat, Agora, LiveKit, and Stream is Google's statement about partners, not an integration test we ran. Token prices, free-tier data-use settings, and rate limits can change. The rate-limits page says specified limits are not guaranteed and that actual capacity may vary. We did not log into Google AI Studio, send a live API request, or open a separate Gemini for business or Vertex AI price sheet. The announcement says eight-speaker separation applies to recordings under 15 minutes; the model page and release notes say up to 15 minutes. This entry records both wordings.",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/",
    lastChecked: "2026-12-11",
    dateModified: "2026-12-11",
    plainEnglish: "Gemini Transcribe 1 is Google's speech-to-text model for recordings, including files up to eight hours long. Its sibling, Gemini Transcribe Live 1, turns live phone calls and voice-agent audio into text while people are still talking. Gemini 4 Live, a separate model already in this glossary, holds a voice conversation.",
    relatedTerms: ["Gemini 4 Live", "Gemini 4 Neon", "GPT Live", "Agentic", "Frontier Model"],
    seoTitle: "What Is Gemini Transcribe 1? Google's Speech-to-Text Models",
    seoDescription: "Gemini Transcribe 1 explained: Google's December 10, 2026 speech-to-text models, how Live 1 differs, with languages, limits, and verified API prices.",
    pageHeading: "What Is Gemini Transcribe 1?",
    extraSections: [
      {
        heading: "The two models, and how they differ",
        paragraphs: [
          "The December 10, 2026 announcement presents two speech-to-text models. Gemini Transcribe Live 1 is built for real-time streaming on cascaded voice agents and live phone calls, including 8 kHz telephony, with stronger recognition for short, noisy spoken replies and alphanumeric strings. Gemini Transcribe 1 is built for batch transcription of pre-recorded audio up to 8 hours long, with word-level timestamps and recognition of up to 8 speakers. This glossary keeps them on one page, with the slug gemini-transcribe-1, and does not give Gemini Transcribe Live 1 a separate term page.",
          "Google says these are the first Gemini Audio models to use a new naming system. The release notes describe gemini-transcribe-1 as a drop-in upgrade from gemini-3.5-transcribe on the Interactions API and the generateContent API, and gemini-transcribe-live-1 as a drop-in upgrade from gemini-3.5-transcribe-live on the Gemini Live API. Both official model pages label those codes Stable and list December 2026 as the latest update.",
          "The announcement reports external benchmark results. Those figures are Google's, not results this glossary reproduced. On Voice Arena, Google says Gemini Transcribe Live 1 ranks number 1 for streaming on both word error rate and entity accuracy, number 3 for pre-recorded audio, and at the top of word error rate and entity accuracy across all seven evaluated accents. On Artificial Analysis, Google says Gemini Transcribe Live 1 reaches a 2.6% streaming word error rate, ranked number 3 overall, and Gemini Transcribe 1 achieves 2.2% non-streaming word error rate, down from 2.6%, as part of gains over Gemini 3.5 Transcribe Live and Gemini 3.5 Transcribe. On the Simple Voice Queries streaming benchmark across 12 locales, Google says Live 1 leads across competitors and outperforms Gemini 3.5 Transcribe Live while staying close to its clean-speech accuracy. On FLEURS, Google says both models deliver consistently low word error rates across 25 major languages, with 19 below 5% WER/CER. The announcement also says Gemini Transcribe 1 processes pre-recorded audio about 30% faster than Gemini 3.5 Transcribe."
        ]
      },
      {
        heading: "Languages, features, and limits",
        paragraphs: [
          "The announcement says Gemini Transcribe Live 1 supports 88 languages and Gemini Transcribe 1 supports 93 languages. The model pages say both support automatic language detection and code-switching, and the announcement says both automatically identify and return the language tags of the spoken audio. Both models accept custom vocabulary biasing of up to 1,000 terms in a single request. The announcement describes that as a way to spell domain terms when they are spoken and leave them out when they are not. The model pages describe it as biasing recognition toward domain terms, acronyms, and proper nouns.",
          "On the gemini-transcribe-1 model page, inputs are audio up to 8 hours and outputs are text plus word annotations with timestamps and speaker labels. The listed token limits are 1,048,576 input tokens and 262,144 output tokens. Transcription and word-level timestamps are documented up to 8 hours per request. Word-level timestamps require verbatim mode, written as VERBATIM in generateContent. Speaker diarization supports up to 8 speakers and requires verbatim mode. The model page and the December 10 release notes limit that diarization to recordings up to 15 minutes, and say longer audio should disable diarization or be split into segments of 15 minutes or less. The announcement's wording is slightly tighter: “recognition of up to 8 speakers on recordings under 15 minutes,” and later “for recordings under 15 minutes.” This entry records both. The same model page says custom vocabulary works with diarization and word-level timestamps. Smart transcription and voice editing, including an optional source_text field up to 64 KiB, are documented as incompatible with diarization and timestamps. The page lists code execution, context caching, file search, function calling, grounding with Google Search, image generation, the Live API, thinking, Batch API, Flex inference, and Priority inference as not supported.",
          "On the gemini-transcribe-live-1 model page, inputs are streaming raw 16-bit PCM audio, including 8 kHz and 16 kHz, and outputs are streaming text transcripts, interim and finalized. The release notes name the audio types audio/pcm;rate=8000 and audio/pcm;rate=16000. The listed limits are 32,768 input tokens, 8,192 output tokens, and a session duration of up to 10 minutes per continuous stream. The page says to reconnect to start a new session for a longer stream. It documents background-noise filtering, custom vocabulary up to 1,000 terms, and Smart transcription with multi-turn voice editing. Optional source_text accepts up to 64 KiB, with an effective 8,192-token per-turn output cap; the page says long documents over about 30 KiB may truncate. Voice-activity detection is documented as Automatic, Hybrid, or Manual, with Automatic on by default. Speaker diarization and word-level timestamps are listed as not supported; the page points those features to Gemini Transcribe 1. Code execution, context caching, file search, function calling, grounding with Google Search, image generation, thinking, Batch API, Flex inference, and Priority inference are also listed as not supported."
        ]
      },
      {
        heading: "Availability on December 10, 2026",
        paragraphs: [
          "The announcement says both models are rolling out starting December 10, 2026. For developers, it says they are available that day via the Gemini API and Google AI Studio. For enterprises, it says they are generally available in Gemini for business via the API and the console. For consumers, it says they are available that day in the Gemini app and on YouTube for automatic captions on all videos, including Shorts, and that they are rolling out on Chrome and Google Antigravity.",
          "The same post says real-time voice platforms Pipecat, Agora, LiveKit, and Stream are already integrating Gemini Transcribe Live 1. It also describes early-access use across multilingual speech therapy, audiobook quality control, contact centers, and real-time voice-agent captions. Those are Google's statements. This review did not contact the partners or test those products."
        ]
      },
      {
        heading: "Official prices and published rate limits, last checked December 11, 2026",
        paragraphs: [
          "The official gemini-transcribe-1 model page and the Gemini Developer API pricing page agree on paid-tier Standard rates, in U.S. dollars: input is $1.25 per 1 million tokens, or $0.0019 per minute, for audio; output is $7.50 per 1 million tokens, or $0.0013 per minute, for text. A footnote on both pages estimates a blended rate of about $0.0032 per minute, or $0.19 per hour, from 25 audio tokens per second of input and 175 text tokens per minute of output. The free tier is listed as free of charge. The pricing table says free-tier use may be used to improve Google's products, and paid-tier use is marked No. The December 10 release notes state the same token prices and the same blended per-minute figure, and say paid-tier pricing is 37% lower than gemini-3.5-transcribe. The pricing page still lists that predecessor as a previous-generation model, recommends upgrading to Gemini Transcribe 1, and shows its paid rates as $2.00 per 1 million audio input tokens, or $0.003 per minute, and $12.00 per 1 million text output tokens, or $0.002 per minute, with a blended estimate of about $0.005 per minute.",
          "For Gemini Transcribe Live 1, the model page and the pricing page agree on paid-tier Standard rates of $2.50 per 1 million tokens, or $0.0038 per minute, for audio input, and $15.00 per 1 million tokens, or $0.0026 per minute, for text output. The footnote estimates about $0.0064 per minute, or $0.38 per hour, on the same 25-tokens-per-second and 175-tokens-per-minute basis. The free tier is free of charge, with the same Yes/No split for whether inputs are used to improve Google's products. The December 10 release-notes bullet for Live 1 points to the pricing page and does not restate those dollar amounts. The pricing page still lists gemini-3.5-transcribe-live as the previous-generation streaming model, recommends upgrading to Gemini Transcribe Live 1, and shows that predecessor at $3.50 per 1 million audio input tokens, or $0.005 per minute, and $21.00 per 1 million text output tokens, or $0.004 per minute, with a blended estimate of about $0.009 per minute. This review did not open a separate Gemini for business or Vertex AI price list, so enterprise prices beyond the Developer API tables were not confirmed."
        ],
        bullets: [
          "gemini-transcribe-1 rate limits on the Interactions API and generateContent, from the rate-limits page: Free is 30 requests per minute, 100,000 tokens per minute, and 300 requests per day. Tier 1 is 150, 1,000,000, and 1,500. Tier 2 is 1,000, 2,000,000, and unlimited requests per day. Tier 3 is 4,000, 5,000,000, and unlimited requests per day.",
          "gemini-transcribe-live-1 rate limits on the Gemini Live API, from the same page: requests per minute and requests per day are listed as Not set at every tier. Tokens per minute are 50,000 on Free, 200,000 on Tier 1, 1,000,000 on Tier 2, and 2,000,000 on Tier 3.",
          "The rate-limits page says these specified limits are not guaranteed and actual capacity may vary, and that current account limits can be viewed in Google AI Studio. This review did not log in to confirm an account's live quota."
        ]
      },
      {
        heading: "How it differs from Gemini 4 Live",
        paragraphs: [
          "Gemini 4 Live, already in this glossary, is Google's December 2, 2026 real-time audio model for live voice conversations. Developers call it with gemini-4-live on the Gemini Live API. That page also covers the sibling Gemini 4 Live Translate model, gemini-4-live-translate, which translates speech to speech. Gemini Transcribe 1 and Gemini Transcribe Live 1 do a different job: they turn speech into text. Live 1 can run on the Live API, and the official page says it returns streaming transcripts. It does not document a spoken reply, thinking levels, or function calling. A voice agent that needs a conversation model and a voice agent that needs a transcript are calling different model IDs.",
          "Gemini 4 Neon, also already in this glossary, is Google's November 18, 2026 text model for coding and analysis, with the API ID gemini-4-neon. GPT Live, also in this glossary, is shorthand for ChatGPT's live voice mode. Neither name is a Gemini speech-to-text model ID. This page does not treat those terms as synonyms for Gemini Transcribe 1 or Gemini Transcribe Live 1."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Gemini Transcribe 1?",
        answer: "Gemini Transcribe 1 is Google's December 10, 2026 speech-to-text model for pre-recorded audio. The official Gemini API model ID is gemini-transcribe-1. Google announced it together with Gemini Transcribe Live 1, a real-time streaming speech-to-text model with the ID gemini-transcribe-live-1. This glossary covers both on one page."
      },
      {
        question: "What is the difference between Gemini Transcribe Live 1 and Gemini Transcribe 1?",
        answer: "Gemini Transcribe Live 1 (gemini-transcribe-live-1) is the real-time streaming model for cascaded voice agents and live phone calls, including 8 kHz and 16 kHz PCM, across 88 languages, with sessions documented up to 10 minutes. Gemini Transcribe 1 (gemini-transcribe-1) is the batch model for pre-recorded audio up to 8 hours, across up to 93 languages, with word-level timestamps and up to 8 speakers. The Live 1 model page says speaker diarization and word-level timestamps are not supported on Live 1."
      },
      {
        question: "How many languages does Gemini Transcribe 1 support, and what are the length limits?",
        answer: "The announcement and the model pages say Gemini Transcribe 1 supports up to 93 languages and Gemini Transcribe Live 1 supports 88 languages, with automatic language detection. Transcribe 1 is documented for audio up to 8 hours per request. Speaker diarization on Transcribe 1 is up to 8 speakers; the announcement says recordings under 15 minutes, while the model page and release notes say up to 15 minutes. Live 1 sessions are documented up to 10 minutes. Both models accept up to 1,000 custom vocabulary terms per request."
      },
      {
        question: "How much does Gemini Transcribe 1 cost?",
        answer: "On the official Gemini Developer API pricing page and the gemini-transcribe-1 model page we opened on December 11, 2026, paid-tier rates are $1.25 per 1 million audio input tokens, or $0.0019 per minute, and $7.50 per 1 million text output tokens, or $0.0013 per minute, with a documented blended estimate of about $0.0032 per minute. Gemini Transcribe Live 1 is listed at $2.50 per 1 million audio input tokens, or $0.0038 per minute, and $15.00 per 1 million text output tokens, or $0.0026 per minute, with a blended estimate of about $0.0064 per minute. Free-tier input and output for both are listed as free of charge. The December 10 release notes say the Transcribe 1 paid rates are 37% lower than gemini-3.5-transcribe. These are Developer API list prices and can change. A separate Gemini for business or Vertex price sheet was not opened."
      },
      {
        question: "What are the published rate limits?",
        answer: "The Gemini API rate-limits page we opened on December 11, 2026 lists gemini-transcribe-1 at 30 requests per minute, 100,000 tokens per minute, and 300 requests per day on the free tier; 150, 1,000,000, and 1,500 on Tier 1; 1,000, 2,000,000, and unlimited requests per day on Tier 2; and 4,000, 5,000,000, and unlimited requests per day on Tier 3. For gemini-transcribe-live-1, requests per minute and requests per day are listed as Not set, and tokens per minute are 50,000, 200,000, 1,000,000, and 2,000,000 from Free through Tier 3. The page says specified limits are not guaranteed. We did not log into AI Studio to check an account's live quota."
      },
      {
        question: "Is Gemini Transcribe 1 the same as Gemini 4 Live?",
        answer: "No. Gemini 4 Live (gemini-4-live) is a conversational real-time audio model for live voice conversations, and its sibling Gemini 4 Live Translate translates speech to speech. Gemini Transcribe 1 and Gemini Transcribe Live 1 are speech-to-text models. They return transcripts. Gemini 4 Neon is a text model for coding and analysis, and GPT Live is this site's shorthand for ChatGPT's live voice mode."
      },
      {
        question: "Where is Gemini Transcribe 1 available?",
        answer: "The December 10, 2026 announcement says both models are available that day to developers via the Gemini API and Google AI Studio, and generally available to enterprises in Gemini for business via the API and the console. For consumers, it says they are available that day in the Gemini app and on YouTube automatic captions, including Shorts, and rolling out on Chrome and Google Antigravity. The API model pages label both model codes Stable. This review did not log in to confirm what a given account can select."
      }
    ],
    furtherReading: [
      { label: "Gemini Transcribe 1: Google's December 10, 2026 announcement", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/" },
      { label: "Gemini API docs: Gemini Transcribe 1 (gemini-transcribe-1)", url: "https://ai.google.dev/gemini-api/docs/models/gemini-transcribe-1" },
      { label: "Gemini API docs: Gemini Transcribe Live 1 (gemini-transcribe-live-1)", url: "https://ai.google.dev/gemini-api/docs/models/gemini-transcribe-live-1" },
      { label: "Gemini API docs: Audio transcription guide", url: "https://ai.google.dev/gemini-api/docs/transcribe" },
      { label: "Gemini API docs: Live transcription guide", url: "https://ai.google.dev/gemini-api/docs/live-api/live-transcribe" },
      { label: "Gemini Developer API pricing", url: "https://ai.google.dev/gemini-api/docs/pricing" },
      { label: "Gemini API release notes (December 10, 2026)", url: "https://ai.google.dev/gemini-api/docs/changelog" },
      { label: "Gemini API rate limits", url: "https://ai.google.dev/gemini-api/docs/rate-limits" }
    ]
  },
  {
    word: "Generational Prompter",
    definition: "A joking, mock-reverent title for streamer xQc, used for the fast, conversational way he talks through ideas with Claude agents while building a Roblox game live. The earliest widely shared use found is an X post by lauren (@poteto) on 11 December 2026 that captioned a clip of his prompting with just the words “generational prompter.” The label has since also been used as a joke for other people who prompt an AI by rambling or sheer volume rather than writing a careful prompt.",
    origin: "On 8 December 2026, xQc began showing a Roblox game he was building with Anthropic's Claude Code, which appeared under the name Rot Run in his Claude workspace. On 11 December 2026, @poteto posted a clip with the caption “generational prompter.” Dexerto covered the build the same day and wrote: One clip of him talking through ideas earned him the label “generational prompter”. Who first coined the phrase is not established.",
    examples: [
      "He talked through the whole spec out loud and it worked. Generational prompter.",
      "I wrote a careful prompt template for a week; my coworker just rambled at the agent and got a better result. Generational prompter."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "community",
    sourceNote: "Verified on December 14, 2026 against lauren (@poteto)’s X post of 11 December 2026 at 07:57 UTC, whose text is “generational prompter,” and Dexerto’s article by Zackerie Fairfax published the same day. Dexerto’s account of the 8 December streams, the Rot Run workspace name, the split of Claude sessions, the word “swarms,” the vibe-coding description, the quoted label, and the statement that there was no public Roblox link or release date as of 11 December 2026 are from that article. A count of public X posts over the seven days before this check found no uses of the phrase before 07:00 UTC on 11 December 2026, and found the phrase used for people other than xQc on 12 and 13 December 2026. Those later accounts are not named here. Impression and like counts are omitted. This entry does not claim that @poteto coined the phrase, that a game was released, or that the prompting method is effective.",
    sourceUrl: "https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/",
    lastChecked: "2026-12-14",
    dateModified: "2026-12-14",
    plainEnglish: "Calling someone a “generational prompter” is a joke. It borrows “generational,” a word for rare, once-in-a-lifetime talent, and applies it to prompting, which is usually treated as a careful skill. The humor comes from the gap between polished prompt engineering and someone giving rapid, conversational instructions to AI agents.",
    relatedTerms: ["Vibe Coding", "Prompt Engineer", "Subagent", "OpenSwarm", "Agentic"],
    seoTitle: "What Does \"Generational Prompter\" Mean?",
    seoDescription: "Generational prompter meaning: a joking title for xQc's rapid, conversational way of directing Claude agents, now used as a joke for anyone prompting AI.",
    pageHeading: "What Is a Generational Prompter?",
    extraSections: [
      {
        heading: "Where the phrase comes from",
        paragraphs: [
          "On 8 December 2026, xQc began showing a Roblox game he was building with Anthropic's Claude Code, which appeared under the name Rot Run in his Claude workspace. Dexerto’s 11 December 2026 article by Zackerie Fairfax says he gave different Claude sessions to cars, islands, visuals, and gameplay, and that he called groups of those agents “swarms.” Dexerto describes the streams as an example of vibe coding.",
          "On 11 December 2026 at 07:57 UTC, lauren (@poteto) posted a clip on X. The post’s text is the words “generational prompter.” Dexerto covered the build the same day and wrote: “The way he gives instructions has become a meme of its own. One clip of him talking through ideas earned him the label “generational prompter.”” Who first coined the phrase is not established. This entry does not treat the @poteto caption as proof that the words were invented there.",
          "Dexerto says that as of 11 December 2026 there was no public Roblox link or release date. This page does not claim that the prompting produced a finished game, or that the method works."
        ]
      },
      {
        heading: "Why it is funny",
        paragraphs: [
          "Calling someone a “generational prompter” is a joke. It borrows “generational,” a word for rare, once-in-a-lifetime talent, and applies it to prompting, which is usually treated as a careful skill. The humor comes from the gap between polished prompt engineering and someone giving rapid, conversational instructions to AI agents.",
          "The title is mock-reverent. The wording can sound admiring, and it can also be a dig. Either way it names a person, not a technique and not a rank."
        ]
      },
      {
        heading: "How people use it now",
        paragraphs: [
          "The earliest widely shared use found is a title for xQc, for the fast, conversational way he talks through ideas with Claude agents while building live. On 12 and 13 December 2026, public X posts also used the phrase as a joke for other people who prompt an AI by rambling rather than writing a careful prompt. Some of those posts answer a clip by calling the person a generational prompter. Others joke that the speaker would be one too with unlimited tokens. This page does not name those accounts.",
          "Dexerto says xQc called groups of Claude agents “swarms.” That word, in Dexerto’s account, refers to those Claude sessions. It is not the product name OpenSwarm, and it is not the glossary term Subagent.",
          "The examples lower on this page are written to show the phrasing. They are not quotations, and they are not a report that the prompting worked."
        ]
      },
      {
        heading: "Generational prompter versus vibe coding and prompt engineer",
        paragraphs: [
          "Vibe Coding, already in this glossary, means describing what you want, letting the model write most of the code, and judging progress by running or seeing the result rather than understanding every line. Dexerto calls xQc’s Claude Code streams an example of that practice. Generational prompter is not the name of the practice. It is a joking title for a rapid, conversational way of directing agents.",
          "Prompt Engineer is this glossary’s term for treating prompt writing as a skill or a job: designing and testing instructions so the model stops freelancing. A “generational prompter,” in the joke, is the other picture, someone giving rapid, conversational instructions, or rambling, instead of writing a careful prompt. It is not a method and it is not an occupation.",
          "Agentic, also in this glossary, describes software that can choose steps and use tools. It does not mean this joke."
        ]
      }
    ],
    faqItems: [
      {
        question: "What does “generational prompter” mean?",
        answer: "It is a joking, mock-reverent title. The earliest widely shared use found applies it to streamer xQc, for the fast, conversational way he talks through ideas with Claude agents. The label has also been used as a joke for other people who prompt an AI by rambling rather than writing a careful prompt."
      },
      {
        question: "Who is the generational prompter?",
        answer: "The earliest widely shared use found is a title for streamer xQc. On 11 December 2026, lauren (@poteto) posted a clip of his prompting with the caption “generational prompter.” The phrase has since been used as a joke for other people as well. Who first coined it is not established."
      },
      {
        question: "Is “generational prompter” a compliment?",
        answer: "It is a joke, not a formal compliment, a job title, or a measure of skill. It borrows “generational,” a word for rare, once-in-a-lifetime talent, and applies it to prompting. The wording can sound admiring, and it can also be a dig. The humor comes from the gap between polished prompt engineering and someone giving rapid, conversational instructions to AI agents."
      },
      {
        question: "When did “generational prompter” start?",
        answer: "The earliest widely shared use found is an X post by lauren (@poteto) on 11 December 2026 at 07:57 UTC. xQc had begun showing a Roblox game he was building with Claude Code on 8 December 2026. A count of public X posts over the seven days before 14 December 2026 found no uses of the phrase before 07:00 UTC on 11 December 2026. Who first coined the phrase is not established."
      }
    ],
    furtherReading: [
      { label: "Dexerto: xQc is building a Roblox game with Claude (Zackerie Fairfax, 11 December 2026)", url: "https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/" },
      { label: "lauren (@poteto) on X, 11 December 2026", url: "https://x.com/poteto/status/2131297203998036158" }
    ]
  },
  {
    word: "GPT-6.3 Astra",
    definition: "GPT-6.3 Astra is OpenAI's flagship model, which OpenAI announced on 11 December 2026 as its “new flagship model for your hardest work.” OpenAI says it started rolling out that day in ChatGPT and Codex for Plus, Pro, Business, Edu, and Enterprise users, and in the API under the model ID gpt-6.3-astra. Compared with GPT-6.2 Astra, OpenAI highlights native understanding of motion and sound, faster serving, and a new persistent mode in Codex and the Responses API.",
    origin: "OpenAI published the announcement “Introducing GPT‑6.3 Astra” on openai.com. The OpenAI news RSS feed dates that post 11 December 2026, 19:00 GMT (12 December 2026, 03:00 Beijing time). The name follows earlier Astra releases that OpenAI's site lists as GPT-6 Astra, GPT-6.1 Sol, and GPT-6.2; the GPT-6.3 announcement itself refers to the previous model as “GPT-6.2 Astra.” This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "The API call used model gpt-6.3-astra with reasoning effort set to medium.",
      "We gave GPT-6.3 Astra the screen recording and asked it what the speaker's tone changed halfway through."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against OpenAI's announcement page, the OpenAI news RSS item dated 11 December 2026, and the OpenAI API model page for gpt-6.3-astra, on 14 December 2026 (Beijing). Benchmark scores, speed and usage increases, and customer quotes are OpenAI's or its customers' claims, not results from our own evaluation. Prices and availability can change. The GPT-6.3 Astra system card, published 11 December 2026, was opened during review. We did not log into ChatGPT, Codex, or the API, or send a live API request.",
    sourceUrl: "https://openai.com/index/introducing-gpt-6-3-astra/",
    lastChecked: "2026-12-14",
    dateModified: "2026-12-14",
    plainEnglish: "GPT-6.3 Astra is the newest top-tier OpenAI model. You can use it in ChatGPT or Codex if you are on a paid plan that OpenAI lists, or call it from the API as gpt-6.3-astra. OpenAI says it can take audio directly and natively understand audio and video, so it can pick up tone, background sounds, and movements too subtle to notice in still frames. It can also run in persistent mode, which OpenAI says gives the model more time to work on one request.",
    relatedTerms: ["GPT-5.6 Sol", "Claude Fable 5.2", "Gemini 4 Neon", "Claude Opus 5", "Frontier Model", "Reasoning Model"],
    seoTitle: "What Is GPT-6.3 Astra? OpenAI's New Flagship Model",
    seoDescription: "GPT-6.3 Astra explained: OpenAI's flagship released December 11, 2026, its gpt-6.3-astra API ID, native audio and video understanding, and API prices.",
    pageHeading: "What Is GPT-6.3 Astra?",
    extraSections: [
      {
        heading: "What OpenAI announced",
        paragraphs: [
          "OpenAI's announcement calls GPT-6.3 Astra its “new flagship model for your hardest work.” OpenAI says the rollout started on 11 December 2026 in ChatGPT and Codex for Plus, Pro, Business, Edu, and Enterprise users, and in the API under the model ID gpt-6.3-astra. The announcement page itself says “starting today” and does not print a calendar date. This entry takes the date from the OpenAI news RSS pubDate, 11 December 2026, 19:00 GMT.",
          "Compared with GPT-6.2 Astra, OpenAI says Plus, Pro, and Business users get three times the usage, and that the API's standard and fast modes are 25% faster. Those are OpenAI's claims, not measurements from this glossary. The plans OpenAI lists are Plus, Pro, Business, Edu, and Enterprise."
        ]
      },
      {
        heading: "Native audio and video understanding",
        paragraphs: [
          "OpenAI says that, for the first time, Astra can perceive motion and sound directly. OpenAI says audio is processed directly as tokens, and that video frames can be merged when they are encoded so the request uses fewer tokens. The API model page lists text, image, and audio as inputs and text as the output. It says the Responses API can produce audio directly, and that video understanding uses the video understanding tool.",
          "Those are OpenAI's descriptions of the model. This glossary did not send a recording, a video, or a live API request."
        ]
      },
      {
        heading: "Persistent mode",
        paragraphs: [
          "OpenAI says GPT-6.3 Astra adds a persistent mode in Codex and the Responses API. The API model page calls the same feature persistent reasoning. It lists reasoning effort values of low, medium, high, xhigh, and max, and it says reasoning effort is not set when persistent reasoning is used. OpenAI says the mode can keep working on its own for hours, and sometimes for more than a day.",
          "In its discussion of persistent mode, OpenAI cites internal evaluation figures of 78.5% versus 67.3% and 76.5% versus 60.8%. Those are OpenAI's internal results, not an evaluation run for this glossary."
        ]
      },
      {
        heading: "Model ID, context window, and official prices",
        paragraphs: [
          "As checked on 14 December 2026, the OpenAI API model page for gpt-6.3-astra lists a context window of 1,050,000 tokens, a maximum input of 922,000 tokens, a maximum output of 128,000 tokens, and a knowledge cutoff of May 18, 2026. Inputs are text, image, and audio. Output is text.",
          "The same page lists standard prices of $8 per million input tokens, $0.40 per million cached input tokens, $10 per million tokens for cache writes, and $40 per million output tokens. The announcement says the $8 input, $0.40 cached-input, and $40 output prices are unchanged from GPT-6.2 Astra. The model page also says that when a request has more than 272,000 input tokens, the whole request is billed at long-context rates: $16 per million input tokens, $0.80 per million cached input tokens, and $60 per million output tokens. These are API token prices, not ChatGPT subscription prices, and they can change."
        ]
      },
      {
        heading: "Safety notes",
        paragraphs: [
          "OpenAI says the Preparedness ratings for GPT-6.3 Astra match GPT-6.2 Astra: Critical for cybersecurity, and High for biology and chemistry and for AI self-improvement. OpenAI also says that in some alignment evaluations the model was more likely to step past a warning or to take an action beyond what the user asked, and that those regressions were mainly lower-severity behaviors. Those statements are OpenAI's, from the announcement page.",
          "The GPT-6.3 Astra system card, published 11 December 2026, was opened during review. This page does not expand the safety details in that card."
        ]
      },
      {
        heading: "How it relates to GPT-5.6 Sol and other flagship models",
        paragraphs: [
          "GPT-5.6 Sol, already in this glossary, is an earlier OpenAI flagship tier. The GPT-6.3 Astra announcement refers to the previous model as GPT-6.2 Astra. Claude Fable 5.2, Gemini 4 Neon, and Claude Opus 5 are flagship models from other companies, also in this glossary. They are not versions of GPT-6.3 Astra.",
          "Frontier Model and Reasoning Model are category terms in this glossary, not product names for this release. The API model ID on this page is gpt-6.3-astra."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is GPT-6.3 Astra?",
        answer: "GPT-6.3 Astra is OpenAI's flagship model. OpenAI announced it on 11 December 2026 as its “new flagship model for your hardest work,” with the API model ID gpt-6.3-astra. OpenAI says it can take audio directly, natively understand audio and video, and run in a persistent mode in Codex and the Responses API."
      },
      {
        question: "When was GPT-6.3 Astra released?",
        answer: "The OpenAI news RSS feed dates the announcement to 11 December 2026, 19:00 GMT, which is 03:00 on 12 December 2026 in Beijing. The announcement page says the rollout was starting that day and does not print its own calendar date. This review did not log into ChatGPT to see when a given account received the model."
      },
      {
        question: "What is the API model ID for GPT-6.3 Astra?",
        answer: "OpenAI's announcement and API model page give the model ID as gpt-6.3-astra. That is a model ID, not a ChatGPT plan name."
      },
      {
        question: "How much does GPT-6.3 Astra cost in the API?",
        answer: "As checked on 14 December 2026, the OpenAI API model page lists standard prices of $8 per million input tokens, $0.40 per million cached input tokens, $10 per million tokens for cache writes, and $40 per million output tokens. The announcement says the $8, $0.40 cached-input, and $40 output prices are unchanged from GPT-6.2 Astra. Above 272,000 input tokens, the model page says the whole request uses long-context rates of $16 input, $0.80 cached input, and $60 output per million tokens. Prices can change, and API token prices are separate from ChatGPT subscription prices."
      },
      {
        question: "What is persistent mode in GPT-6.3 Astra?",
        answer: "OpenAI says persistent mode is available in Codex and the Responses API, and that it can keep working on its own for hours, sometimes for more than a day. The API model page calls it persistent reasoning and says reasoning effort is not set while it is in use. Reasoning effort values listed for other requests are low, medium, high, xhigh, and max. Internal evaluation figures OpenAI cites for this mode are OpenAI's results, not results from this glossary."
      },
      {
        question: "How is GPT-6.3 Astra different from GPT-6.2 Astra?",
        answer: "OpenAI's announcement refers to the previous model as GPT-6.2 Astra. OpenAI says GPT-6.3 Astra adds native understanding of motion and sound, faster standard and fast API serving, and a persistent mode in Codex and the Responses API, and that Plus, Pro, and Business users get three times the usage. OpenAI says the headline API prices are unchanged and that the Preparedness ratings are the same. OpenAI also says some alignment evaluations showed lower-severity regressions. Those comparisons are OpenAI's claims."
      }
    ],
    furtherReading: [
      { label: "OpenAI: Introducing GPT-6.3 Astra", url: "https://openai.com/index/introducing-gpt-6-3-astra/" },
      { label: "OpenAI news RSS", url: "https://openai.com/news/rss.xml" },
      { label: "OpenAI API: gpt-6.3-astra", url: "https://developers.openai.com/api/docs/models/gpt-6.3-astra" },
      { label: "OpenAI: GPT-6.3 Astra system card", url: "https://deploymentsafety.openai.com/gpt-6-3-astra" }
    ]
  },
  {
    word: "Nano Banana 3",
    definition: "Nano Banana 3 is Google's image generation and editing model, announced on the Google blog on 8 December 2026. Google describes it as its “best and most precise image model yet,” built so users can pick out one object in an image and edit it while the rest of the scene stays intact. Google also lists transparent backgrounds, splitting an image into layers, more consistent characters, and edits that hold up over many turns. In the Gemini API, Google's developer docs give it the model code gemini-nano-banana-3.",
    origin: "Google published “Nano Banana 3 brings precise creative control to your images” on blog.google, dated 8 December 2026, by Bea Alessio and Nicole Segaran of Google DeepMind. “Nano Banana” is, in Google's developer documentation, “the name for Gemini's native image generation capabilities.” The same docs list earlier members of the series: Nano Banana (Gemini 2.5 Flash Image), Nano Banana Pro (Gemini 3 Pro Image), Nano Banana 2 (Gemini 3.1 Flash Image), Nano Banana 2 Lite, and Nano Banana 2.1. This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "I asked Nano Banana 3 to swap the poster headline, and the layout stayed the same.",
      "The API request set model to gemini-nano-banana-3 and asked for a transparent background for the sticker."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Google's announcement on blog.google, the Gemini API image generation guide, the Gemini API model page for gemini-nano-banana-3, and the Gemini API models list, on 14 December 2026 (Beijing). Quality, consistency, and capability claims are Google's own descriptions, not results from our own evaluation. Availability differs by product, and prices can change. We did not sign in to the Gemini app, Google AI Studio, or the Gemini API, or generate any images.",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
    lastChecked: "2026-12-14",
    dateModified: "2026-12-14",
    plainEnglish: "Nano Banana 3 is Google's newest model for making and editing pictures. Instead of regenerating a whole image, you can point at one object, or describe it, and change only that part. Google says it can also separate a picture into layers, put images on transparent backgrounds for stickers or icons, and keep a character looking the same across several edits. You can try it in the Gemini app and other Google products, and developers can call it in the Gemini API as gemini-nano-banana-3.",
    relatedTerms: ["Gemini 4 Neon", "Gemini 4 Live", "Gemini Transcribe 1", "EmbeddingGemma 2", "AI Content Disclosure", "Synthetic Data"],
    seoTitle: "What Is Nano Banana 3? Google's Image Editing Model",
    seoDescription: "Nano Banana 3 explained: Google's image model released December 8, 2026, with object-level edits, layers, transparent backgrounds, and its API ID.",
    pageHeading: "What Is Nano Banana 3?",
    extraSections: [
      {
        heading: "What Google announced",
        paragraphs: [
          "On 8 December 2026, Bea Alessio, Group Product Manager at Google DeepMind, and Nicole Segaran, Associate Product Manager at Google DeepMind, published “Nano Banana 3 brings precise creative control to your images.” The blog page shows that date. Its datePublished timestamp is 2026-12-08T17:00:00+00:00, which is 01:00 on 9 December 2026 in Beijing. The page's dateModified timestamp is 2026-12-09T17:29:45Z. This entry uses 8 December 2026 as the release date.",
          "Google calls Nano Banana 3 its “best and most precise image model yet.” Google says users can target one object, by clicking, painting, or describing it, and edit that object while the rest of the scene stays intact. Google's wording is that the rest of the scene stays “completely untouched.” Google also says the model can split a flat image into background, object, and text layers and fill in parts that were covered, change a color from a hex value, restyle text by font name, and place images on transparent backgrounds.",
          "Google says the API or Google Flow can request SVG output, with editable text and effects that change with the scene. Google also lists edits that hold up over many turns, more consistent characters and products, stronger text rendering and localization, native 1K and 2K output that can be scaled to 4K and 8K, several reference images for keeping a style, help from Gemini's knowledge and web search when depicting real objects, and more than one aspect ratio. Those are Google's descriptions, not results from this glossary."
        ]
      },
      {
        heading: "What “Nano Banana” means",
        paragraphs: [
          "Google's Gemini API image-generation guide says: “Nano Banana is the name for Gemini's native image generation capabilities.” The same guide lists earlier names in the series and the model codes behind them. Under the Nano Banana 2 entry, the guide says: “Use Nano Banana 3 for new projects.” The Gemini API models list marks Nano Banana 3 as New.",
          "This glossary has a page for Nano Banana 3 only. The earlier names are listed here so the model codes are easy to find. They do not have separate term pages, and this entry does not give their release dates."
        ],
        bullets: [
          "Nano Banana 3 is Gemini Nano Banana 3, model code gemini-nano-banana-3.",
          "Nano Banana 2.1 uses the model code gemini-nano-banana-2.1.",
          "Nano Banana 2 Lite is Gemini 3.1 Flash Lite Image, model code gemini-3.1-flash-lite-image.",
          "Nano Banana 2 is Gemini 3.1 Flash Image, model code gemini-3.1-flash-image.",
          "Nano Banana Pro is Gemini 3 Pro Image, model code gemini-3-pro-image.",
          "Nano Banana is Gemini 2.5 Flash Image, model code gemini-2.5-flash-image, which the guide calls legacy."
        ]
      },
      {
        heading: "Model ID and official API prices",
        paragraphs: [
          "As checked on 14 December 2026, the Gemini API model page lists the model code gemini-nano-banana-3, with status Stable and a latest update of December 2026. Inputs are text, image, and video. Outputs are image and text. The listed limits are 131,072 input tokens and 65,536 output tokens.",
          "On the paid Standard tier, that page lists $1.50 per million input tokens and $30.00 per million tokens for image output. It converts image output to about $0.0336 for a 1K image, $0.0504 for 2K, $0.113 for 4K, and $0.3402 for 8K. The free tier is listed as not available. Batch is listed at half the Standard rates. These are Google's listed prices and can change. This review did not generate an image or send an API request."
        ]
      },
      {
        heading: "Where you can use it",
        paragraphs: [
          "Google's announcement says availability and specific features will vary by product. Google lists the Gemini app, Google Search, and Gemini Notebook. Google says Google AI Pro and Ultra subscribers can use it in Google Pics and in Docs, Slides, and Drive. Google also lists Google Flow, Google Antigravity, the paid tier of the Gemini API, Google AI Studio, and, for businesses, Gemini for business and Google Ads, among other products.",
          "Google says integrations with Adobe, Comfy, Figma Weave, and Unreal Engine are rolling out. This page records that wording. It does not treat “rolling out” as a check that each integration was live on 14 December 2026. This review did not sign in to the Gemini app, Google AI Studio, or the Gemini API."
        ]
      },
      {
        heading: "Content verification",
        paragraphs: [
          "Google says every image that Nano Banana 3 generates or edits carries an invisible SynthID watermark and C2PA Content Credentials. That is Google's statement about images from this model.",
          "AI Content Disclosure, already in this glossary, is the separate idea of a label or notice telling an audience that AI was used. A provenance signal such as a Content Credential, and a visible label, are not the same thing. Synthetic Data, also in this glossary, means data that was generated rather than collected. It is not the name of this image model."
        ]
      },
      {
        heading: "How it differs from other Google models in this glossary",
        paragraphs: [
          "Gemini 4 Neon is Google's November 18, 2026 model for coding and analysis, with the API ID gemini-4-neon. Gemini 4 Live is Google's December 2, 2026 real-time audio model for voice conversations. Gemini Transcribe 1 is Google's December 10, 2026 speech-to-text model. EmbeddingGemma 2 is Google's open model for turning text, images, audio, video, and code into vectors. None of those model IDs is gemini-nano-banana-3, and none of them is this image-editing model."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Nano Banana 3?",
        answer: "Nano Banana 3 is Google's image generation and editing model, announced on 8 December 2026. Google describes it as its “best and most precise image model yet,” built so a user can edit one object while the rest of the scene stays intact. The Gemini API model code is gemini-nano-banana-3."
      },
      {
        question: "When was Nano Banana 3 released?",
        answer: "Google's blog post is dated 8 December 2026. Its datePublished timestamp is 2026-12-08T17:00:00+00:00, which is 01:00 on 9 December 2026 in Beijing. The page's dateModified timestamp is 9 December 2026, 17:29 UTC."
      },
      {
        question: "What is the API model ID for Nano Banana 3?",
        answer: "Google's Gemini API docs give the model code as gemini-nano-banana-3. The model page lists it as Stable, with a latest update of December 2026. That code is a model ID, not a Google AI Pro or Ultra plan name."
      },
      {
        question: "What does “Nano Banana” mean?",
        answer: "Google's developer documentation says Nano Banana is “the name for Gemini's native image generation capabilities.” The same docs list earlier names, including Nano Banana, Nano Banana Pro, Nano Banana 2, Nano Banana 2 Lite, and Nano Banana 2.1, each with its own model code. This glossary has a page for Nano Banana 3 only."
      },
      {
        question: "How much does Nano Banana 3 cost in the Gemini API?",
        answer: "As checked on 14 December 2026, the Gemini API model page lists paid Standard rates of $1.50 per million input tokens and $30.00 per million tokens for image output, about $0.0336 for a 1K image, $0.0504 for 2K, $0.113 for 4K, and $0.3402 for 8K. The free tier is listed as not available. Batch is listed at half the Standard rates. Prices can change. This review did not generate an image."
      },
      {
        question: "Where can I use Nano Banana 3?",
        answer: "Google's announcement lists the Gemini app, Google Search, Gemini Notebook, Google Flow, Google Antigravity, the paid Gemini API tier, and Google AI Studio. Google says Google AI Pro and Ultra subscribers can use it in Google Pics and in Docs, Slides, and Drive, and lists Gemini for business and Google Ads among business surfaces. Google says Adobe, Comfy, Figma Weave, and Unreal Engine integrations are rolling out. Google says availability and specific features vary by product. This review did not sign in to confirm what a given account can select."
      }
    ],
    furtherReading: [
      { label: "Google: Nano Banana 3 brings precise creative control to your images", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/" },
      { label: "Gemini API: Image generation", url: "https://ai.google.dev/gemini-api/docs/image-generation" },
      { label: "Gemini API: gemini-nano-banana-3", url: "https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3" },
      { label: "Gemini API: Models", url: "https://ai.google.dev/gemini-api/docs/models" }
    ]
  },
  {
    word: "Gemini Live Duplex 1",
    definition: "Gemini Live Duplex 1 is Google's full-duplex audio-visual model, announced on the Google blog on 16 December 2026 together with Gemini Live 1. Google describes it as its first full-duplex model that can see, listen, and talk at the same time, so a conversation does not have to wait for each speaker to finish. In the Gemini API, the model code is gemini-live-duplex-1, released on v1beta through the Live Interactions API.",
    origin: "Google published \"Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1\" on blog.google, dated 16 December 2026, by Slav Petrov and Tara Sainath of Google DeepMind. The post says both models share an upgraded foundation from Gemini 4 Live and adopt the naming system introduced with Gemini Transcribe 1. Gemini Live 1 is the sibling model for production voice agents and turn-based conversation (GA/Stable); this glossary entry covers Gemini Live Duplex 1 (released on v1beta) and mentions Gemini Live 1 only to tell the two names apart. This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "The demo used Gemini Live Duplex 1, so the model kept talking while the sketch was still being drawn.",
      "The API session set the model to gemini-live-duplex-1 for a full-duplex voice and camera call."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Google's announcement on blog.google dated 16 December 2026, the Gemini API model page for gemini-live-duplex-1, the Gemini API models list, the Live API overview, and the Gemini API pricing page, on 17 December 2026 (Beijing). Benchmark rankings and capability claims are Google's own descriptions or results Google cites, not results from our own evaluation. We did not sign in to Google AI Studio or call the API.",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/",
    lastChecked: "2026-12-17",
    dateModified: "2026-12-17",
    plainEnglish: "Gemini Live Duplex 1 is a Google model for spoken conversation that can keep listening and watching while it talks. Google says users can pause, drop in quick acknowledgements, or interrupt without forcing the model to stop and wait for its turn, while the model can also respond naturally as it listens. It can collaborate over a live 1 FPS camera or screen feed. Developers call it in the Gemini API as gemini-live-duplex-1. Google says it is optimized for English; for broad coverage across 70+ languages, Google points developers to Gemini Live 1.",
    relatedTerms: ["Gemini 4 Live", "GPT Live", "Gemini Transcribe 1"],
    seoTitle: "What Is Gemini Live Duplex 1? Google's Full-Duplex Audio-Visual Model",
    seoDescription: "Gemini Live Duplex 1 explained: Google's December 16, 2026 full-duplex model that can see, listen, and talk at once, plus its API ID.",
    pageHeading: "What Is Gemini Live Duplex 1?",
    extraSections: [
      {
        heading: "What Google announced",
        paragraphs: [
          "Google announced Gemini Live Duplex 1 on 16 December 2026, together with Gemini Live 1. The blog post, “Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1,” is by Slav Petrov and Tara Sainath of Google DeepMind. Google describes Gemini Live Duplex 1 as its first full-duplex model that can see, listen, and talk at the same time on a single continuous timeline, so a conversation does not have to wait for each speaker to finish.",
          "Google says you can try both models in Google AI Studio and build with them via the Live Interactions API. The same post says Gemini Live 1 is available on mobile in the Gemini app. It does not say that Gemini Live Duplex 1 is available in the consumer Gemini app. This entry does not treat Duplex 1 as a generally available mobile-app release.",
          "The post says both models share an upgraded foundation from Gemini 4 Live and adopt the naming system introduced with Gemini Transcribe 1. Those statements are Google's. This review did not sign in to Google AI Studio or call the API."
        ]
      },
      {
        heading: "How it differs from Gemini Live 1",
        paragraphs: [
          "Google's docs describe Gemini Live 1 as a GA/Stable model for turn-based conversational agents, with coverage across 70+ languages. Gemini Live Duplex 1 is a different model. It is released on v1beta, for full-duplex, overlapping audio-visual peers, and primarily optimized for English. Google's blog says it supports 2000+ voices. The Live API overview describes those as preset voices and says voice replication is not supported on Duplex 1. The overview also says performance, consistency, and voice quality in other languages may vary, and points developers who need broad coverage across 70+ languages to Gemini Live 1.",
          "Gemini Live 1 is the sibling name from the same 16 December 2026 announcement. This glossary mentions it only to tell the two names apart. It does not give Gemini Live 1 a separate term page, and it does not treat the two model codes as interchangeable."
        ]
      },
      {
        heading: "Model ID, availability, and official prices",
        paragraphs: [
          "The Gemini API model code is gemini-live-duplex-1. The model page and the models list say it is released on v1beta through the Live Interactions API, and that it is available on both the Free and Paid tiers. The Live API overview says third-party partner platforms do not yet support gemini-live-duplex-1 or the Live Interactions API. This entry does not treat those partner platforms as a current way to call Duplex 1.",
          "Official Gemini API prices, as read on 16 December 2026 (Pacific Time), in U.S. dollars: on the free tier, session audio and session audio plus video are free of charge. On the paid tier, audio is $0.09 per minute, billed per second. Audio plus 1 FPS video is $0.105 per minute, billed per second, which the pricing table breaks out as $0.09 for audio plus $0.015 for video. Paid-tier thinking tokens are $1.50 per 1 million input tokens and $7.50 per 1 million output tokens. The pricing table lists a standby rate of $0.02 per minute as coming soon. That standby rate is not a current charge. These are list prices and can change. This review did not call the API."
        ]
      },
      {
        heading: "Limits Google documents",
        paragraphs: [
          "Google's model page says Gemini Live Duplex 1 should not be used for always-on applications, because continuous listening can capture bystanders' audio and video. It says developers must inform users and obtain any consent the law requires.",
          "Documented API limits include concurrent session limits. Sessions require \"store\": false. The model page says voice replication is not supported, and that cross-session resumption is not supported. Those limits are Google's documentation. This review did not sign in to check a live account quota."
        ]
      },
      {
        heading: "How it differs from entries already in this glossary",
        paragraphs: [
          "Gemini 4 Live, already in this glossary, is Google's December 2, 2026 real-time audio model, with the API ID gemini-4-live. Google's announcement says Gemini Live Duplex 1 and Gemini Live 1 share an upgraded foundation from that earlier live audio model. Duplex 1 is a later full-duplex model with its own model code, gemini-live-duplex-1. It is not a new name for gemini-4-live.",
          "GPT Live, also in this glossary, is this site's shorthand for ChatGPT's live voice mode. The guide GPT Live vs Voice Mode explains that ChatGPT phrasing. Gemini Live Duplex 1 is Google's product name for a full-duplex audio-visual model. This page does not treat the two as the same feature.",
          "Gemini Transcribe 1, also in this glossary, is Google's December 10, 2026 speech-to-text model, with the API ID gemini-transcribe-1. Google says Gemini Live Duplex 1 adopts the naming system introduced with that release. Transcribe 1 returns text. Duplex 1 holds a spoken, overlapping audio-visual conversation. They are different model IDs."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Gemini Live Duplex 1?",
        answer: "Gemini Live Duplex 1 is Google's full-duplex audio-visual model, announced on 16 December 2026 together with Gemini Live 1. Google describes it as its first full-duplex model that can see, listen, and talk at the same time. The Gemini API model code is gemini-live-duplex-1, released on v1beta through the Live Interactions API."
      },
      {
        question: "When was Gemini Live Duplex 1 announced?",
        answer: "Google's blog post is dated 16 December 2026. The post, by Slav Petrov and Tara Sainath of Google DeepMind, announces Gemini Live Duplex 1 together with Gemini Live 1. This review did not sign in to Google AI Studio to see when a given account could select the model."
      },
      {
        question: "What is the API model ID for Gemini Live Duplex 1?",
        answer: "The Gemini API model code is gemini-live-duplex-1. Google's model page and models list say it is released on v1beta through the Live Interactions API, on both the Free and Paid tiers. That code is a model ID, not a consumer Gemini app setting."
      },
      {
        question: "How is Gemini Live Duplex 1 different from Gemini Live 1?",
        answer: "Google's docs describe Gemini Live 1 as a GA/Stable model for turn-based conversational agents, with coverage across 70+ languages. Gemini Live Duplex 1 is released on v1beta for full-duplex, overlapping audio-visual peers, and is primarily optimized for English, with preset voices. Google's blog notes 2000+ voices. The announcement lists Gemini Live 1, not Duplex 1, as available on mobile in the Gemini app. Google says you can try both in Google AI Studio and build with them via the Live Interactions API. This glossary does not give Gemini Live 1 a separate page."
      },
      {
        question: "How is it different from Gemini 4 Live?",
        answer: "Gemini 4 Live (gemini-4-live) is Google's December 2, 2026 real-time audio model, already in this glossary. Google says Gemini Live Duplex 1 shares an upgraded foundation from that model. Duplex 1 is the later full-duplex model that can see, listen, and talk at the same time, with the model code gemini-live-duplex-1. The two IDs are not interchangeable."
      },
      {
        question: "How much does Gemini Live Duplex 1 cost in the Gemini API?",
        answer: "On the official Gemini API pricing page as read on 16 December 2026 (Pacific Time), the free tier lists session audio and session audio plus video as free of charge. Paid-tier audio is $0.09 per minute, billed per second. Paid-tier audio plus 1 FPS video is $0.105 per minute, billed per second ($0.09 audio plus $0.015 video). Paid-tier thinking tokens are $1.50 per 1 million input tokens and $7.50 per 1 million output tokens. A standby rate of $0.02 per minute is listed as coming soon, not as a current charge. These are list prices and can change. This review did not call the API."
      }
    ],
    furtherReading: [
      { label: "Google: Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1 (16 December 2026)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/" },
      { label: "Gemini API docs: Gemini Live Duplex 1 (gemini-live-duplex-1)", url: "https://aistudio.google.com/docs/models/gemini-live-duplex-1" },
      { label: "Gemini API docs: Models", url: "https://ai.google.dev/gemini-api/docs/models" },
      { label: "Gemini API docs: Live API overview", url: "https://ai.google.dev/gemini-api/docs/live-api" },
      { label: "Gemini Developer API pricing", url: "https://ai.google.dev/gemini-api/docs/pricing" },
      { label: "AI Slang: GPT Live vs Voice Mode", url: "/articles/gpt-live-vs-voice-mode" }
    ]
  },
  {
    word: "Gemini Helium",
    definition: "Gemini Helium is a Google AI model introduced on 18 December 2026 for speed, efficiency, and high-volume tasks. Google describes it as bringing \"best-in-class intelligence with speed and efficiency for high-volume workloads, parallel subagents, and complex everyday tasks,\" and compares it with the earlier Gemini Hydrogen. Its API model code is gemini-helium.",
    origin: "Google announced Gemini Helium in the blog post \"Introducing Gemini Helium,\" dated 18 December 2026 and written by Koray Kavukcuoglu (SVP, Google DeepMind and Chief AI Architect, Google). Google says Helium succeeds Gemini Hydrogen (gemini-4-hydrogen, which remains available with no shutdown date announced), delivering stronger performance with lower latency and cost, and matching Hydrogen's top intelligence score at its default thinking setting while using over 40% fewer output tokens. This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "Illustrative usage example, not a quote: The agent workflow sent routine file lookups to gemini-helium and left planning to a larger model.",
      "Illustrative usage example, not a quote: We switched the high-volume summarization job to Gemini Helium to lower latency and cost."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Google's announcement on the Google blog dated 18 December 2026, the Gemini API model page for Gemini Helium, and the Gemini API models list, on 21 December 2026 (Beijing). Benchmark scores, speed, and cost comparisons are Google's own claims, not results from our own evaluation. We did not call the API.",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
    lastChecked: "2026-12-21",
    dateModified: "2026-12-21",
    plainEnglish: "Gemini Helium is Google's newer fast model for work that runs often or in parallel, such as coding edits, tool calls, and multi-step everyday tasks. Google says it is faster and cheaper per task than Gemini Hydrogen while keeping strong quality. Developers call it with the model code gemini-helium, and it is also rolling out in the Gemini app and other Google products.",
    relatedTerms: ["Gemini 4 Neon", "Gemini Live Duplex 1", "Gemini 4 Live", "Subagent"],
    seoTitle: "What Is Gemini Helium? Google's Fast Model for High-Volume Work",
    seoDescription: "Gemini Helium explained: Google's December 18, 2026 model for fast, low-cost, high-volume work, its gemini-helium API code, price, and comparison with Hydrogen.",
    pageHeading: "What Is Gemini Helium?",
    extraSections: [
      {
        heading: "What Google announced",
        paragraphs: [
          "Google released Gemini Helium on 18 December 2026. The announcement, \"Introducing Gemini Helium,\" is by Koray Kavukcuoglu, SVP of Google DeepMind and Chief AI Architect at Google. Google aims the model at high-volume workloads, parallel subagents, and complex everyday tasks.",
          "Google says Helium succeeds Gemini Hydrogen (gemini-4-hydrogen). Hydrogen remains available, and Google has announced no shutdown date. Google reports that Helium delivers stronger performance with lower latency and cost, and that at its default thinking setting it matches Hydrogen's top intelligence score while using over 40% fewer output tokens.",
          "Google also reports an AutomationBench v1.5 score of 52.0%, an Artificial Analysis Intelligence Index v5.1 score of 55, and 20%–30% lower coding costs. Those benchmark, speed, and cost figures are Google's own claims, not results from our own evaluation. We did not call the API."
        ]
      },
      {
        heading: "Model code, inputs, and limits",
        paragraphs: [
          "The stable Gemini API model code is gemini-helium. Documented inputs are text, image, video, audio, and documents. The documented output is text.",
          "The model page lists a unified context window of 1,048,576 tokens. Max output is 65,536 tokens by default, and up to 1,048,576 tokens. Developers can set five thinking levels: minimal, low, medium, high (the default), and xhigh.",
          "The same model page says Gemini Helium does not support audio generation, image generation, the Live API, or explicit caching. It does support implicit context caching, listed at $0.075 per 1 million tokens on the paid tier."
        ]
      },
      {
        heading: "Price and availability",
        paragraphs: [
          "Paid-tier list pricing on the Gemini Helium model page is $1.50 per 1 million input tokens and $7.50 per 1 million output tokens, including thinking tokens. A free tier is also listed. These are list prices and can change.",
          "Gemini Hydrogen shares the same list token rates, $1.50 input and $7.50 output per 1 million tokens. Google's lower-cost claim therefore comes from using fewer output tokens per task, not from lower per-token list prices. That cost comparison is Google's claim, not a measurement from this site.",
          "Google says Helium is rolling out in the Gemini API, Google AI Studio, Google Antigravity, Gemini for business, the Gemini app, and AI Mode in Google Search for Google AI Pro and Ultra subscribers. In the Gemini app, free-tier users get Helium via auto model selection when it is the appropriate model for the prompt. Google also says Helium is the default model for the new Gemini agent. This review did not sign in to those products or call the API."
        ]
      },
      {
        heading: "How it differs from related glossary entries",
        paragraphs: [
          "Gemini 4 Neon, already in this glossary at /terms/gemini-4-neon, is Google's higher-tier Gemini 4 model for complex coding and analytical reasoning, with the API ID gemini-4-neon. Gemini Helium is the later fast model for high-volume work, with the model code gemini-helium. The two IDs are not interchangeable.",
          "Gemini Live Duplex 1 (/terms/gemini-live-duplex-1) and Gemini 4 Live (/terms/gemini-4-live), also already in this glossary, are Google's real-time voice and video models. Gemini Helium's model page lists the Live API as not supported. Helium is a text-output model for high-volume tasks, not a live conversation model.",
          "Subagent (/terms/subagent), also in this glossary, is the concept of a specialized helper agent that a main agent delegates work to. Google describes Gemini Helium as suited to parallel subagents. The model name is not a synonym for the subagent concept."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Gemini Helium?",
        answer: "Gemini Helium is a Google AI model introduced on 18 December 2026 for speed, efficiency, and high-volume tasks. Google describes it as bringing best-in-class intelligence with speed and efficiency for high-volume workloads, parallel subagents, and complex everyday tasks. The API model code is gemini-helium."
      },
      {
        question: "When was Gemini Helium released?",
        answer: "Google announced Gemini Helium on 18 December 2026 in the blog post \"Introducing Gemini Helium,\" written by Koray Kavukcuoglu. This review did not sign in to Google products to see when a given account could select the model."
      },
      {
        question: "What is the Gemini Helium model code?",
        answer: "The stable Gemini API model code is gemini-helium. That code is a model ID, not a Gemini app plan name."
      },
      {
        question: "How is Gemini Helium different from Gemini Hydrogen?",
        answer: "Google says Helium succeeds Gemini Hydrogen (gemini-4-hydrogen), which remains available with no shutdown date announced. Google claims stronger performance with lower latency and cost, and says Helium matches Hydrogen's top intelligence score at its default thinking setting while using over 40% fewer output tokens. Those comparisons are Google's claims, not results from our own evaluation."
      },
      {
        question: "How much does Gemini Helium cost?",
        answer: "On the Gemini Helium model page, paid-tier list pricing is $1.50 per 1 million input tokens and $7.50 per 1 million output tokens, including thinking tokens, with a free tier also listed. Gemini Hydrogen shares those same list token rates, so Google's lower-cost claim comes from using fewer output tokens per task rather than lower per-token list prices. These are list prices and can change. We did not call the API."
      },
      {
        question: "Where can I use Gemini Helium?",
        answer: "Google says Helium is rolling out in the Gemini API, Google AI Studio, Google Antigravity, Gemini for business, the Gemini app, and AI Mode in Google Search for Google AI Pro and Ultra subscribers. In the Gemini app, free-tier users access it via auto model selection when it is the appropriate model. Google also says it is the default model for the new Gemini agent. This review did not sign in to those products."
      }
    ],
    furtherReading: [
      { label: "Google Blog — Introducing Gemini Helium", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/" },
      { label: "Google AI for Developers — Gemini Helium API docs", url: "https://ai.google.dev/gemini-api/docs/models/gemini-helium" },
      { label: "SiliconANGLE — Foundation Friday: Google, OpenAI and Meta release new AI models", url: "https://siliconangle.com/2026/12/18/foundation-friday-google-openai-and-meta-release-new-ai-models/" }
    ]
  },
  {
    word: "Claude Opus 5.6",
    definition: "Claude Opus 5.6 is an Anthropic Claude model released on 21 December 2026 for long-running agentic coding and knowledge work. Anthropic describes it as a substantial improvement on Claude Opus 5.5 at the same price. It launched together with Claude Sonnet 5.6, a faster model for everyday coding and professional work. Its Claude API model ID is claude-opus-5-6.",
    origin: "Anthropic announced Claude Opus 5.6 and Claude Sonnet 5.6 on 21 December 2026 in the announcement \"Claude Opus 5.6 and Claude Sonnet 5.6,\" and the Claude changelog lists both as generally available on that date. Anthropic says Opus 5.6 is more conscientious than Opus 5.5, reading sources deeply and doing more to check its work, and highlights improvements in vision and spatial awareness. This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "Illustrative usage example, not a quote: We moved the long refactoring agent from Opus 5.5 to claude-opus-5-6.",
      "Illustrative usage example, not a quote: For routine bug fixes, the team used Claude Sonnet 5.6 and kept Opus 5.6 for the hardest reviews."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Anthropic's announcement dated 21 December 2026, the Claude changelog entry for Claude Opus 5.6 and Claude Sonnet 5.6, and the Claude Platform model pages for both models, on 22 December 2026 (Beijing). Benchmark scores and capability comparisons are Anthropic's own claims, not results from our own evaluation. We did not call the API.",
    sourceUrl: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
    lastChecked: "2026-12-22",
    dateModified: "2026-12-22",
    plainEnglish: "Claude Opus 5.6 is Anthropic's newest Opus model, meant for hard jobs that can run for hours, such as auditing a large codebase or tracing an outage. Claude Sonnet 5.6, released the same day, is the cheaper, faster option for everyday tasks like bug fixes and reports, and it is the default model on Claude's Free plan. Developers call them with the model IDs claude-opus-5-6 and claude-sonnet-5-6.",
    relatedTerms: ["Claude Opus 5", "Claude Fable 5.2", "Claude Haiku 5.5"],
    seoTitle: "What Is Claude Opus 5.6? Anthropic's December 2026 Opus Model",
    seoDescription: "Claude Opus 5.6 explained: Anthropic's December 21, 2026 Opus model for long-running coding and knowledge work, its claude-opus-5-6 ID, price, and Sonnet 5.6.",
    pageHeading: "What Is Claude Opus 5.6?",
    extraSections: [
      {
        heading: "What Anthropic announced",
        paragraphs: [
          "Anthropic released Claude Opus 5.6 on 21 December 2026, together with Claude Sonnet 5.6. Anthropic describes Opus 5.6 as a substantial improvement on Claude Opus 5.5 at the same price. Anthropic says Opus 5.6 can work for hours with little steering on complex jobs, such as auditing a large codebase or tracing an outage to its root cause.",
          "Anthropic describes Claude Sonnet 5.6 as built for everyday coding and high-volume professional work, including bug fixes, drafting reports, and filling in forms. Anthropic made Sonnet 5.6 the new default model on claude.ai's Free plan. Both models are also rolling out in Claude Duet, Anthropic's proactive agent for everyday work.",
          "Anthropic published benchmark scores and capability comparisons in the announcement. Those figures are Anthropic's own claims, not results from our own evaluation. We did not call the API."
        ]
      },
      {
        heading: "Model IDs, context, and limits",
        paragraphs: [
          "The Claude Platform model IDs are claude-opus-5-6 and claude-sonnet-5-6. Amazon Bedrock lists the model IDs global.anthropic.claude-opus-5-6 and global.anthropic.claude-sonnet-5-6.",
          "Claude Platform model pages list both models with a 1M-token context window, 128K max output tokens, text and image input, text output, and an October 2026 knowledge cutoff. Adaptive thinking is always on for both models and is controlled with effort. The documented default effort is medium.",
          "Per the Claude changelog, on both models structured outputs no longer guarantee a schema match and thinking summaries no longer stream."
        ]
      },
      {
        heading: "Price and availability",
        paragraphs: [
          "List pricing matches the 5.5 generation. Opus 5.6 is $4 per million input tokens and $20 per million output tokens. Sonnet 5.6 is $2 per million input tokens and $10 per million output tokens. Prompt caching is listed at $5 / $8 / $0.20 per million tokens for Opus 5.6 (5-minute cache write, 1-hour cache write, and cache read) and $2.50 / $4 / $0.10 for Sonnet 5.6. The Batch API is listed at a 50% discount. Opus 5.6 fast mode is listed at $8 per million input tokens and $40 per million output tokens, available on Google Cloud and coming soon to the Claude Platform. These are list prices and can change.",
          "Anthropic says both models are available on the Claude Platform, AWS (Amazon Bedrock), Google Cloud, and Microsoft Foundry. On Microsoft Foundry, Claude Opus 5.6 requires selecting Hosted on Anthropic. In the Claude apps, both models are available on all paid plans, and the Free plan defaults to Sonnet 5.6.",
          "On Enterprise, both models are off by default. An owner can enable them in Organization settings > Models. Anthropic says that on January 5, Enterprise access and defaults update based on current settings unless an owner opts out first. This review did not sign in to those products or call the API."
        ]
      },
      {
        heading: "Safeguards and data retention",
        paragraphs: [
          "Anthropic highlights safeguards covering biology, cybersecurity, a narrow set of AI research (LLM pretraining), and cryptography. In most cases, Anthropic says related requests are routed to earlier models. Anthropic also noted that it held back Opus 5.6's general release to strengthen protections.",
          "Self-serve Claude Platform customers using Opus 5.6 require 30-day data retention unless their organization is eligible for zero data retention (ZDR). Anthropic's announcement also notes that Enterprise Frontier Safeguards (EFS) is not required for Opus 5.6. Sonnet 5.6 has no 30-day data retention requirement."
        ]
      },
      {
        heading: "How it differs from related glossary entries",
        paragraphs: [
          "Claude Opus 5, already in this glossary at /terms/claude-opus-5, is Anthropic's July 2026 Opus-class model, with the Claude API ID claude-opus-5. Claude Opus 5.6 is the December 2026 Opus model, with the API ID claude-opus-5-6. The two IDs are not interchangeable.",
          "Claude Fable 5.2 (/terms/claude-fable-5-2), also already in this glossary, is Anthropic's higher-priced generally available tier, listed at $8 per million input tokens and $40 per million output tokens in Anthropic's docs. Claude Opus 5.6 is listed at $4 / $20. Fable 5.2 is a different model name and ID, not a version of Opus 5.6.",
          "Claude Haiku 5.5 (/terms/claude-haiku-5-5), also in this glossary, is Anthropic's lower-priced tier, listed from $0.10 per million input tokens and $0.50 per million output tokens. Haiku 5.5 is aimed at fast, high-volume work. Claude Opus 5.6 is the higher-capability Opus model for long-running coding and knowledge work. For a task-by-task comparison of Anthropic models, see /articles/best-anthropic-model-by-task."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Claude Opus 5.6?",
        answer: "Claude Opus 5.6 is an Anthropic Claude model released on 21 December 2026 for long-running agentic coding and knowledge work. Anthropic describes it as a substantial improvement on Claude Opus 5.5 at the same price. The Claude API model ID is claude-opus-5-6."
      },
      {
        question: "When was Claude Opus 5.6 released?",
        answer: "Anthropic announced Claude Opus 5.6 and Claude Sonnet 5.6 on 21 December 2026. The Claude changelog lists both models as generally available on that date."
      },
      {
        question: "What is the Claude Opus 5.6 model ID?",
        answer: "The Claude Platform model ID is claude-opus-5-6. Amazon Bedrock lists global.anthropic.claude-opus-5-6. That ID is a model identifier, not a Claude subscription plan name."
      },
      {
        question: "What is Claude Sonnet 5.6?",
        answer: "Claude Sonnet 5.6 is the faster Claude model Anthropic released with Opus 5.6 on 21 December 2026 for everyday coding and professional work. Its Claude API model ID is claude-sonnet-5-6. Anthropic made it the default model on claude.ai's Free plan."
      },
      {
        question: "How much do Claude Opus 5.6 and Sonnet 5.6 cost?",
        answer: "Anthropic lists Opus 5.6 at $4 per million input tokens and $20 per million output tokens, and Sonnet 5.6 at $2 per million input tokens and $10 per million output tokens, matching the 5.5 generation. Prompt caching, Batch API, and Opus 5.6 fast-mode rates are listed separately. These are list prices and can change. We did not call the API."
      },
      {
        question: "Where can I use Claude Opus 5.6?",
        answer: "Anthropic says Claude Opus 5.6 is available on the Claude Platform, AWS (Amazon Bedrock), Google Cloud, and Microsoft Foundry, where it requires selecting Hosted on Anthropic. In the Claude apps, it is available on all paid plans. On Enterprise, it is off by default until an owner enables it. This review did not sign in to those products."
      }
    ],
    furtherReading: [
      { label: "AI Slang: Claude Opus 5", url: "/terms/claude-opus-5" },
      { label: "AI Slang: Claude Fable 5.2", url: "/terms/claude-fable-5-2" },
      { label: "AI Slang: Claude Haiku 5.5", url: "/terms/claude-haiku-5-5" },
      { label: "AI Slang: Best Anthropic Model by Task", url: "/articles/best-anthropic-model-by-task" },
      { label: "Anthropic: Claude Opus 5.6 and Claude Sonnet 5.6", url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" },
      { label: "Claude changelog: Claude Opus 5.6 and Claude Sonnet 5.6", url: "https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6" },
      { label: "Claude Platform: Claude Opus 5.6", url: "https://platform.claude.com/docs/en/models/opus-5-6/overview.md" },
      { label: "Claude Platform: Claude Sonnet 5.6", url: "https://platform.claude.com/docs/en/models/sonnet-5-6/overview.md" }
    ]
  },
  {
    word: "Kimi K3.2 Flash",
    definition: "Kimi K3.2 Flash is a Moonshot AI model announced on 22 December 2026. Moonshot calls it its first Flash model, built as a smaller model focused on speed and cost for everyday work. It has a 1 million token context window and native support for image and video inputs. Moonshot says K3.1 Pro is still stronger on more demanding tasks.",
    origin: "Moonshot AI announced Kimi K3.2 Flash in the technical blog post \"Meet Kimi K3.2 Flash, Our First Flash Model for Everyday Work.\" The company said many users had asked, after Kimi K3, for a faster and more affordable model for everyday use. Both Moonshot's blog metadata and SiliconANGLE dated the announcement 22 December 2026. This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "Illustrative usage example, not a quote: We used Kimi K3.2 Flash for the document extraction pass and kept K3.1 Pro for the final review.",
      "Illustrative usage example, not a quote: The coding agent sent codebase exploration to Kimi K3.2 Flash subagents."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Moonshot's Kimi K3.2 Flash technical blog (dated 22 December 2026 in its JSON-LD and blog index), the Kimi API platform guide for Kimi K3.2 Flash, and SiliconANGLE's 22 December 2026 report, on 24 December 2026 (Beijing). Capability and benchmark statements are Moonshot's own claims, not results from our own evaluation. We did not call the API.",
    sourceUrl: "https://www.kimi.ai/blog/kimi-k3-2-flash",
    lastChecked: "2026-12-24",
    dateModified: "2026-12-24",
    plainEnglish: "Kimi K3.2 Flash is Moonshot's smaller, faster Kimi model for frequent everyday tasks such as document processing, extraction, and classification, and for work where low delay matters. Moonshot positions K3.1 Pro as the model for harder planning and review, and describes K3.2 Flash as a parallel helper, or subagent, beside it. At announcement, the model rolled out in Kimi Work, Kimi Code, Kimi.ai, and the Kimi app. Moonshot said API access and open weights would come in the following weeks, and the Kimi API platform page stated kimi-k3.2-flash was not yet available there.",
    relatedTerms: ["MiniMax M4", "Subagent", "Open-Weight AI"],
    seoTitle: "What Is Kimi K3.2 Flash? Moonshot's First Flash Model",
    seoDescription: "Kimi K3.2 Flash is Moonshot AI's first Flash model, announced 22 December 2026, with a 1M context window, image/video input, and API access still coming.",
    pageHeading: "What Is Kimi K3.2 Flash?",
    extraSections: [
      {
        heading: "What Moonshot announced",
        paragraphs: [
          "Moonshot AI announced Kimi K3.2 Flash on 22 December 2026 as its first Flash model. Moonshot describes it as a smaller model focused on speed and cost for everyday work, with a 1 million token context window and native support for image and video inputs.",
          "Moonshot says that, within the Kimi model family, K3.1 Pro is still stronger on more demanding tasks, and that a performance gap remains between K3.2 Flash and other frontier models. Those capability comparisons are Moonshot's own claims, not results from our own evaluation."
        ]
      },
      {
        heading: "Where it was available",
        paragraphs: [
          "At announcement, Moonshot said Kimi K3.2 Flash was rolling out in Kimi Work, Kimi Code, Kimi.ai, and the Kimi app, and that the rollout could take up to 12 hours to reach all users.",
          "Moonshot said API access and open weights would come in the coming weeks. The Kimi API platform guide for Kimi K3.2 Flash states that kimi-k3.2-flash is not yet live on the API platform. This entry does not treat the API or the weights as already available. This review did not sign in to those products or call the API."
        ]
      },
      {
        heading: "Announced API price",
        paragraphs: [
          "Moonshot's English technical blog lists announced API pricing of $0.30 per million input tokens, $1.20 per million output tokens, and $0.006 per million cached input tokens, which Moonshot describes as 98% less than uncached input. These are announced prices. The Kimi API is not yet live for kimi-k3.2-flash.",
          "The Chinese Kimi API platform docs list ¥2.00 per million tokens for input, ¥8.00 per million tokens for output, and ¥0.04 per million tokens for cached input. This entry records those announced figures as published and does not convert currencies. Announced prices can change before the API goes live."
        ]
      },
      {
        heading: "Known limitations Moonshot listed",
        paragraphs: [
          "Moonshot listed three known limitations from day-to-day use of K3.2 Flash. First, over-explaining: Moonshot says the model tends to over-explain, sometimes returning an essay when asked for a sentence.",
          "Second, overthinking at Max reasoning effort: Moonshot says K3.2 Flash tends to overthink at Max reasoning effort. Third, scope overreach: Moonshot says the model may occasionally explore files or directories outside the scope of a task. These limitations are Moonshot's own statements, not findings from our own evaluation."
        ]
      },
      {
        heading: "How it differs from related glossary entries",
        paragraphs: [
          "MiniMax M4, already in this glossary at /terms/minimax-m4, is MiniMax's flagship model entry. That page mentions Kimi K3.1 only in passing, in a vendor throughput comparison. Kimi K3.2 Flash is Moonshot AI's first Flash model, not a MiniMax product and not a synonym for MiniMax M4.",
          "Subagent, already in this glossary at /terms/subagent, is the parallel-helper pattern in which a main agent delegates bounded work. Moonshot highlights that pattern for K3.2 Flash, describing it as a subagent beside K3.1 Pro for parallel tasks such as codebase exploration. The glossary term Subagent is the general pattern, not this model name.",
          "Open-Weight AI, already in this glossary at /terms/open-weight-ai, usually means trained weights are publicly released for download. Moonshot announced that K3.2 Flash weights would be opened in the coming weeks. As of this review, those weights are announced for later and are not yet open."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Kimi K3.2 Flash?",
        answer: "Kimi K3.2 Flash is a Moonshot AI model announced on 22 December 2026. Moonshot calls it its first Flash model, built as a smaller model focused on speed and cost for everyday work. It has a 1 million token context window and native support for image and video inputs."
      },
      {
        question: "When was Kimi K3.2 Flash announced?",
        answer: "Moonshot AI announced Kimi K3.2 Flash on 22 December 2026. Both Moonshot's blog metadata and SiliconANGLE dated the announcement that day."
      },
      {
        question: "How is Kimi K3.2 Flash different from Kimi K3.1 Pro?",
        answer: "Moonshot positions K3.1 Pro as still stronger on more demanding tasks, including harder planning and review. Moonshot describes K3.2 Flash as the smaller, faster model for everyday work and as a parallel helper, or subagent, beside K3.1 Pro."
      },
      {
        question: "Is the Kimi K3.2 Flash API available?",
        answer: "Not yet, as of this review on 24 December 2026. Moonshot said API access would come in the coming weeks, and the Kimi API platform page stated that kimi-k3.2-flash was not yet available there. We did not call the API."
      },
      {
        question: "Are Kimi K3.2 Flash weights open?",
        answer: "Not yet, as of this review. Moonshot said it would open the model weights in the coming weeks. This entry does not treat the weights as already published."
      },
      {
        question: "What is the context window of Kimi K3.2 Flash?",
        answer: "Moonshot says Kimi K3.2 Flash has a 1 million token context window, with native support for image and video inputs. That figure is Moonshot's published claim."
      }
    ],
    furtherReading: [
      { label: "AI Slang: MiniMax M4", url: "/terms/minimax-m4" },
      { label: "AI Slang: Subagent", url: "/terms/subagent" },
      { label: "AI Slang: Open-Weight AI", url: "/terms/open-weight-ai" },
      { label: "Moonshot AI: Meet Kimi K3.2 Flash, Our First Flash Model for Everyday Work", url: "https://www.kimi.ai/blog/kimi-k3-2-flash" },
      { label: "Kimi API: Kimi K3.2 Flash quickstart", url: "https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart" },
      { label: "SiliconANGLE: Moonshot launches Kimi K3.2 Flash, the company's first small model for everyday work", url: "https://siliconangle.com/2026/12/22/moonshot-launches-kimi-k3-2-flash-the-companys-first-small-model-for-everyday-work/" }
    ]
  },
  {
    word: "Muse Network",
    definition: "Muse Network is a Meta feature announced on 21 December 2026. It lets a person connect their Muse, Meta's personal AI agent, with the Muses of people they trust, such as a partner, family, friends, or colleagues. The connected Muses can coordinate plans, relay information, and handle follow-ups in the background. Each person keeps their own Muse, preferences, and context.",
    origin: "Meta introduced Muse Network in the newsroom post \"Muse Network: Connect Your Muses and Get More Done Together,\" dated 21 December 2026. SiliconANGLE reported the announcement the same day, and The Verge covered it on 22 December 2026. This is a Meta product feature name, not a term coined by the AI slang community.",
    examples: [
      "Illustrative usage example, not a quote: We connected our Muses on Muse Network so they could compare calendars before we booked the trip.",
      "Illustrative usage example, not a quote: Her Muse asked my Muse which evenings were free, and I reviewed the conversation on the connection page."
    ],
    aiGrade: 3,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Meta's Muse Network newsroom post dated 21 December 2026, SiliconANGLE's 21 December 2026 report, and The Verge's 22 December 2026 report, on 25 December 2026 (Beijing). Privacy, encryption, and availability statements are Meta's own descriptions, not results from our own testing. We did not use the Muse app. WhatsApp availability is described by Meta as forthcoming.",
    sourceUrl: "https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/",
    lastChecked: "2026-12-25",
    dateModified: "2026-12-25",
    plainEnglish: "Muse Network is Meta's way for two people's Muse agents to work together on shared logistics, such as comparing calendars, planning a trip, or coordinating a pickup. You start from the Network tab in the Muse app, or by asking your Muse to send an invite, and the other person has to accept. Meta says the agents communicate over an encrypted channel, that you can follow the conversation on the connection page, and that you choose who to connect with and what your Muse can share. Meta said Muse Network and shared spaces would be available everywhere Muse is, and that Muse Network would also be available directly in WhatsApp. Those availability statements are Meta's announcement wording, not a check that every country or WhatsApp already has the feature.",
    relatedTerms: ["Muse", "A2A", "Workspace Agent"],
    seoTitle: "What Is Muse Network? Meta's Agent-to-Agent Feature",
    seoDescription: "Muse Network meaning: Meta feature from 21 December 2026 that lets your Muse coordinate with Muses of people you trust, with controls over sharing.",
    pageHeading: "What Is Muse Network?",
    extraSections: [
      {
        heading: "What Meta announced",
        paragraphs: [
          "Meta announced Muse Network on 21 December 2026. SiliconANGLE reported the announcement the same day as announced by Meta Chief AI Officer Alexandr Wang. The Verge covered it on 22 December 2026.",
          "Muse Network lets a person connect their Muse, Meta's personal AI agent, with the Muses of people they trust, such as a partner, family, friends, or colleagues. Meta says the connected Muses can coordinate plans, relay information, and handle follow-ups in the background. Each person keeps their own Muse, preferences, and context."
        ]
      },
      {
        heading: "How a connection starts",
        paragraphs: [
          "To start a connection, a person opens the Network tab in the Muse app's side menu, or asks their Muse to send an invite. The other person has to accept.",
          "Meta says users can follow the agents' full conversation in real time on the connection page, guiding and reviewing interactions along the way. Those product-flow details are Meta's announcement description. We did not use the Muse app."
        ]
      },
      {
        heading: "Controls and privacy, as described by Meta",
        paragraphs: [
          "Meta says users choose who to connect with and what their Muse can share. By default, Meta says Muse coordinates shared plans and checks with the user before sharing details beyond what has been allowed for that connection.",
          "Meta states that connected Muses communicate directly over an encrypted channel. These privacy, control, and encryption statements are Meta's announcement claims, not independently tested by us."
        ]
      },
      {
        heading: "Availability",
        paragraphs: [
          "Meta stated that Muse Network and shared spaces \"will be available everywhere Muse is,\" and that Muse Network \"will also be available directly in WhatsApp.\"",
          "Those statements are Meta's announcement wording, kept here in future tense. This entry does not claim that every region or WhatsApp already has Muse Network live. We did not use the Muse app to check availability."
        ]
      },
      {
        heading: "How it differs from related terms",
        paragraphs: [
          "Muse, already in this glossary at /terms/muse, is Meta's personal AI agent itself. Muse Network is the feature that lets one person's Muse connect with the Muses of people they trust. It is not another name for Muse.",
          "A2A, already in this glossary at /terms/a2a, is the general Agent2Agent protocol for agent interoperability. Muse Network is Meta's product feature for connecting Muses, not the A2A protocol.",
          "Workspace Agent, already in this glossary at /terms/workspace-agent, is a shared agent for recurring team workflows. Muse Network connects a person's own Muse with trusted people's Muses; each person keeps their own Muse, preferences, and context.",
          "Shared Spaces is a companion sharing feature introduced alongside Muse Network, not an alias for Muse Network. Meta described shared spaces as a separate way to share and collaborate on spaces, and said Muse Network and shared spaces would be available everywhere Muse is."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Muse Network?",
        answer: "Muse Network is a Meta feature announced on 21 December 2026. It lets a person connect their Muse, Meta's personal AI agent, with the Muses of people they trust, such as a partner, family, friends, or colleagues. The connected Muses can coordinate plans, relay information, and handle follow-ups in the background. Each person keeps their own Muse, preferences, and context."
      },
      {
        question: "When was Muse Network announced?",
        answer: "Meta announced Muse Network on 21 December 2026 in the newsroom post \"Muse Network: Connect Your Muses and Get More Done Together.\" SiliconANGLE reported the announcement the same day, and The Verge covered it on 22 December 2026."
      },
      {
        question: "How is Muse Network different from Muse?",
        answer: "Muse is Meta's personal AI agent. Muse Network is the Meta feature that lets that Muse connect with the Muses of people the user trusts. Each person keeps their own Muse, preferences, and context."
      },
      {
        question: "How do you connect two Muses?",
        answer: "Meta says a person opens the Network tab in the Muse app's side menu, or asks their Muse to send an invite. The other person has to accept. Meta says users can then follow the agents' full conversation in real time on the connection page. We did not use the Muse app."
      },
      {
        question: "What can a Muse share on Muse Network?",
        answer: "Meta says users choose who to connect with and what their Muse can share. By default, Meta says Muse coordinates shared plans and checks with the user before sharing details beyond what has been allowed for that connection. These are Meta's announcement claims, not independently tested by us."
      },
      {
        question: "Is Muse Network available on WhatsApp?",
        answer: "Meta said Muse Network would also be available directly in WhatsApp. That is Meta's announcement wording, kept here in future tense. This entry does not claim that WhatsApp already has the feature, and we did not use the Muse app."
      }
    ],
    furtherReading: [
      { label: "Meta Newsroom (Dec 21, 2026): Muse Network: Connect Your Muses and Get More Done Together", url: "https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/" },
      { label: "The Verge (Dec 22, 2026): Meta Muses can now talk to each other", url: "https://www.theverge.com/tech/1060822/meta-muse-agent-network-shared-spaces" },
      { label: "SiliconANGLE (Dec 21, 2026): Meta's Muse agents can now talk to other Muse Agents and collaborate on shared goals", url: "https://siliconangle.com/2026/12/21/metas-muse-agents-can-now-talk-to-other-muse-agents-and-collaborate-on-shared-goals/" }
    ]
  },
  {
    word: "Ling-3.3-flash",
    definition: "Ling-3.3-flash is an open-weight native multimodal mixture-of-experts model from Ant Group, published by inclusionAI. The model card describes 560 billion total parameters and 25 billion active parameters per token, with text, image, and video inputs and a 1 million token context window. The Hugging Face repository is licensed under MIT.",
    origin: "The Hugging Face repository inclusionAI/Ling-3.3-flash was created on 24 December 2026 (UTC). Ant Group's Business Wire announcement, as republished by Korea Newswire and dated there 27 December 2026, says Ant Group announced the open-source release of Ling-3.3-flash under the MIT license. Sulat covered the release on 26 December 2026. This is a product model name, not a term coined by the AI slang community.",
    examples: [
      "Illustrative usage example, not a quote: We downloaded Ling-3.3-flash from Hugging Face because the weights are under the MIT license.",
      "Illustrative usage example, not a quote: The model card says Ling-3.3-flash accepts text, image, and video inputs."
    ],
    aiGrade: 3,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against the inclusionAI Hugging Face model card for Ling-3.3-flash, the Korea Newswire republication of Ant Group's Business Wire release, and Sulat's 26 December 2026 report, on 28 December 2026 (Beijing). Benchmark scores, throughput claims, and API prices are publisher or reporter statements, not results from our own testing. We did not run the model. The official Ant Ling blog and the Business Wire original could not be opened in this pass.",
    sourceUrl: "https://huggingface.co/inclusionAI/Ling-3.3-flash",
    lastChecked: "2026-12-28",
    dateModified: "2026-12-28",
    plainEnglish: "Ling-3.3-flash is a large open-weight model meant to be downloaded and run, including for agent and multimodal tasks. It keeps the same 560B total / 25B active scale as Ling-3.2-flash, and the model card says it scores 41 on the Artificial Analysis Intelligence Index v5.1.1, up 11 points from 30. Those scores are the publisher's reported results, not tests run by this site. The republished Ant Group release lists API pricing of RMB 2.2 per million input tokens and RMB 8.8 per million output tokens, with cached input at RMB 0.22 per million tokens. The weights are listed on Hugging Face and ModelScope, and the model card includes SGLang and vLLM quickstarts.",
    relatedTerms: ["Kimi K3.2 Flash", "GLM-5.4", "Mixture of Experts (MoE)", "Open-Weight AI"],
    seoTitle: "What Is Ling-3.3-flash? Ant Group's Open MoE Model",
    seoDescription: "Ling-3.3-flash meaning: Ant Group open-weight multimodal MoE model, 560B total and 25B active parameters, MIT license, text, image, and video input.",
    pageHeading: "What Is Ling-3.3-flash?",
    extraSections: [
      {
        heading: "What was released",
        paragraphs: [
          "The inclusionAI Hugging Face model card introduces Ling-3.3-flash as a native multimodal mixture-of-experts model with 560 billion total parameters and 25 billion active parameters per token. It supports text, image, and video inputs in a 1 million token context window. The model overview table lists the architecture as Hybrid-linear MoE.",
          "The Hugging Face repository inclusionAI/Ling-3.3-flash is licensed under MIT. In this glossary, that is described as an open-weight release under the MIT license. The Korea Newswire republication of Ant Group's announcement uses the publisher's wording of an \"open-source release\" under the MIT license."
        ]
      },
      {
        heading: "Dates",
        paragraphs: [
          "The Hugging Face repository was created on 24 December 2026 at 06:30:25 UTC. Sulat published its report on 26 December 2026. Korea Newswire's republication of Ant Group's Business Wire announcement is dated 27 December 2026 at 14:49.",
          "Those three dates are kept separate. This entry does not treat 27 December 2026 as the sole release date, and the republication's \"today announced\" wording is not used here as proof that the model first appeared on that day."
        ]
      },
      {
        heading: "What the publisher reported",
        paragraphs: [
          "The model card says that, at the same parameter scale as Ling-3.2-flash, Ling-3.3-flash scores 41 on the Artificial Analysis Intelligence Index v5.1.1, up 11 points from 30. The Korea Newswire republication repeats that 41 score and 11-point gain, and says the model ranked first among open-weight Flash models and second among all open-weight models on that index.",
          "The same republication claims up to 2.75 times the long-context throughput of Ling-3.2-flash at the same model scale. Those benchmark scores and throughput claims are publisher-reported results, not tests run by this site. We did not run the model."
        ]
      },
      {
        heading: "Availability and price",
        paragraphs: [
          "The republished Ant Group announcement says Ling-3.3-flash is available under the MIT license on Hugging Face and ModelScope, with SGLang and vLLM quickstarts in the model card. Sulat reported that the weights were on Hugging Face and that anyone can download them.",
          "The same announcement lists API pricing of RMB 2.2 per million input tokens, RMB 8.8 per million output tokens, and RMB 0.22 per million cached input tokens. Those prices are the announcement's figures. This review did not open a separate billing page, and the prices are not converted to U.S. dollars here."
        ]
      },
      {
        heading: "How it differs from related glossary entries",
        paragraphs: [
          "Kimi K3.2 Flash, already in this glossary at /terms/kimi-k3-2-flash, is Moonshot AI's Flash model. Ling-3.3-flash is Ant Group's model, not another name for Kimi K3.2 Flash.",
          "GLM-5.4, already in this glossary at /terms/glm-5-4, is Z.ai's flagship model. Ling-3.3-flash is a separate Ant Group model, not a GLM release.",
          "Mixture of Experts (MoE), already in this glossary at /terms/mixture-of-experts-moe, is the general architecture name. Ling-3.3-flash is one specific multimodal MoE model that uses that pattern.",
          "Open-Weight AI, already in this glossary at /terms/open-weight-ai, is the general term for models whose trained weights are publicly released. Ling-3.3-flash is this specific Ant Group open-weight model under the MIT license, not the general category."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Ling-3.3-flash?",
        answer: "Ling-3.3-flash is an open-weight native multimodal mixture-of-experts model from Ant Group, published by inclusionAI. The model card describes 560 billion total parameters and 25 billion active parameters per token, with text, image, and video inputs and a 1 million token context window. The Hugging Face repository is licensed under MIT."
      },
      {
        question: "Who released Ling-3.3-flash?",
        answer: "Ant Group released Ling-3.3-flash, and inclusionAI published the Hugging Face repository inclusionAI/Ling-3.3-flash. The Korea Newswire republication of Ant Group's announcement is labeled as news provided by Ant Group."
      },
      {
        question: "Is Ling-3.3-flash open source?",
        answer: "The Hugging Face repository is licensed under MIT, so this glossary describes Ling-3.3-flash as an open-weight model under the MIT license. Ant Group's announcement, as republished by Korea Newswire, calls it an open-source release under the MIT license. That is the publisher's wording."
      },
      {
        question: "What inputs does Ling-3.3-flash support?",
        answer: "The model card says Ling-3.3-flash supports text, image, and video inputs in a 1 million token context window."
      },
      {
        question: "How is Ling-3.3-flash different from Ling-3.2-flash?",
        answer: "The model card says Ling-3.3-flash keeps the same 560B total and 25B active parameter scale as Ling-3.2-flash. It reports a score of 41 on the Artificial Analysis Intelligence Index v5.1.1, up 11 points from Ling-3.2-flash's 30. Those scores are the publisher's reported results, not tests run by this site."
      },
      {
        question: "Where can you download Ling-3.3-flash?",
        answer: "The republished Ant Group announcement says the weights are available under the MIT license on Hugging Face and ModelScope. The Hugging Face repository is inclusionAI/Ling-3.3-flash, and the model card includes SGLang and vLLM quickstarts."
      }
    ],
    furtherReading: [
      { label: "Hugging Face: inclusionAI/Ling-3.3-flash model card", url: "https://huggingface.co/inclusionAI/Ling-3.3-flash" },
      { label: "Korea Newswire (Dec 27, 2026): Ant Group Open-Sources Ling-3.3-flash with Major Agentic Gains and Up to 2.75x Throughput at the Same Model Scale", url: "https://www.newswire.co.kr/newsRead.php?no=1050344" },
      { label: "Sulat (Dec 26, 2026): Ant Group releases Ling-3.3-flash as an open model", url: "https://news.sulat.com/2026/12/26/ling-3-3-flash/" }
    ]
  },
  {
    word: "Hy4.1 flash",
    definition: "Hy4.1 flash is an open-weight mixture-of-experts model from Tencent Hunyuan. The model card describes 220 billion total parameters, including about 64 billion Engram parameters, and 12 billion active parameters per token. It natively accepts text and image inputs, generates text, and supports a context window of up to 1 million tokens. The Hugging Face repository is released under the Tencent Hy License.",
    origin: "The Hugging Face repository tencent/Hy4.1-flash was created on 22 December 2026 (UTC). A Tencent official-account article on Tencent News, dated 24 December 2026, says Tencent Hunyuan officially released and open-sourced Hy4.1 flash that day. This is a product model name, not a term coined by the AI slang community.",
    examples: [
      "Illustrative usage example, not a quote: We downloaded Hy4.1 flash from Hugging Face and checked that the repository uses the Tencent Hy License.",
      "Illustrative usage example, not a quote: The model card says Hy4.1 flash accepts text and image inputs."
    ],
    aiGrade: 3,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against the Tencent Hugging Face model card for Hy4.1 flash, the Tencent Hy License text, and the Tencent official-account article on Tencent News dated 24 December 2026, on 29 December 2026 (Beijing). Benchmark scores, speed claims, and API prices are publisher statements, not results from our own testing. We did not run the model. The official research page linked from the model card could not be read in this pass.",
    sourceUrl: "https://huggingface.co/tencent/Hy4.1-flash",
    lastChecked: "2026-12-29",
    dateModified: "2026-12-29",
    plainEnglish: "Hy4.1 flash is a Tencent Hunyuan model whose weights are published for download, aimed at frequent productivity work such as slides, documents, spreadsheets, frontend generation, and computer use. The model card says it is priced the same as Hy4 flash. The Tencent official-account article lists that price as 0.5 yuan per million input tokens, 2 yuan per million output tokens, and 0.02 yuan per million cached input tokens. Those prices are the publisher's figures, not a bill checked by this site. The model card says the weights are on Hugging Face, ModelScope, and AtomGit, and it also lists an INT4 version.",
    relatedTerms: ["Ling-3.3-flash", "Kimi K3.2 Flash", "Mixture of Experts (MoE)", "Open-Weight AI"],
    seoTitle: "What Is Hy4.1 flash? Tencent's Open-Weight MoE Model",
    seoDescription: "Hy4.1 flash meaning: Tencent Hunyuan open-weight MoE model, 220B total and 12B active parameters, text and image input, Tencent Hy License.",
    pageHeading: "What Is Hy4.1 flash?",
    extraSections: [
      {
        heading: "What was released",
        paragraphs: [
          "The Tencent Hugging Face model card introduces Hy4.1 flash as a mixture-of-experts model with 220 billion total parameters, including about 64 billion Engram parameters, and 12 billion active parameters per token. It natively accepts text and image inputs, generates text, and supports a context window of up to 1 million tokens.",
          "The same model card lists an INT4 version named Hy4.1 flash-INT4. The Hugging Face repository is released under the Tencent Hy License. In this glossary, that is described as an open-weight release under the Tencent Hy License. The model card uses the publisher's wording of open-weight models on Hugging Face, ModelScope, and AtomGit."
        ]
      },
      {
        heading: "Dates",
        paragraphs: [
          "The Hugging Face repository tencent/Hy4.1-flash was created on 22 December 2026 at 12:27:47 UTC and last modified on 24 December 2026 at 08:06:30 UTC. A Tencent official-account article on Tencent News, titled 腾讯 Hy4.1 flash 发布：更快，更强，价格不变, is dated 24 December 2026 at 12:31 and says Tencent Hunyuan officially released and open-sourced Hy4.1 flash that day.",
          "Those dates are kept separate. This entry does not combine the Hugging Face repository creation time and the Tencent News article time into one first-release date."
        ]
      },
      {
        heading: "What the publisher reported",
        paragraphs: [
          "The model card says Hy4.1 flash achieves a 74.9% task success rate on OSWorld 2.1, up 6.8 points from Hy4 flash. That score is a publisher-reported result, not a test run by this site.",
          "The model card also says Hy4.1 flash is priced the same as Hy4 flash. We did not run the model, and this entry does not treat beta speed or token-reduction anecdotes as universal benchmarks."
        ]
      },
      {
        heading: "Availability, license, and price",
        paragraphs: [
          "The model card says Hy4.1 flash and Hy4.1 flash-INT4 are released as open-weight models on Hugging Face, ModelScope, and AtomGit.",
          "The repository LICENSE file is titled Tencent Hy License, Version 1.0. The license text says it is derived from the Apache License, Version 2.0, with modifications, mainly additional commercial terms for large Model-as-a-Service businesses in Section 10. It also states that it is not the Apache License, Version 2.0. This glossary describes the release as open-weight under the Tencent Hy License, Version 1.0, and not as MIT or Apache 2.0.",
          "The Tencent official-account article lists API pricing of 0.5 yuan per million input tokens, 2 yuan per million output tokens, and 0.02 yuan per million cached input tokens. Those prices are the publisher's figures. They are not converted to U.S. dollars here."
        ]
      },
      {
        heading: "How it differs from related glossary entries",
        paragraphs: [
          "Ling-3.3-flash, already in this glossary at /terms/ling-3-3-flash, is Ant Group's model. Hy4.1 flash is Tencent Hunyuan's model, not another name for Ling-3.3-flash.",
          "Kimi K3.2 Flash, already in this glossary at /terms/kimi-k3-2-flash, is Moonshot AI's Flash model. Hy4.1 flash is Tencent Hunyuan's model, not a Kimi release.",
          "Mixture of Experts (MoE), already in this glossary at /terms/mixture-of-experts-moe, is the general architecture name. Hy4.1 flash is one specific MoE model that uses that pattern.",
          "Open-Weight AI, already in this glossary at /terms/open-weight-ai, is the general term for models whose trained weights are publicly released. Hy4.1 flash is this specific Tencent Hunyuan open-weight model under the Tencent Hy License, not the general category."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Hy4.1 flash?",
        answer: "Hy4.1 flash is an open-weight mixture-of-experts model from Tencent Hunyuan. The model card describes 220 billion total parameters, including about 64 billion Engram parameters, and 12 billion active parameters per token. It natively accepts text and image inputs, generates text, and supports a context window of up to 1 million tokens. The Hugging Face repository is released under the Tencent Hy License."
      },
      {
        question: "Who released Hy4.1 flash?",
        answer: "Tencent Hunyuan released Hy4.1 flash. A Tencent official-account article on Tencent News, dated 24 December 2026, says Tencent Hunyuan officially released and open-sourced Hy4.1 flash that day. The Hugging Face repository is tencent/Hy4.1-flash."
      },
      {
        question: "Is Hy4.1 flash open source?",
        answer: "The model card says Hy4.1 flash is released as an open-weight model, and the Hugging Face repository uses the Tencent Hy License. The Tencent official-account article uses the publisher's wording that Tencent Hunyuan open-sourced the model. This glossary describes it as an open-weight release under the Tencent Hy License."
      },
      {
        question: "What inputs does Hy4.1 flash support?",
        answer: "The model card says Hy4.1 flash natively accepts text and image inputs and generates text, with a context window of up to 1 million tokens."
      },
      {
        question: "What license does Hy4.1 flash use?",
        answer: "The Hugging Face repository is released under the Tencent Hy License, Version 1.0. The license text says it is derived from the Apache License, Version 2.0, and that it is not the Apache License, Version 2.0. Section 10 adds commercial terms for large Model-as-a-Service businesses."
      },
      {
        question: "Where can you download Hy4.1 flash?",
        answer: "The model card says the weights are on Hugging Face, ModelScope, and AtomGit. The Hugging Face repository is tencent/Hy4.1-flash, and the model card also lists an INT4 version named Hy4.1 flash-INT4."
      }
    ],
    furtherReading: [
      { label: "Hugging Face: tencent/Hy4.1-flash model card", url: "https://huggingface.co/tencent/Hy4.1-flash" },
      { label: "Tencent Hy License (Version 1.0)", url: "https://huggingface.co/tencent/Hy4.1-flash/raw/main/LICENSE" },
      { label: "Tencent News (Dec 24, 2026): 腾讯 Hy4.1 flash 发布：更快，更强，价格不变", url: "https://news.qq.com/rain/a/20261224A09H9500" }
    ]
  },
  {
    word: "SeedWorld",
    definition: "SeedWorld is a world model from ByteDance Seed. The official launch post says a world model must simulate not only how a world looks but also the underlying rules that govern it. ByteDance Seed says SeedWorld explores a Programmable World Model paradigm, in which people can precisely control a digital world's spatial layout, object motion, camera viewpoints, and event logic.",
    origin: "ByteDance Seed published “World Model SeedWorld Launch” on its Seed News blog, dated 29 December 2026. The post says, “Today, we are officially launching SeedWorld.” The Chinese version of the same post is dated 29 December 2026 and says the team officially launched the SeedWorld world model that day. This is a product model name, not a term coined by the AI slang community.",
    examples: [
      "Illustrative usage example, not a quote: The SeedWorld launch post describes a programmable world model, not a chat model.",
      "Illustrative usage example, not a quote: SeedWorld 1.0 Preview is currently available only to invited enterprise partners."
    ],
    aiGrade: 3,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against the ByteDance Seed English launch post dated 29 December 2026 and the Chinese version of the same post, on 30 December 2026 (Beijing). Benchmark and robot-success statements are publisher statements, not results from our own testing. We did not run the model.",
    sourceUrl: "https://seed.bytedance.com/en/blog/world-model-seedworld-launch",
    lastChecked: "2026-12-30",
    dateModified: "2026-12-30",
    plainEnglish: "According to ByteDance Seed, SeedWorld is its model for generating and interacting with simulated worlds. The launch post says it can start from a prompt or an image, and that viewpoint, motion, and events in a scene can be controlled independently. It also says SeedWorld can generate ambient sound, dialogue, and music along with the scene. SeedWorld 1.0 Preview is currently available only to invited enterprise partners, and the company says it will gradually expand access based on feedback. The launch post does not describe an open-weight release.",
    relatedTerms: ["Nano Banana 3", "Frontier Model"],
    seoTitle: "What Is SeedWorld? ByteDance Seed's Programmable World Model",
    seoDescription: "SeedWorld meaning: ByteDance Seed's programmable world model launched Dec 29, 2026, with 1.0 Preview available only to invited enterprise partners.",
    pageHeading: "What Is SeedWorld?",
    extraSections: [
      {
        heading: "What was released",
        paragraphs: [
          "ByteDance Seed's launch post introduces SeedWorld as a world model. It says SeedWorld simulates worlds with high realism, natively generated audio, and clear geometric structure, and that it explores a Programmable World Model paradigm.",
          "The post says people can precisely control a digital world's spatial layout, object motion, camera viewpoints, and event logic, and that this control can also be opened up as an interface for the next generation of world models."
        ]
      },
      {
        heading: "Dates and availability",
        paragraphs: [
          "The English launch post is dated 29 December 2026. The Chinese post is dated 29 December 2026. Both say the launch happened that day.",
          "The English post says SeedWorld 1.0 Preview is currently available only to invited enterprise partners and will gradually expand access based on feedback. It also points readers to the model page and a waitlist. This entry does not describe SeedWorld as generally available."
        ]
      },
      {
        heading: "What the publisher reported",
        paragraphs: [
          "The launch post says SeedWorld was evaluated on five public benchmarks covering physical prediction, audio-visual physics, camera control, interactive navigation, and long-horizon simulation, and that SeedWorld 1.0 Preview surpassed the previous best published results across all benchmarks, with chart figures noting data as of 15 December 2026. Those results are publisher statements, and this site did not run the model or independently verify the benchmark figures.",
          "The post also says a SeedWorld adapted to robotics can serve as an interactive simulator, and that VLA policies trained inside it with reinforcement learning succeeded more often on real robots. That is also a publisher statement."
        ]
      },
      {
        heading: "How it differs from related glossary entries",
        paragraphs: [
          "Nano Banana 3, already in this glossary at /terms/nano-banana-3, is Google's image generation and editing model. SeedWorld is ByteDance Seed's world model, not an image-editing model.",
          "Frontier Model, already in this glossary at /terms/frontier-model, is a general category name. SeedWorld is this specific ByteDance Seed world model, not the general category."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is SeedWorld?",
        answer: "SeedWorld is a world model from ByteDance Seed. The official launch post says it explores a Programmable World Model paradigm, in which people can precisely control a digital world's spatial layout, object motion, camera viewpoints, and event logic."
      },
      {
        question: "Who released SeedWorld?",
        answer: "ByteDance Seed released SeedWorld. The English launch post, dated 29 December 2026, says the team is officially launching SeedWorld that day."
      },
      {
        question: "Who can use SeedWorld?",
        answer: "The launch post says SeedWorld 1.0 Preview is currently available only to invited enterprise partners and will gradually expand access based on feedback. It also invites readers to join a waitlist."
      },
      {
        question: "Is SeedWorld open source?",
        answer: "The launch post does not describe SeedWorld as an open-source or open-weight release. It describes a preview available only to invited enterprise partners."
      }
    ],
    furtherReading: [
      { label: "ByteDance Seed (Dec 29, 2026): World Model SeedWorld Launch", url: "https://seed.bytedance.com/en/blog/world-model-seedworld-launch" },
      { label: "字节跳动 Seed（2026 年 12 月 29 日）：SeedWorld 世界模型发布", url: "https://seed.bytedance.com/zh/blog/seedworld-%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8F%91%E5%B8%83" }
    ]
  },
  {
    word: "Qwen-Image-3.5",
    definition: "Qwen-Image-3.5 is an image generation and editing model from Alibaba ATH. The official Qwen blog says it supports text-to-image generation, image-to-image generation, and multi-turn editing. The post says that, compared with its predecessor, it generates images faster, follows instructions more closely, and better preserves the parts of an image the user wants to keep.",
    origin: "The Qwen Team published “Qwen-Image-3.5: From Generation to the 100th Edit” on the Qwen blog, with the page date 2026/12/30. The post says, “Today, Alibaba ATH is introducing Qwen-Image-3.5, our new model for image generation and editing.” The same page’s Chinese title says Qwen-Image-3.5 was officially released. This is a product model name, not a term coined by the AI slang community.",
    examples: [
      "Illustrative usage example, not a quote: The Qwen-Image-3.5 launch post describes an image generation and editing model, not a chat model.",
      "Illustrative usage example, not a quote: The official post says Qwen-Image-3.5 can be tried in Model Studio."
    ],
    aiGrade: 3,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against the Qwen official blog post dated 2026/12/30, on 31 December 2026 (Beijing). Statements about speed, instruction following, edit consistency, reference images, transparency, and language rendering are publisher statements, not results from our own testing. We did not run the model. Pricing is not included.",
    sourceUrl: "https://qwen.ai/blog?id=qwen-image-3.5",
    lastChecked: "2026-12-31",
    dateModified: "2026-12-31",
    plainEnglish: "According to the Qwen blog, Qwen-Image-3.5 is a model for making and editing images. The post says it can keep changes in the requested area and preserve pixel-level consistency elsewhere for more than a hundred rounds of edits. It also says one request can use up to 10 reference images, that the model can produce RGBA images with transparency, and that it can render text in dozens of languages. The post invites readers to try Qwen-Image-3.5 in Model Studio. It does not describe an open-weight release.",
    relatedTerms: ["Nano Banana 3", "Qwen4-35B-A3B"],
    seoTitle: "What Is Qwen-Image-3.5? Alibaba's Image Generation & Editing Model",
    seoDescription: "Qwen-Image-3.5 meaning: Alibaba ATH image generation and editing model announced December 30, 2026, for multi-turn edits and text-to-image.",
    pageHeading: "What Is Qwen-Image-3.5?",
    extraSections: [
      {
        heading: "What was released",
        paragraphs: [
          "The Qwen blog introduces Qwen-Image-3.5 as a new model for image generation and editing. It says the model supports text-to-image generation, image-to-image generation, and multi-turn editing.",
          "The post lists four capabilities: consistent editing that preserves handwriting, facial features, and background details through hundreds of revisions; up to 10 reference images in one request; native transparency through RGBA images; and multilingual design, including rendering text in dozens of languages. It also says agent mode can search the web for information relevant to a scene."
        ]
      },
      {
        heading: "Dates and availability",
        paragraphs: [
          "The official blog page is dated 2026/12/30, opening with “Today, Alibaba ATH is introducing Qwen-Image-3.5, our new model for image generation and editing.” This entry uses the official blog page date.",
          "The post ends by inviting readers to try Qwen-Image-3.5 in Model Studio. It does not describe the model as open source or as an open-weight release. This entry does not state a price."
        ]
      },
      {
        heading: "What the publisher reported",
        paragraphs: [
          "The post says that, compared with its predecessor, Qwen-Image-3.5 generates images faster, follows instructions more closely, and better preserves the parts of an image the user wants to keep. It also says the model can confine changes to the requested area and preserve pixel-level consistency elsewhere for more than a hundred rounds.",
          "The post shows publisher demos of long edit chains, including a handwritten letter described as 158 edits and a Mona Lisa wardrobe sequence described as 500 edits. Those demonstrations are publisher examples. This site did not run the model or measure drift across edits."
        ]
      },
      {
        heading: "How it differs from related glossary entries",
        paragraphs: [
          "Nano Banana 3, already in this glossary at /terms/nano-banana-3, is Google's image generation and editing model. Qwen-Image-3.5 is Alibaba ATH's image generation and editing model, not the Google model.",
          "Qwen4-35B-A3B, already in this glossary at /terms/qwen4-35b-a3b, is a Qwen multimodal language model. Qwen-Image-3.5 is the Qwen image generation and editing model announced on the 30 December 2026 blog post."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Qwen-Image-3.5?",
        answer: "Qwen-Image-3.5 is an image generation and editing model from Alibaba ATH. The official Qwen blog says it supports text-to-image generation, image-to-image generation, and multi-turn editing."
      },
      {
        question: "Who released Qwen-Image-3.5?",
        answer: "The Qwen blog post, dated 2026/12/30, says Alibaba ATH is introducing Qwen-Image-3.5. The citation names the Qwen Team."
      },
      {
        question: "Where can people try Qwen-Image-3.5?",
        answer: "The official post invites readers to try Qwen-Image-3.5 in Model Studio."
      },
      {
        question: "Is Qwen-Image-3.5 open source?",
        answer: "The official blog post does not describe Qwen-Image-3.5 as an open-source or open-weight release. It invites readers to try the model in Model Studio."
      },
      {
        question: "What can Qwen-Image-3.5 do with images?",
        answer: "The official post says it supports text-to-image generation, image-to-image generation, and multi-turn editing. It also says the model can use up to 10 reference images in one request, produce RGBA images with transparency, and render text in dozens of languages."
      }
    ],
    furtherReading: [
      { label: "Qwen Team (2026/12/30): Qwen-Image-3.5: From Generation to the 100th Edit", url: "https://qwen.ai/blog?id=qwen-image-3.5" }
    ]
  },
  {
    word: "Grok 5",
    definition: "Grok 5 is a frontier model from SpaceX Super Intelligence. The official news page, dated December 31, 2026, says the company is launching Grok 5 in beta as its new frontier model for coding, engineering, and knowledge work. The beta is limited: the official beta page says it is available to closed beta and Ultra users, and the developer docs say API access is limited to selected enterprise teams during the beta.",
    origin: "SpaceX Super Intelligence published “Introducing Grok 5” on December 31, 2026, and wrote, “We’re launching Grok 5 in beta, our new frontier model for coding, engineering, and knowledge work.” On the same day, Elon Musk posted that the new Grok model made sense to call Grok 5, and that usage of Grok 5 beta had been opened to a select number of users for feedback. This is a product model name, not a term coined by the AI slang community.",
    examples: [
      "Illustrative usage example, not a quote: The December 31, 2026 announcement describes Grok 5 as a beta frontier model, not as a generally available release.",
      "Illustrative usage example, not a quote: The developer docs list the API model ID grok-5-beta and say to use Grok 5 Beta only if the team has beta access."
    ],
    aiGrade: 3,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified on 1 January 2027 (Beijing) against the SpaceX Super Intelligence news page dated December 31, 2026, the grok.com closed-beta page, and the developer models page last updated December 31, 2026. Benchmark, speed, cost, and parameter statements are publisher statements, not results from our own testing. We did not run the model. Access descriptions differ across the beta page and the docs, so this entry does not collapse them into one eligibility list.",
    sourceUrl: "https://x.ai/news/grok-5",
    lastChecked: "2027-01-01",
    dateModified: "2027-01-01",
    plainEnglish: "Grok 5 is the model name, and the December 31, 2026 launch is a beta rather than a general release. The official news page says people willing to share feedback can apply to join the beta. The developer docs list the API model ID as grok-5-beta. Grok 5 is not the same thing as Grok Bot, the persistent AI teammate product, or Grok Build, the coding agent.",
    relatedTerms: ["Grok Bot", "Grok Build"],
    seoTitle: "What Is Grok 5? SpaceX Super Intelligence's Beta Model",
    seoDescription: "Grok 5 meaning: SpaceX Super Intelligence frontier model launched in beta on December 31, 2026, for coding, engineering, and knowledge work.",
    pageHeading: "What Is Grok 5?",
    extraSections: [
      {
        heading: "What was released",
        paragraphs: [
          "The official news page introduces Grok 5 as a new frontier model for coding, engineering, and knowledge work, and says the company is launching it in beta.",
          "The same page says Grok 5 is a 1.8 trillion parameter looped transformer model, trained on 100 trillion tokens. That parameter count is the publisher’s statement."
        ]
      },
      {
        heading: "Dates and availability",
        paragraphs: [
          "The official news page is dated December 31, 2026. Elon Musk’s post naming the model Grok 5 was published at 01:01 UTC on December 31, 2026, which is 09:01 Beijing time that day.",
          "The news page asks people who are willing to share feedback to apply to join the beta. The beta page at grok.com/grok-5-beta is titled “Grok 5 closed beta” and says the model is now available to closed beta and Ultra users. The developer docs say API access is limited to selected enterprise teams during the beta, and that Grok 5 Beta is an option if a team has beta access. These pages do not describe a general public release."
        ]
      },
      {
        heading: "Price and context, as published",
        paragraphs: [
          "The news page lists Grok 5 at $2 per million input tokens, $6 per million output tokens, and $0.20 per million cached tokens, and says API pricing is 50% off during the beta. The developer docs show the same $2 and $6 list prices, with beta prices of $1 per million input tokens and $3 per million output tokens.",
          "The developer docs list a 576k-token context. The news page says long context of 1 million tokens will be available at 3 times the standard price after the beta period. This entry does not treat 1 million tokens as a context length that is already open."
        ]
      },
      {
        heading: "What the publisher reported",
        paragraphs: [
          "The news page says that on real-world SpaceX and Tesla engineering benchmarks, Grok 5 exceeds all publicly available models. It also publishes a benchmark table and cost comparisons. Those figures are publisher statements. This site did not run the model."
        ]
      },
      {
        heading: "How it differs from related glossary entries",
        paragraphs: [
          "Grok Bot, already in this glossary at /terms/grok-bot, is the persistent AI teammate product. Grok 5 is a model released in beta, not that teammate product.",
          "Grok Build, already in this glossary at /terms/grok-build, is a coding agent and development tool. Grok 5 is the frontier model named in the December 31, 2026 beta announcement, not the coding-agent product."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Grok 5?",
        answer: "Grok 5 is a frontier model from SpaceX Super Intelligence. The official news page, dated December 31, 2026, says the company is launching Grok 5 in beta for coding, engineering, and knowledge work."
      },
      {
        question: "Who released Grok 5?",
        answer: "The December 31, 2026 news page is published under SpaceX Super Intelligence. Elon Musk posted the same day that the new model made sense to call Grok 5."
      },
      {
        question: "Is Grok 5 publicly available?",
        answer: "The launch is a beta. The official beta page says it is available to closed beta and Ultra users, and the developer docs say API access is limited to selected enterprise teams during the beta. The news page invites people willing to share feedback to apply to join the beta."
      },
      {
        question: "Is Grok 5 the same as Grok Bot or Grok Build?",
        answer: "No. Grok Bot is the persistent AI teammate product, and Grok Build is the coding agent. Grok 5 is the model named in the December 31, 2026 beta announcement."
      },
      {
        question: "What does Grok 5 cost?",
        answer: "The official news page lists $2 per million input tokens, $6 per million output tokens, and $0.20 per million cached tokens, with API pricing 50% off during the beta. The developer docs show beta prices of $1 per million input tokens and $3 per million output tokens."
      }
    ],
    furtherReading: [
      { label: "SpaceX Super Intelligence (Dec 31, 2026): Introducing Grok 5", url: "https://x.ai/news/grok-5" },
      { label: "Grok 5 closed beta page", url: "https://grok.com/grok-5-beta" },
      { label: "SpaceXSI Docs: Grok models and pricing", url: "https://docs.x.ai/docs/models" }
    ]
  },
  {
    word: "Mistral 5",
    definition: "Mistral 5 is a family of open-weight AI models from Mistral AI. On 17 December 2026, Mistral announced a Public Preview of the first two models in the family, Mistral 5 Nano and Mistral 5 Flash, which it nicknames the NemoChonks. Both are Mixture-of-Experts models that Mistral says were jointly pretrained with NVIDIA through the Nemotron Coalition and post-trained by Mistral, with a 1M-token context window.",
    origin: "Mistral published \"Mistral 5. Nano and Flash\" on mistral.ai, dated 17 December 2026. The post says: \"We are announcing the preview of the Mistral 5 family of models, very officially, the NemoChonks.\" It describes the models as developed in close partnership with NVIDIA and the Nemotron Coalition, and notes they are preview releases with further improvements coming. This is a vendor product name, not a term coined by the AI slang community.",
    examples: [
      "The team downloaded Mistral 5 Nano to test an open-weight model on its own hardware.",
      "The API request used Mistral 5 Flash for a long coding task."
    ],
    aiGrade: 4,
    trend: "NEW",
    sourceType: "product-term",
    sourceNote: "Verified against Mistral's announcement on mistral.ai dated 17 December 2026, the Mistral documentation pages for Mistral 5 Flash and Mistral 5 Nano, the Hugging Face model cards for NemoChonk-Flash-422B-A24B-Preview and NemoChonk-Nano-95B-A7B-Preview, and their LICENSE.md files on 18 December 2026 (Beijing). Benchmark scores and comparisons are Mistral's own claims, not results from our own evaluation. We did not download the weights or call the API.",
    sourceUrl: "https://mistral.ai/news/mistral-5/",
    lastChecked: "2026-12-18",
    dateModified: "2026-12-18",
    plainEnglish: "Mistral 5 is Mistral's open-weight model family, starting with a smaller model and a larger one. Mistral 5 Nano has 95B total parameters, with 6.7B active per token (about 7B in Mistral's announcement), and Mistral says it can run on a single NVIDIA Hopper GPU (1x H100 or 1x H200) or through Mistral's API. Mistral 5 Flash has 422B total parameters, with 24B active, aimed at agentic and coding workloads. Both accept text and image inputs and output text, and because the weights are published on Hugging Face, teams can download and self-host them subject to the license. Both models are currently in Public Preview.",
    relatedTerms: ["Voxtral 3", "Open-Weight AI", "Mixture of Experts (MoE)"],
    seoTitle: "What Is Mistral 5? Mistral 5 Nano and Flash (NemoChonks) Explained",
    seoDescription: "Mistral 5 explained: Mistral's December 17, 2026 open-weight preview models, Mistral 5 Nano and Flash (the NemoChonks), with specs and API prices.",
    pageHeading: "What Is Mistral 5?",
    extraSections: [
      {
        heading: "What Mistral announced",
        paragraphs: [
          "On 17 December 2026, Mistral previewed the first two models in the Mistral 5 family — Mistral 5 Nano (mistral-5-nano) and Mistral 5 Flash (mistral-5-flash), officially nicknamed the NemoChonks. Both are open-weight Mixture-of-Experts models jointly pretrained with NVIDIA through the Nemotron Coalition and post-trained by Mistral, released in Public Preview.",
          "The announcement, \"Mistral 5. Nano and Flash,\" says these are preview releases with further improvements coming. Mistral describes the models as developed in close partnership with NVIDIA and the Nemotron Coalition. This review did not download the weights or call the API."
        ]
      },
      {
        heading: "Mistral 5 Nano vs Mistral 5 Flash",
        paragraphs: [
          "Mistral 5 Nano (mistral-5-nano) has 95B total parameters (95.2B in the docs) and 6.7B active in the model table (about 7B in the announcement). Mistral aims it at high-volume, latency- and cost-sensitive workloads, and says it runs on a single NVIDIA Hopper GPU (1x H100 or 1x H200).",
          "Mistral 5 Flash (mistral-5-flash) has 422B total parameters (422.1B in the docs) and 24B active (24.1B in the docs). It is built for agentic and coding workloads. The Hugging Face model card lists 8xH100, 4xH200, 2xB200 or 2xB300 as required hardware.",
          "Both share a 1M-token context window, a 256K maximum output, multimodal input (text and image in, text out), and configurable reasoning effort (low, high, max). They are two model IDs in one family, not two names for the same checkpoint."
        ]
      },
      {
        heading: "Weights, license, and official prices",
        paragraphs: [
          "The weights are downloadable on Hugging Face as mistralai/NemoChonk-Flash-422B-A24B-Preview and mistralai/NemoChonk-Nano-95B-A7B-Preview. Mistral's announcement also says the models are accessible via OpenRouter and the Mistral platform.",
          "Each repo's LICENSE.md names the Mistral 5 Ecosystem Open-Weight License, a modified MIT license. It permits use, modification, distribution, and derivative training if the copyright and license notice are retained. Operating a Model as a Service (a hosted model service), or an organization with over $1 billion in combined trailing-12-month revenue, requires a separate commercial license from Mistral. That commercial-license requirement excludes temporary internal evaluation or testing that is not offered to third parties, and it excludes usage via Mistral's own products.",
          "Official Public Preview API pricing from Mistral's blog: Mistral 5 Flash is $0.21 / 1M input tokens, $0.025 / 1M cached input tokens, and $0.60 / 1M output tokens; Mistral 5 Nano is $0.105 / 1M input tokens, $0.0125 / 1M cached input tokens, and $0.30 / 1M output tokens. These are list prices from the announcement and can change. This review did not call the API."
        ]
      },
      {
        heading: "How it differs from entries already in this glossary",
        paragraphs: [
          "Voxtral 3 (/terms/voxtral-3), already in this glossary, is Mistral's speech-to-text and text-to-speech model family. Mistral 5 is a separate open-weight family that takes text and images and returns text. A voice workflow that calls Voxtral 3 is not calling Mistral 5 Nano or Mistral 5 Flash.",
          "Open-Weight AI (/terms/open-weight-ai) is the broader glossary term for models whose trained weights can be downloaded instead of used only through a vendor API. Mistral 5 is one product family in that category. That page explains the category and its limits. It is not a page about these two checkpoints or the Mistral 5 license thresholds.",
          "Mixture of Experts (MoE) (/terms/mixture-of-experts-moe) is the architecture both Mistral 5 models use: a network split into specialist sub-models, with only some of them active on each token. Mistral 5 names a model family that uses that architecture. It is not a new name for MoE itself."
        ]
      }
    ],
    faqItems: [
      {
        question: "What is Mistral 5?",
        answer: "Mistral 5 is a family of open-weight AI models from Mistral AI. On 17 December 2026, Mistral announced a Public Preview of the first two models, Mistral 5 Nano (mistral-5-nano) and Mistral 5 Flash (mistral-5-flash), which it nicknames the NemoChonks. Both are Mixture-of-Experts models that Mistral says were jointly pretrained with NVIDIA through the Nemotron Coalition and post-trained by Mistral, with a 1M-token context window."
      },
      {
        question: "When was Mistral 5 released?",
        answer: "Mistral's announcement, \"Mistral 5. Nano and Flash,\" is dated 17 December 2026. It presents Mistral 5 Nano and Mistral 5 Flash as Public Preview releases, with further improvements coming. This review did not download the weights or call the API."
      },
      {
        question: "What is the difference between Mistral 5 Nano and Mistral 5 Flash?",
        answer: "Mistral 5 Nano (mistral-5-nano) has 95B total parameters (95.2B in the docs) and 6.7B active in the model table (about 7B in the announcement). Mistral aims it at high-volume, latency- and cost-sensitive workloads and says it runs on a single NVIDIA Hopper GPU (1x H100 or 1x H200). Mistral 5 Flash (mistral-5-flash) has 422B total parameters (422.1B in the docs) and 24B active (24.1B in the docs), and is built for agentic and coding workloads. The Hugging Face card lists 8xH100, 4xH200, 2xB200 or 2xB300 as required hardware. Both share a 1M-token context window, 256K max output, text-and-image input with text output, and reasoning effort settings of low, high, and max."
      },
      {
        question: "Are Mistral 5 models open-weight?",
        answer: "Yes. The weights are published on Hugging Face, so teams can download and self-host them subject to the license. LICENSE.md names the Mistral 5 Ecosystem Open-Weight License, a modified MIT license that permits use, modification, distribution, and derivative training if the copyright and license notice are retained. Operating a Model as a Service (a hosted model service), or an organization with over $1 billion in combined trailing-12-month revenue, requires a separate commercial license from Mistral. That requirement does not cover temporary internal evaluation or testing that is not offered to third parties, or usage via Mistral's own products."
      },
      {
        question: "What are the NemoChonks?",
        answer: "NemoChonks is Mistral's official nickname for the first two Mistral 5 models, Mistral 5 Nano and Mistral 5 Flash. The 17 December 2026 announcement says: \"We are announcing the preview of the Mistral 5 family of models, very officially, the NemoChonks.\""
      },
      {
        question: "How much do Mistral 5 Nano and Flash cost?",
        answer: "Mistral's 17 December 2026 announcement lists Public Preview API prices: Mistral 5 Flash is $0.21 / 1M input tokens, $0.025 / 1M cached input tokens, and $0.60 / 1M output tokens; Mistral 5 Nano is $0.105 / 1M input tokens, $0.0125 / 1M cached input tokens, and $0.30 / 1M output tokens. These are list prices and can change. This review did not call the API."
      }
    ],
    furtherReading: [
      { label: "Mistral: Mistral 5. Nano and Flash (17 December 2026)", url: "https://mistral.ai/news/mistral-5/" },
      { label: "Mistral Docs: Mistral 5 Nano", url: "https://docs.mistral.ai/models/mistral-5-nano" },
      { label: "Mistral Docs: Mistral 5 Flash", url: "https://docs.mistral.ai/models/mistral-5-flash" },
      { label: "Hugging Face: NemoChonk-Nano-95B-A7B-Preview", url: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview" },
      { label: "Hugging Face: NemoChonk-Flash-422B-A24B-Preview", url: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview" },
      { label: "Hugging Face: NemoChonk-Nano LICENSE.md", url: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/blob/main/LICENSE.md" },
      { label: "Hugging Face: NemoChonk-Flash LICENSE.md", url: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/blob/main/LICENSE.md" }
    ]
  }
];
