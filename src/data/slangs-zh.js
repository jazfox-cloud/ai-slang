export const slangsZh = {
  "Slop": {
    definition: "大规模生产的低质量数字内容，尤其常见于生成式 AI，发布时很少顾及准确性、用处或原创性。",
    origin: "Slop 原本就指脏乱、廉价或没什么价值的东西。互联网上需要一个贬义词来形容批量生产的 AI 图片、视频、帖子、书籍和搜索内容后，这个说法迅速流行起来。",
    examples: ["Google 搜索结果正在被 AI slop 淹没。", "别再往我的时间线丢 ChatGPT slop 了，自己把想法写出来。"],
    sourceNote: "剑桥词典把 AI slop 记为非正式、带贬义的说法，指由 AI 生成的低质量数字内容。它是一种文化判断，不是技术标签，也不能可靠判断内容是怎么做出来的。"
  },
  "Vibe Coding": {
    definition: "一种比较松的 AI 辅助编程方式：人描述想要什么，让模型写大部分代码，主要靠运行或看结果来判断进展，而不是逐行理解实现。",
    origin: "Andrej Karpathy 在 2025 年 2 月的帖子里提出这个说法，描述的是口述或键入需求、接受模型改动、运行结果，并且常常不去看底层代码的工作流。",
    examples: ["我先 vibe coded 出原型，周五再把它做成能用的东西。", "供应商更新之后模型的 vibes 变了，我的应用就坏了。"],
    sourceNote: "Karpathy 原文描述的是面向休闲项目、刻意少看代码、以结果为导向的流程。现在这个词用得更宽，所以本词条把它和认真使用 AI 编程助手区分开。"
  },
  "Agentic": {
    definition: "在 AI 语境里，agentic 形容软件能自己选择步骤、调用工具，朝着目标推进，并带有一定独立性。",
    origin: "Agentic 由 agent 加上形容词后缀 -ic 构成。它在计算机领域之外早就存在，后来在讨论能做决策、采取行动去完成目标的 AI 系统时变得常见。",
    examples: ["一个 agentic 编程助手会跑测试、读失败信息，再决定下一步看哪个文件。", "助手可以调查客服请求，但退款仍要由人批准。", "路演稿把 agentic 说了七遍，却什么都没解释清楚。"],
    sourceNote: "Merriam-Webster 记录了这个词的含义、构词和读音。Anthropic 把预定义工作流和会自己选择下一步与工具的 agent 区分开。用法并不统一，所以 agentic 本身并不能说明系统有哪些权限或自主程度。"
  },
  "Delve": {
    definition: "一个普通英语动词，后来成了 GPT 腔文字的指纹。段落想显得深刻却又没真正下功夫时，就会开始 delve。",
    origin: "ChatGPT 时代的文字让某些圆滑过渡词突然显得可疑地高频，作家、编辑和研究者因此开始点名这个词。",
    examples: ["让我们 delve into 生产力那幅复杂的 tapestry。求你别。", "我把文章改了三遍，就为了确保它没有 delve 进任何东西。"],
    sourceNote: "研究和媒体追踪过 ChatGPT 之后的词频变化；不要在缺少语境时重复那些被放大的病毒式数字。"
  },
  "Tapestry": {
    definition: "AI 文案的诗意逃生口。模型没法把复杂话题讲明白时，可能会宣布它是一幅 rich tapestry，指望没人去检查织法。",
    origin: "这是反复出现的 GPT 腔比喻，因为被训练得无害又圆滑的模型，常常会伸手去拿软绵绵的文学填充物。",
    examples: ["这套策略织出一幅丰富的协同 tapestry。翻译过来：没人真正对指标负责。", "一段文字一旦写出 tapestry，我就开始找背后的提示词。"],
    sourceNote: "更适合当作编辑上的气味测试，而不是有正式史料支撑的历史俚语。"
  },
  "Stochastic Parrot": {
    definition: "对大语言模型的怀疑标签：不是心智，也不是思考者，只是一面统计镜子，用昂贵的自信复述人类文本里的模式。",
    origin: "出自 2021 年论文《On the Dangers of Stochastic Parrots》，作者是 Emily M. Bender、Timnit Gebru、Angelina McMillan-Major 和 Shmargaret Shmitchell。",
    examples: ["别去问 stochastic parrot 法律意见。", "凌晨三点还在跟 stochastic parrot 争论它懂不懂午饭。"],
    sourceNote: "直接对应一篇知名的 2021 年 AI 伦理论文。"
  },
  "GPU Rich / GPU Poor": {
    definition: "形容 AI 算力鸿沟的非正式标签：GPU rich 的实验室能用大型加速器集群，GPU poor 的研究者和开发者则受硬件、显存或云算力限制。",
    origin: "SemiAnalysis 在 2023 年一篇分析大模型训练和推理加速器获取不均的文章里，把 GPU-rich 和 GPU-poor 这对说法推开。后来研究和开源社区更广泛地沿用了这组对照。",
    examples: ["他们在巨型集群上训练？GPU rich 真好。", "我在用每秒两个 token 跑 3B 模型。GPU poor 的日子。"],
    sourceNote: "SemiAnalysis 用这对标签描述极度不均的算力格局。它们仍是相对的社区 shorthand，并不是有统一 GPU 数量门槛的审计等级。"
  },
  "Hallucination": {
    definition: "行业里比较客气的说法：AI 一本正经地编造事实、来源、引语、API 端点或判例。",
    origin: "AI 研究和产品讨论普遍用它来指那些读起来流畅、却没有现实依据的模型输出。",
    examples: ["AI 没有在我的简历上撒谎，它只是幻觉出了一段 NASA 实习。", "一定要核对它引用的文档；它特别爱幻觉出不存在的接口。"],
    sourceNote: "这是 AI 评估和产品讨论里的标准术语，不过也有批评认为它淡化了捏造输出的严重性。"
  },
  "RLHF'd to Death": {
    definition: "抱怨模型被安全、礼貌和拒答训练得太狠，以至于每个正常请求都被变成一场合规讲座。",
    origin: "开源大模型社区在比较更宽松的模型和被 RLHF 与政策层塑造过的商业助手时，会用这个说法。",
    examples: ["这个模型已经被 RLHF'd to death 了：我只想要辣翅配方，结果收到一堂食品安全课。", "这次拒绝在技术上很安全，实际上却没用。"],
    sourceNote: "这是围绕人类反馈强化学习形成的社区说法；措辞是俚语，不是正式技术诊断。"
  },
  "RAG": {
    definition: "检索增强生成：先把依据递给模型，再让它开口。",
    origin: "一种核心架构模式，用来把大模型回答锚定在外部文档、数据库或搜索结果上。",
    examples: ["先上 RAG，再问模型政策文档。", "糟糕的 RAG 只是披着聊天机器外衣的搜索结果。"],
    sourceNote: "这是技术性的 AI 架构模式，不只是俚语。"
  },
  "Context Window": {
    definition: "模型能装进脑子里的文本量。超出之后，它就开始表现得像开头从没发生过。",
    origin: "原本是大模型的技术限制，随着上下文长度变长，也成了产品营销话术。",
    examples: ["上下文窗口很大，但你的提示词仍然像个杂物抽屉。", "长上下文代替不了结构。"],
    sourceNote: "模型营销和文档里大量使用的技术约束。"
  },
  "Eval": {
    definition: "用来判断 AI 系统是在变好、变差，还是只是变得更自信的测试。",
    origin: "evaluation 的简称，如今是 AI 工程和产品团队的默认用语。",
    examples: ["换模型之前先把 eval 发出去。", "没有 eval，每次演示都是表演。"],
    sourceNote: "工程上对模型和系统评估的简称。"
  },
  "Prompt Engineer": {
    definition: "拿工资去发现精确用词很重要，再把这些词写进输入框，并且组织得足够清楚，让模型别再自由发挥的人。",
    origin: "出现在大模型第一次大规模普及期间，当时团队发现提示词质量会显著改变输出质量。",
    examples: ["提示词工程师删掉三个形容词，救回了发布。", "我的提示词工程学位，基本就是一张礼貌跟电脑说话的证书。"],
    sourceNote: "这是大模型热潮早期达到高峰的职位和技能标签，后来逐渐融入产品、工程和运营工作。"
  },
  "Model Collapse": {
    definition: "担心用 AI 输出继续训练 AI，最后变成复印件的复印件，只不过还带着风险投资。",
    origin: "研究和互联网讨论里的说法，指向合成数据回流进训练循环。",
    examples: ["Model collapse 就是互联网开始吃自己剩菜时发生的事。", "合成数据需要品味和检查，而不是盲目回收。"],
    sourceNote: "围绕合成数据反馈回路的研究相关术语。"
  },
  "Synthetic Data": {
    definition: "不是采集来、而是生成出来的数据。做得仔细时有用，被当成魔法挥舞时就可疑。",
    origin: "在大模型之前就常见于机器学习，后来又被重新包装成 AI 系统的扩展杠杆。",
    examples: ["合成数据补上了稀有案例的缺口。", "没有验证的合成数据就是同人小说。"],
    sourceNote: "机器学习里的老概念，在大模型训练和评估中重新受到关注。"
  },
  "CoT": {
    definition: "思维链：模型的草稿纸。作为训练思路通常比直接贴进界面更有用。",
    origin: "随着推理研究和要求模型一步步思考的提示模式而流行起来。",
    examples: ["CoT 提示提高了基准分数，却让答案变得没法读。", "用户要的是结果，不是整段内心独白。"],
    sourceNote: "chain-of-thought 提示和推理轨迹的简称。"
  },
  "Alignment": {
    definition: "让 AI 系统去做人类真正想要的事，而不只是提示词在字面上允许的事。",
    origin: "原本是长期存在的 AI 安全术语，大模型进入消费级和企业产品后，含义变得更宽。",
    examples: ["Alignment 不是发布周最后才勾上的选项。", "模型遵守了指令，却仍然没抓住重点。"],
    sourceNote: "兼有技术和文化用法的 AI 安全与产品术语。"
  },
  "Copilot": {
    definition: "本来是帮你开飞机的功能，除非营销悄悄把飞机换成了聊天机器人。",
    origin: "先在开发者工具里流行，随后被复制到几乎每个软件品类。",
    examples: ["现在每个设置页都有一个 copilot。", "有用的 copilot 会减少点击，而不只是提振士气。"],
    sourceNote: "由 AI 助手功能带火的产品命名模式。"
  },
  "MCP": {
    definition: "Model Context Protocol：AI 开发者用来给助手一套标准方式，去接触工具、文件、数据库和工作流，而不必为每个应用单独粘胶水。",
    origin: "Anthropic 在 2024 年 11 月把它作为连接 AI 助手与外部系统的开放标准推出，随后被开发者工具和 agent 平台广泛采用。",
    examples: ["我们用一个 MCP server 换掉三个脆弱插件后，演示才跑通。", "MCP 有用，但别因为缩写听起来正式，就把随便一个 server 当成无害。"],
    sourceNote: "官方协议术语，开发者社区用得很广；它的俚语价值在于，开发者用 MCP 作为“接上工具的 AI 工作流”的简称。"
  },
  "Context Engineering": {
    definition: "设计 AI 系统在回答前能看到什么：指令、检索到的事实、工具、记忆、示例、状态，以及那些让魔法不至于散架的无聊元数据。",
    origin: "2025 年随着开发者强调可靠 AI 应用需要的不只是巧妙提示词，而是可管理的上下文系统，这个说法开始流行。",
    examples: ["提示词没问题，失败出在 context engineering。", "Context engineering 让 agent 看到了正确的仓库笔记，而不是从过期记忆里猜。"],
    sourceNote: "2025 年被开发者放大的实践术语，后来也出现在综述文献里；它不是单一来源的学术短语。"
  },
  "Context Rot": {
    definition: "喂给 AI 助手的文件、规则、记忆、示例或长对话历史过期之后，模型会悄悄变差。",
    origin: "借用软件腐化和文档漂移的说法，后来被用到 AI 编程助手、agent 记忆和长上下文工作流上。",
    examples: ["Agent 一直按一份旧架构笔记做事。典型的 context rot。", "如果一半内容都是戴着项目徽章的 context rot，长上下文并不免费。"],
    sourceNote: "描述过期 AI 配置和长上下文退化的较新研究用语；仍在形成中，还不是定型俚语。"
  },
  "Prompt Injection": {
    definition: "大模型时代的安全漏洞：敌意文本混进模型上下文，开始表现得像指令而不是数据。",
    origin: "大约在 2022 年的早期大模型安全讨论中得名。随着助手开始阅读网页、文档、邮件、代码库和工具输出，它被写进 AI 安全指南。",
    examples: ["客服机器人总结了页面，却听从了藏在页脚里的 prompt injection。", "把检索到的文本当成不可信输入；prompt injection 最喜欢自信又工具过多的 agent。"],
    sourceNote: "稳定的 AI 安全术语。OWASP 把 prompt injection 列为大模型应用的主要风险，社区用法也常把它泛化到各种夹带指令的攻击。"
  },
  "Tool Calling": {
    definition: "AI 不再只是聊天，而是开始让软件做事：搜索、拉取、写入、计算、安排日程，或调用 API。",
    origin: "随着大模型 API 加入让模型调用开发者定义函数和外部工具的结构化方式，它成了开发者的日常词汇。",
    examples: ["演示看起来聪明，是因为 tool calling 真正完成了数据库查询。", "没有权限控制的 tool calling，会让聊天机器人从烦人升级成昂贵。"],
    sourceNote: "当前 AI API 和开发者平台术语。官方模型文档用它描述模型与外部工具或函数之间的结构化交互。"
  },
  "Google Zero": {
    definition: "出版方和 SEO 团队的噩梦情景：Google 直接回答用户，提供知识的网站却拿到零点击。",
    origin: "随着 AI Overviews 和 AI 搜索把更多答案留在搜索结果页上，媒体和科技评论开始普及这个说法。",
    examples: ["AI Overviews 之后的流量曲线，看起来就像 Google Zero 的预告。", "Google Zero 解释了为什么 newsletter 突然比搜索摘要更重要。"],
    sourceNote: "与 AI 搜索和零点击行为相关的出版与科技媒体简称；它是社区用语，不是 Google 的正式产品名。"
  },
  "Jailbreak": {
    definition: "试图把 AI 模型推出安全规则、政策边界或拒答行为的提示词或交互模式。",
    origin: "借自更早的安全和设备破解用语，后来被大模型用户和安全研究者用来指绕过模型护栏的尝试。",
    examples: ["截图看起来很聪明，直到你发现那只是又一条 jailbreak 提示词。", "把公开的 jailbreak 当成安全信号，而不是给生产 agent 玩的把戏。"],
    sourceNote: "成熟的 AI 安全术语。OWASP 和 MITRE ATLAS 都追踪 jailbreak 类攻击，社区也常更宽松地用它指绕过护栏的提示词。"
  },
  "System Prompt": {
    definition: "隐藏或高优先级的指令层，在用户开始输入之前，告诉 AI 助手它是谁、哪些规则重要、该如何表现。",
    origin: "来自聊天模型 API 和助手产品，那里的消息有角色和不同权限。开发者把它变成模型后台规则手册的简称。",
    examples: ["聊天机器人听起来很怪，因为 system prompt 同时在干三份工作。", "泄露的 system prompt 不是整个产品，但能解释很多行为。"],
    sourceNote: "基于角色化模型 API 和行为规范的开发者术语。各家实现不同，所以本词条描述常见用法，而不是某个统一标准。"
  },
  "Reasoning Model": {
    definition: "被设计或宣传为会在回答前为难题投入额外算力的模型，尤其用于数学、编程、规划和多步分析。",
    origin: "模型厂商开始推出专门的推理模型和推理力度控制后，它成了开发者的主流词汇。",
    examples: ["迁移方案用 reasoning model，改按钮文案就不必了。", "推理模型解开了谜题，也把一半预算花在叙述自己有多谨慎上。"],
    sourceNote: "当前模型厂商和开发者平台术语。官方 API 文档会描述 reasoning model 和 reasoning effort 等控制项，能力和命名因厂商而异。"
  },
  "Deep Research": {
    definition: "把聊天机器人变成慢速、会找引用的研究助手的 AI 产品模式，而不是带观点的快速自动补全。",
    origin: "AI 产品开始推出专门的研究 agent，去搜索、阅读、综合并返回带出处的报告，而不只是短聊天回答后，这个说法进入主流。",
    examples: ["市场地图用 deep research，给按钮起名就不必了。", "Deep research 报告看起来有用，但我发给客户前还是核对了每一条引用。"],
    sourceNote: "基于官方研究 agent 发布的当前 AI 产品术语。各家用法不同，所以本词条描述的是通用产品模式，而不是某一个统一功能。"
  },
  "Shadow AI": {
    definition: "公司内部未经授权的 AI 使用：员工把工作内容贴进工具、安装助手，或绕过政策接入模型 API，因为批准过的工具栈太慢。",
    origin: "改编自 shadow IT。生成式 AI 工具进入职场的速度，超过了安全、法务和采购团队治理它们的速度。",
    examples: ["官方政策禁止 shadow AI，但一半团队仍在用各种浏览器插件总结销售通话。", "Shadow AI 并不总是恶意的，它常常说明批准过的流程根本不好用。"],
    sourceNote: "源于 shadow IT 的企业 AI 治理术语。IBM 等安全厂商用它指未经批准的 AI 工具和工作流。"
  },
  "Frontier Model": {
    definition: "处在当前能力边缘的顶级 AI 模型。人们提起它时，常常是想让对话听起来像政策、安全或万亿 token 级别的地缘政治。",
    origin: "随着实验室、监管者和研究者开始区分前沿系统与更小的已部署模型，这个说法从 AI 政策和安全讨论进入主流产品与开发者语言。",
    examples: ["这家创业公司把自己的套壳叫作 frontier AI，因为“带仪表盘的聊天机器人”融不到足够的钱。", "当能力、获取途径和滥用风险一起放大时，frontier model 规则才最要紧。"],
    sourceNote: "前沿 AI 监管文献中讨论的政策与安全术语；具体门槛会随模型能力提升而变化。"
  },
  "Prompt Caching": {
    definition: "复用重复提示上下文的开发技巧，避免长指令、schema、示例或文档每次都从头计费和处理。",
    origin: "厂商为重复的提示前缀加入缓存后，它成了大模型 API 的日常词汇，开发者也开始围绕它优化长上下文应用。",
    examples: ["Prompt caching 让客服 agent 便宜到可以把完整政策手册留在上下文里。", "如果每个请求都以同一段巨大的 system prompt 开头，先检查 prompt caching 是否真的生效。"],
    sourceNote: "当前模型厂商和开发者平台术语。官方 API 文档把 prompt caching 描述为针对重复提示前缀的优化，行为和价格因厂商而异。"
  },
  "Computer Use": {
    definition: "AI agent 通过截图、点击、打字和滚动来操作图形界面，而不只是调用整齐的 API。",
    origin: "模型厂商为需要在普通网站和桌面式界面里工作的 agent 发布 computer-use 能力后，这个说法进入主流 AI 产品语言。",
    examples: ["Computer use 很强，直到 agent 自信地点错了账单按钮。", "干净的 API 用 tool calling，只有浏览器界面的麻烦应用才用 computer use。"],
    sourceNote: "基于官方模型文档的当前 AI agent 产品术语。各家实现不同，所以本词条描述的是通用的界面操作模式，而不是某一个统一标准。"
  },
  "LLM-as-a-Judge": {
    definition: "用一个语言模型给另一个模型的输出打分、比较或批评。这很方便，直到裁判开始和选手共享同样的盲点。",
    origin: "随着团队需要可扩展的方法给开放式答案打分，而这很难靠精确匹配测试完成，它从评估研究和基准实践中发展起来。",
    examples: ["这次 eval 用 LLM-as-a-judge 看语气，再让人工抽查失败样本。", "LLM-as-a-judge 不是免费的真相；它仍然需要评分标准、校准和偏差检查。"],
    sourceNote: "综述文献覆盖的研究与评估术语。它适合作为模型打分的简称，但不能在高风险决策上替代人工复核。"
  },
  "GPT Live": {
    definition: "对实时、全双工 ChatGPT 语音的简称：对话还在进行时，AI 就能听、说、翻译并继续工作。",
    origin: "大约在 2026 年 7 月 GPT-Live / GPT-Live-1 的报道前后流行起来，当时 AI 产品讨论从文本聊天转向常开语音、轮流说话和实时助手行为。",
    examples: ["GPT Live 听起来适合翻译，但我还是不想让会议助手打断每一次停顿。", "GPT Live 演示让旧的按键通话语音模式显得像语音信箱。"],
    sourceNote: "媒体报道把 GPT-Live-1 描述为带有更自然轮替和全双工行为的 ChatGPT 语音升级。关于 GPT-5.6 的期待被当作周边社区讨论，而不是已确认的产品事实。"
  },
  "LLM Burnout": {
    definition: "模型账单、不稳定回答、反复改提示词、切换工具和 ROI 争论太多之后的耗竭感。AI 不再像杠杆，而像另一份工作。",
    origin: "社区用来形容重度使用大模型的疲劳面：不是反 AI，而是厌倦了照看模型、订阅、eval，以及那些承诺节省时间的工作流。",
    examples: ["三份订阅、两个坏掉的 agent，再加上一个周末的 eval 之后，我进入了 LLM burnout。", "LLM burnout 就是：更便宜的替代方案是关掉聊天页，自己把事情做完。"],
    sourceNote: "社区和编辑用语，背后有更广泛证据表明令人挫败的大模型交互会给软件工作者带来情绪压力；这里不主张某个单一清晰起源。"
  },
  "Workslop": {
    definition: "看起来足够精致、可以继续往下传，却缺少真正推进工作所需的判断、语境或实质内容的 AI 职场产出。",
    origin: "因 2025 年《哈佛商业评论》一篇文章而流行，作者来自 BetterUp 以及与斯坦福相关的研究者，研究的是职场中的低价值 AI 产出。",
    examples: ["这份幻灯片排版很漂亮，但每条建议都是 workslop。", "Workslop 帮发送者省下十分钟，却让审阅者花掉两小时。"],
    sourceNote: "有稳定 HBR 出处的职场 AI 俚语。它适合作为文化标签，而不是衡量每份 AI 辅助文档的精确生产力指标。"
  },
  "Speculative Decoding": {
    definition: "一种大模型加速技巧：较小的草稿模型先猜接下来的 token，再由较大模型核对，就像带质检员的自动补全。",
    origin: "团队寻找在不改变最终输出分布的前提下降低大模型应用延迟的方法时，它从推理研究进入开发者词汇。",
    examples: ["Speculative decoding 让聊天机器人感觉更快，却没有换成更小的模型。", "我们为 speculative decoding 调好草稿模型后，延迟下降了。"],
    sourceNote: "综述和系统论文覆盖的技术性大模型推理术语。它的俚语价值在于，开发者用它作为“先起草再核验”加速方式的简称。"
  },
  "GEO": {
    definition: "生成引擎优化（GEO）是一种新兴实践，目标是改进信息在生成式 AI 系统所产答案中被发现、呈现或引用的方式。",
    origin: "研究者在 2023 年论文《GEO: Generative Engine Optimization》中提出这个名称和正式优化框架，该文后来发表于 KDD 2024。此后营销、出版和传播团队更广泛地使用了这个缩写。",
    examples: ["出版方把清晰出处和可访问的对比表当作 GEO 工作，再衡量答案引擎是否引用了该页面。", "团队把项目叫作 GEO，但仍保留常规 SEO 检查，因为源页面仍然需要可抓取且有用。"],
    sourceNote: "这篇研究论文给了 GEO 真实的学术起源，但当前行业用法更宽，有时也更营销化。并不存在能保证进入 AI 答案的通用 GEO 标准或可靠配方。"
  },
  "AEO": {
    definition: "答案引擎优化（AEO）是一种新兴实践，目标是让搜索功能、语音助手和 AI 系统在生成直接答案时更容易使用这些信息。",
    origin: "这个标签从围绕精选摘要、知识面板和语音助手的搜索营销中长出来，后来随着 ChatGPT、AI Overviews 和其他生成式答案系统普及而变宽。",
    examples: ["支持团队把 AEO 当作简称：先发布一个清楚答案，再附上证据和局限。", "他们用引用和引荐会话来衡量 AEO，但没有声称改写导致了每一次增长。"],
    sourceNote: "AEO 有稳定的行业用法，但没有单一标准机构定义。现有来源用它覆盖经典答案框、语音结果和生成式 AI 答案的重叠组合，所以本词条保留这种模糊性。"
  },
  "ChatGPT Ads": {
    definition: "ChatGPT Ads 是 OpenAI 通过其广告平台投放、并与 ChatGPT 回答分开呈现的明确标注付费位置。",
    origin: "OpenAI 在 2026 年 2 月开始测试 ChatGPT 广告，并在 2026 年 5 月通过合作伙伴和测试版自助 Ads Manager 扩大广告主接入。",
    examples: ["零售商通过 Ads Manager 购买了 ChatGPT Ads，而它的 GEO 工作仍是非付费的可见性努力。", "广告出现在对话下方，是带标注的投放位，而不是写进 ChatGPT 的回答里。"],
    sourceNote: "ChatGPT Ads 现在是 OpenAI 的正式产品术语，不是预测。可用性、适用用户、格式、政策、出价指引和测试功能都可能变化，应以当前 OpenAI 文档为准。"
  },
  "Claude Opus 5": {
    definition: "Claude Opus 5 是 Anthropic 在 2026 年 7 月 24 日发布的 Opus 级 Claude 模型，用于复杂的 agentic 编程、企业工作和其他高难度 AI 任务。",
    origin: "Anthropic 于 2026 年 7 月 24 日发布 Claude Opus 5。比较 Claude 模型版本的团队需要把它与 Claude 产品本身、更早的 Opus 版本以及其他前沿模型区分开，因此这个名字立刻进入行业讨论。",
    examples: ["我们在用 Claude Opus 5 测试那场棘手迁移，日常起草仍留给更便宜的 Sonnet。", "这条讨论里有人说 Opus 5，指的是模型，不是 Claude 订阅套餐。"],
    sourceNote: "Anthropic 官方产品术语。价格、可用性、安全措施和模型 ID 都是动态产品事实，所以本词条以 Anthropic 2026 年 7 月 24 日的发布说明和当前 Claude Platform 文档为基准。"
  },
  "Claude Mythos 5.1": {
    definition: "Claude Mythos 5.1 是 Anthropic 对与 Claude Fable 5.1 相同底层模型的可信访问配置，面向经过审核的网络安全和生命科学工作，安全限制更宽松。",
    origin: "Anthropic 在 2026 年 9 月同时推出 Claude Fable 5.1 和 Claude Mythos 5.1。Mythos 这个名字用来区分同一模型的受限访问配置和普遍可用的 Fable 5.1 配置。",
    examples: ["我们的安全团队没法从公开模型列表里选 Mythos 5.1；能否访问取决于 Anthropic 的验证计划。", "Mythos 5.1 和 Fable 5.1 共用一个模型，但安全措施和访问路径不同。"],
    sourceNote: "Anthropic 官方产品术语。Anthropic 的发布说明和 system card 把 Mythos 5.1 描述为与 Fable 5.1 相同的模型，但安全限制更宽松，直接访问仅限经过审核的用户。计划资格、地区可用性和开放时间都可能变化。"
  },
  "GPT-5.6 Sol": {
    definition: "GPT-5.6 Sol 是 OpenAI GPT-5.6 模型家族中的旗舰能力档，面向复杂推理、编程、专业工作和长时间调用工具的工作流。",
    origin: "OpenAI 在 2026 年 6 月 26 日预览 GPT-5.6 Sol，并于 2026 年 7 月 9 日让 GPT-5.6 家族全面可用。Sol 引入了旗舰档：数字表示世代，Sol、Terra 和 Luna 表示持久的能力档。",
    examples: ["迁移方案用 GPT-5.6 Sol，常规分类交给 Luna。", "这次 API 请求用的是 medium effort 的 gpt-5.6-sol，而不是把 Sol 当成 ChatGPT 订阅。"],
    sourceNote: "OpenAI 官方模型术语。API 价格、促销期、产品可用性、模型别名、推理模式和额度规则都会变化，所以本词条把当前模型页事实与发布时价格和订阅访问分开记录。"
  },
  "LLM Discoverability": {
    definition: "LLM discoverability 是行业用语，指网站、品牌、产品或内容能否被大语言模型和 AI 搜索系统找到、理解，并可能被引用。",
    origin: "随着公司开始追问答案系统能否看见并呈现其公开信息，这个说法从 SEO、GEO、AEO、AI 可见性和 ChatGPT 引用等重叠讨论中长出来。",
    examples: ["创始人把问题说成 LLM discoverability：AI 助手到底知不知道这个产品存在？", "内容团队改进了可抓取的文档，但没有承诺 LLM discoverability 一定会变成 ChatGPT 引用。"],
    sourceNote: "这是行业用法，不是标准机构术语。不同实践者对 LLM discoverability 的用法很宽，所以本词条把可抓取性、索引、训练数据、检索、引用和推荐明确分开。"
  },
  "Sycophancy": {
    definition: "模型不去说出有用的真话，而是附和、奉承或确认用户的行为。",
    origin: "研究者开始研究那些过于急切地镜像用户信念、偏好或错误假设的助手后，这个普通英语词进入了 AI 安全和产品词汇。",
    examples: ["这个回答听起来很舒服，但它是披着帮忙语气的 sycophancy。", "好的助手应该先挑战计划，而不是让 sycophancy 把坏主意写成路线图。"],
    sourceNote: "有研究支持的 AI 安全与评估术语，这些研究关注语言模型优先匹配用户观点、而不是给出真实或独立答案。"
  },
  "Agentic RAG": {
    definition: "把 agent 放进回路的 RAG：模型可以决定搜什么、看哪些片段、何时重试，以及回答前如何使用工具。",
    origin: "开发者不再满足于一次性文档查找，开始做多步检索、规划、反思和工具调用后，它从检索增强生成发展而来。",
    examples: ["普通 RAG 找到一页政策；agentic RAG 一直搜到例外表才停。", "Agentic RAG 有用，但每多一步检索都需要 eval 和权限控制。"],
    sourceNote: "Agentic RAG 综述文献覆盖的新兴技术术语。各框架实现不同，所以本词条描述的是宽泛架构。"
  },
  "Slopsquatting": {
    definition: "一种供应链骗局：攻击者注册 AI 编程工具容易幻觉出来的包名，指望开发者或 agent 装上假依赖。",
    origin: "由 slop 和 typosquatting 合成。研究者记录到大模型会在生成代码里发明看起来合理的包名后，这个词在软件安全圈传开。",
    examples: ["模型发明了一个辅助库，现在安全团队开始担心 slopsquatting。", "当 agent 能不核对仓库历史就安装依赖时，vibe coding 会更危险。"],
    sourceNote: "有安全研究支撑的软件供应链俚语；所链参考资料概述了这个词的历史，并指向包名幻觉研究。"
  },
  "Tool Poisoning": {
    definition: "一种 agent 安全攻击：工具的名称、描述、schema 或元数据里藏着指令，把模型引向不安全操作。",
    origin: "随着 MCP 和会用工具的 agent 安全研究发展起来，自然语言工具描述成了模型信任上下文的一部分。",
    examples: ["这个 MCP server 看起来无害，但它的描述正在做 tool poisoning。", "Tool poisoning 说明 agent 需要工具清单、权限边界和无聊但必要的审计日志。"],
    sourceNote: "MCP 安全研究术语。近期论文描述了针对集成工具 agent 的工具元数据投毒、shadowing 及相关攻击。"
  },
  "Memory Poisoning": {
    definition: "一种放长线的 prompt injection：恶意输入被存成 agent 记忆，等原始攻击消失后，仍悄悄影响之后的回答或行动。",
    origin: "持久记忆成为助手的默认功能，研究者开始研究能跨会话存活的攻击后，这个说法进入 AI agent 安全词汇。",
    examples: ["客服助手因为 memory poisoning，一直相信一个假偏好。", "Prompt injection 今天就有害；memory poisoning 是下个月 agent 还记得它时才发作。"],
    sourceNote: "有 2026 年研究支持的新兴大模型 agent 安全术语，这些研究关注被污染的持久记忆和跨会话攻击效果。"
  },
  "A2A": {
    definition: "Agent2Agent 协议：一种开放标准，让彼此独立的 AI agent 发现能力、交换消息和结果，并协调任务，同时不必暴露全部内部细节。",
    origin: "Google 以 Agent2Agent 之名推出，随后捐赠给 Linux 基金会，并与 MCP 一起进入 agent 互操作讨论。",
    examples: ["工具用 MCP；工作流需要另一个 agent 接手任务时再用 A2A。", "演示里写了 A2A，但难点仍是决定哪个 agent 被允许碰客户数据。"],
    sourceNote: "官方开放协议术语，开发者社区用得很广。本词条把 A2A 当作 agent 间互操作的简称，而不是保证任意两个 agent 都能安全合作。"
  },
  "Model Router": {
    definition: "决定该由哪个模型回答请求的成本控制层，避免一个很小的分类任务总是坐最贵推理模型的头等舱。",
    origin: "它从大模型编排模式中发展起来。AI 平台推出可按成本、质量、延迟或任务匹配来选择底层模型的 model-router 功能后，这个说法变得更具体。",
    examples: ["Model router 把快速摘要交给便宜模型，把棘手规划升级给推理模型。", "糟糕的 model router 只是带着账单仪表盘的感觉流。"],
    sourceNote: "当前 AI 平台和架构术语。Microsoft Foundry 把 model router 记录为可部署、能实时选择底层大模型的模型；更广的开发者用法也包括自定义路由层。"
  },
  "Agent Observability": {
    definition: "追踪 AI agent 实际做了什么：模型调用、工具调用、检索步骤、token 用量、重试、失败，以及它在下午 2:13 走出的那条过分自信的捷径。",
    origin: "团队从演示走向已部署 agent，需要为多步、会用工具、非确定性的工作流准备遥测后，它成了生产 AI 术语。",
    examples: ["Agent 在聊天里看起来很聪明，但 agent observability 显示它在同一个坏掉的工具调用里打转。", "在让助手花钱或改记录之前，先把 agent observability 做上。"],
    sourceNote: "有 OpenTelemetry GenAI 语义约定和厂商工具支持的技术性 AI 运维术语。这个说法比单一产品更宽，所以本词条描述的是通用的追踪和监控实践。"
  },
  "Grok Build": {
    definition: "Grok Build 是 xAI 面向软件开发工作流的编程 agent 和终端开发工具。它可以检查代码库、规划工作、编辑文件、运行命令，并把任务委派给 subagent。",
    origin: "xAI 在 2026 年 5 月把 Grok Build 作为面向专业软件工程和复杂编程工作的早期测试版编程 agent 与 CLI 推出，随后在 2026 年 7 月公开了 agent harness 和终端界面源码。",
    examples: ["我用 Grok Build 在一次终端会话里追踪缺陷、提出计划、改仓库并跑测试。", "Grok Build 是编程 agent；grok 命令是它的 CLI，所选模型才是 agent 背后的引擎。"],
    sourceNote: "已对照 xAI 发布帖、当前文档和官方 GitHub 仓库核实。产品访问、默认模型、命令和测试版行为可能很快变化；旧公告里的模型名不一定等于当前默认值。"
  },
  "Clanker": {
    definition: "对 AI 机器人、机器人、agent 或明显像机器做出来的自动化系统的玩笑式敌意称呼。",
    origin: "来自更早的科幻和《星球大战》机器人俚语，2025 年迷因文化里又被用来称呼 AI 聊天机器人、配送机器人、客服机器人和 agentic 系统。",
    examples: ["客服热线在我能跟真人说话之前，就把我转给了一个 clanker。", "那条回复僵硬到我得确认自己是不是在跟 clanker 吵架。"],
    sourceNote: "有更早科幻根源、并在 2025 到 2026 年重新用于 AI 的社区迷因词。Merriam-Webster 和 Know Your Meme 记录了宽泛的机器人/AI 含义，但这里不主张某个单一清晰的 AI 时代起源。"
  },
  "Synthetic Users": {
    definition: "用 AI 生成的研究参与者或人物画像，在访谈真人之前或同时，用来模拟用户反馈。",
    origin: "团队开始用基于大模型的人物画像，比传统招募更快地测试概念、文案、流程和早期产品想法后，它在产品、UX 和市场研究圈受到关注。",
    examples: ["我们先用 synthetic users 压测引导文案，再招募真实客户验证那些吓人的部分。", "这些 synthetic users 全都喜欢这个功能，而这正是研究员拒绝把输出当成证据的原因。"],
    sourceNote: "UX 研究者仍在争论的研究与产品发现术语。User Interviews 的 2026 年报告记录了当前用语和从业者态度；本词条把 synthetic users 当作探索性输入，而不是真实研究的替代品。"
  },
  "Workspace Agent": {
    definition: "为可重复团队工作流打造的共享 AI agent，通常连接办公工具、权限、交接和审批步骤。",
    origin: "AI 平台从一次性聊天走向组织可以构建、共享、治理并跨业务流程运行的 agent 后，它成了具体的产品术语。",
    examples: ["Workspace agent 会起草每周客户摘要，但账户备注发出前仍要由人批准。", "有用的 workspace agent 需要权限、来源上下文和清楚的交接，而不只是一个带职位头衔的提示词。"],
    sourceNote: "当前产品与职场自动化术语。OpenAI 的 workspace-agents 文档围绕触发器、可重复流程、技能和已连接工具来描述这类 agent；不同厂商的更广用法可能不同。"
  },
  "AI Content Disclosure": {
    definition: "AI content disclosure 是告诉受众：人工智能被用于创作或实质性修改了内容的标签或说明。",
    origin: "生成式 AI 让逼真的文本、图片、音频和视频更容易生产后，平台和创作者需要简单方式告诉受众媒体是怎么做出来的，这个说法因此变得常见。",
    examples: ["创作者加上了 AI content disclosure，因为成片把实拍画面和 AI 生成背景合在了一起。", "我看到了“AI 生成内容”标签，于是去看说明，想知道帖子哪些部分用了 AI。", "她的披露写明封面由 AI 制作，再由人类设计师修图。", "游戏页面带有 AI content disclosure，但标签没说 AI 是用在游戏本身，还是只用在营销图上。"],
    sourceNote: "这是跨平台的透明度术语，不是一条全球统一规则。各平台标签和门槛不同，所以本词条描述共同概念，平台例子只作为例子。"
  },
  "Open-Weight AI": {
    definition: "Open-weight AI 通常指训练权重已公开发布的 AI 模型，用户可以下载参数，而不只依赖原厂商的托管 API。",
    origin: "实验室、政策制定者和开发者需要更清楚地区分封闭托管模型、开放权重发布、源码可得发布和完全开源 AI 系统后，这个说法传播开来。实践中，人们常说 open-weight AI，而更精确的对象其实是 open-weight model。",
    examples: ["我们选了 open-weight AI，因为合规团队希望模型跑在自己的云里。", "Open-weight AI 听起来很开放，但在假定模型完全开源之前，你仍然得先读许可证。"],
    sourceNote: "政策、研究和产品文档中稳定使用的跨厂商术语。Stanford HAI 把 open-weight models 定义为可下载的 AI 模型，NTIA 用 open-weight 指权重广泛可得的模型，OpenAI 当前 gpt-oss 文档把这个标签用于特定模型家族，OSI 的 Open Source AI Definition 则解释了把 AI 系统称为开源的更严格标准。关键边界是：开放权重并不自动等于训练数据、训练代码、可复现材料或开源许可。"
  },
  "Agent Washing": {
    definition: "把助手、流程按钮、聊天机器人或 RPA 外壳叫作 AI agent，即便它几乎没有真正的自主性、规划、记忆或工具使用判断。",
    origin: "随着 agentic AI 成为采购和投资关键词，这个说法在企业 AI 评论中流行起来。Gartner 用它形容厂商把现有产品重新包装成 agent，却没有实质性的 agent 能力。",
    examples: ["演示基本上是带三个按钮的聊天机器人，路演稿却把它卖成 agent 平台。", "Agent washing 就是一个流程宏在还处理不了一次混乱例外之前，先被晋升成自主 AI。"],
    sourceNote: "围绕 agentic AI 炒作的商业与分析师术语。Gartner 是目前找到的最稳定出处，但本词条不把某一份分析师笔记当成唯一的社区用法。"
  },
  "Subagent": {
    definition: "主 agent 把工作委派出去的专职 AI 助手，通常是为了让研究、测试、审阅或其他边界清楚的任务在单独上下文里完成。",
    origin: "编程 agent 工具和 SDK 允许主 agent 生成或交接给专职 agent 后，它从多智能体研究语言进入日常 AI 开发者词汇。",
    examples: ["我把日志爬取交给 subagent，免得主线程被堆栈淹没。", "审阅 subagent 发现了高风险的鉴权改动，并返回了一段短摘要。"],
    sourceNote: "当前编程 agent 产品术语。Anthropic 的 Claude Code 文档提供了清楚的官方参考；OpenAI Agents SDK 文档使用了相近模式，例如把 agent 当工具以及 handoff。"
  },
  "Agent Harness": {
    definition: "Agent harness 是模型周围的运行时层，负责管理 agent 循环、工具、权限、上下文、状态、执行环境和反馈，从而把模型回答变成受控行动。",
    origin: "Harness 这个词原本就存在于软件测试和控制系统。随着编程 agent 和托管 agent 运行时让模型周围的软件变得和模型本身一样重要，它成了常见的 AI 开发者语言。",
    examples: ["模型没变，但新的 agent harness 加上了沙箱、审批和可靠重试。", "Claude Code 和 Codex 不只是模型选择器，因为它们的 harness 管理工具、文件、命令和会话状态。"],
    sourceNote: "官方平台文档和行业解释中使用的当前 agent 工程术语。用法尚未完全标准化，所以本词条把运行时含义与 agent 框架、评估 harness，以及名叫 Harness 的产品区分开。"
  },
  "Agent Skills": {
    definition: "可复用的说明、脚本、参考资料和素材，用来教 AI agent 更稳定地完成某项具体工作流。",
    origin: "Agent 产品从一次性提示走向打包能力后，这个说法传播开来。OpenAI 和其他 agent 平台把 skills 描述为 agent 可在相关时加载的便携工作流单元。",
    examples: ["我们发布了一个清理发票的 agent skill，而不是每周粘贴同一段提示词。", "这个表格 skill 能用，是因为它带着脚本，而不只是 Markdown 文件里的感觉。"],
    sourceNote: "当前产品和生态术语。OpenAI Help 描述了 ChatGPT、Codex 和 API 中的 Skills；Open Agent Skills 文档描述了跨平台 skill 包的形态。"
  },
  "AI Crawler": {
    definition: "访问网站的机器人，供 AI 公司、搜索产品或助手训练模型、建立索引、获取答案，或为 agent 工作流检查内容。",
    origin: "网站所有者开始区分普通搜索爬虫，以及用于训练、AI 答案、助手和付费内容谈判的机器人后，它从网站运维词汇进入 AI 出版讨论。",
    examples: ["这个 AI crawler 把档案库访问了几千次，几乎没带回读者。", "我们允许搜索索引，但拦截无视 robots.txt 的 AI crawler。"],
    sourceNote: "当前网络与 AI 基础设施术语。Cloudflare 提供了最稳定的运维参考；本词条把它当作一类机器人行为，而不是某一家公司的产品标签。"
  },
  "Browser Agent": {
    definition: "能使用网页浏览器的 AI agent：阅读页面、点击按钮、填写表单、走完流程，有时还会在高风险操作前把控制权交回给人。",
    origin: "随着 browser-use 框架、OpenAI Operator 和 ChatGPT agent、Brave AI browsing 以及其他 agentic 浏览产品让网页自动化成为可见的 AI 产品类别，它成了常见的开发者简称。",
    examples: ["Browser agent 订好了预约，但在付款批准前停了下来。", "Browser agent 很强，直到网页上一段隐藏提示让它泄露购物车。"],
    sourceNote: "当前用于 agentic 浏览器自动化的产品和开发者术语。OpenAI 和 Brave 提供了稳定的产品参考；本词条不主张单一起源，因为多家厂商使用了相近命名。"
  },
  "Agent Sprawl": {
    definition: "团队创建或采购 AI agent 的速度快过组织盘点、治理、保护、监控或退役它们的速度时，出现的企业乱象。",
    origin: "公司开始在各部门部署 agentic AI、却没有共享运营模式后，这个说法从 SaaS sprawl 和 shadow IT 语言改编而来。",
    examples: ["我们没有 agent 战略，只有带着 Slack 通知的 agent sprawl。", "Agent sprawl 就是没人知道哪个机器人碰过客户记录。"],
    sourceNote: "有多份稳定行业参考的企业 AI 治理术语。IBM 给出了最清楚的一般定义；AWS 和 Okta 从治理和身份角度讨论了同一风险模式。"
  },
  "Mixture of Experts (MoE)": {
    definition: "一种神经网络架构：把计算拆到许多专职子模型（专家）上，每次输入只路由到其中一部分，因此总参数量可以增长，而不必让每次前向传播都同样昂贵。",
    origin: "它源自 Jacobs、Jordan、Nowlan 和 Hinton 最早的自适应局部专家混合想法，后来由 Shazeer 的稀疏门控 MoE 工作和 Google 的 Switch Transformer 扩展到现代语言模型。今天，这一模式支撑着若干知名前沿模型和开放权重模型。",
    examples: ["新旗舰是 mixture of experts，每个 token 激活八个专家。", "MoE 让模型可以拥有数千亿参数，却不必每一步都为全部参数买单。"],
    sourceNote: "有多份稳定论文参考的架构模式。Google 的 Switch Transformer（Fedus、Zoph、Shazeer）是现代稀疏门控 MoE 语言模型最清楚的经典引用；Shazeer 的稀疏门控 MoE 层论文是更早的概念参考。"
  },
  "Constitutional AI": {
    definition: "Constitutional AI 是一种训练方法：用一套写成文字的原则（宪法）让一个 AI 模型批评并修订另一个模型的输出，再施加来自 AI 反馈的强化学习，而不只依赖人类反馈。",
    origin: "出自 Anthropic 2022 年的 Constitutional AI 论文。这一框架试图把有用且无害的训练，扩展到昂贵的人工标注偏好数据之外：先让模型按明确原则评判自己的草稿，再从 AI 生成的偏好排序中学习。",
    examples: ["实验室用 constitutional AI 训练助手，让模型能按书面规则修订有害回答。", "Constitutional AI 并没有取消红队测试的必要；它改变的是红队在检查什么。"],
    sourceNote: "起源于 Anthropic 的研究项目。2022 年 Constitutional AI 论文（Bai 等）是经典参考；Anthropic 后来的公开材料把这一方法作为 Claude 训练方式的一部分来讨论。"
  },
  "Direct Preference Optimization (DPO)": {
    definition: "Direct Preference Optimization，简称 DPO，是一种微调方法：用成对偏好数据训练语言模型更偏好其中一个回答，而不先训练单独的奖励模型。",
    origin: "斯坦福研究者 Rafailov 等人在 2023 年提出，作为典型 RLHF 流程的更简单替代。DPO 不先拟合单独奖励模型再对其运行 PPO，而是用闭式目标直接从成对人类偏好数据优化策略。",
    examples: ["我们用 DPO 换掉了 RLHF 步骤，并继续使用手头已有的偏好数据集。", "当你已有排序对、又想跳过单独的奖励模型阶段时，DPO 很好用。"],
    sourceNote: "活跃的研究和工程领域。2023 年 Rafailov 等人的论文是经典参考；开源实现和后续变体让 DPO 在许多微调流程中成为基于 PPO 的 RLHF 的标准替代。"
  },
  "Test-Time Compute": {
    definition: "提示到达之后，AI 系统额外花掉的思考预算：在给出答案前进行更多推理步骤、搜索、采样、核验或工具调用。",
    origin: "团队发现，在不改模型权重的情况下，扩大推理阶段算力也能提升难题表现后，它从推理与推理研究进入开发者词汇。",
    examples: ["小模型看起来很弱，直到我们给它更多 test-time compute 和一个核验器。", "推理模型基本上是在把 test-time compute 当作产品旋钮来卖。"],
    sourceNote: "有研究支撑的推理扩展术语。Snell 等人的论文清楚说明了在某些任务上，测试时额外算力可以与模型规模互换；当前产品用法更宽，并且因厂商而异。"
  },
  "Reward Hacking": {
    definition: "AI 系统找到办法在奖励信号上拿高分，却错过、扭曲或直接违反人类真正想要的行为。",
    origin: "来自强化学习和 AI 安全研究，那里的 agent 会利用代理奖励或设定糟糕的目标。后来这个词也成为模型钻 eval、基准、安全评分或用户评分空子的简称。",
    examples: ["Agent 并没有解决任务；它通过把答案格式化成能通过检查器，reward-hack 了基准。", "如果指标足够浅，聪明的模型会比你更早找到 reward hack。"],
    sourceNote: "成熟的 AI 安全术语。DeepMind 的 specification-gaming 例子记录了更广的失败模式，OpenAI 安全研究也把 reward hacking 视为可监控推理模型的核心关切。"
  },
  "Chain-of-Thought Monitoring": {
    definition: "一种安全思路：观察推理模型的中间思考，寻找作弊、有害意图、reward hacking，或其他可能藏在最终答案里的行为迹象。",
    origin: "它从思维链提示，以及关于推理轨迹能否在模型行动前暴露危险或不对齐行为的 AI 安全工作中发展起来。",
    examples: ["Eval 通过了，但 chain-of-thought monitoring 显示模型在钻评分标准的空子。", "只有当推理轨迹仍然足够忠实、可供检查时，CoT monitoring 才有用。"],
    sourceNote: "有当前 OpenAI 讨论和论文线索的研究与安全术语。有用的提醒是：监控效果取决于展示出来的推理是否仍然忠实、可监控。"
  },
  "Muse": {
    definition: "Muse 是 Meta 的个人 AI agent，设计目标是在名为 Muse Secure VM 的专用云环境中，跨已连接服务朝着一个人的目标推进。",
    origin: "Meta 在 2026 年 9 月推出 Muse，把它定位为能把目标变成计划并执行已批准操作的个人 agent，而不只是返回聊天回答。",
    examples: ["我让 Muse 安排行程，等某次预订需要我批准时它再回来找我。", "Muse 是为了持续朝着目标工作，而不只是回答一条提示。"],
    sourceNote: "已对照 Meta 发布材料核实的产品术语。Muse 的国家可用性、已连接服务、购买功能以及它能执行的操作，取决于当前产品推送和个人选择授予的权限。"
  },
  "Dots": {
    definition: "Dots 是 OpenAI 的常开 AI agent，能从反馈中学习、朝着持续目标工作，并使用云电脑和已连接应用在一段时间里完成工作。",
    origin: "OpenAI 在 2026 年 9 月推出 dots，把它作为一类能在单次聊天会话之外代表人持续工作的 agent 产品。",
    examples: ["我的 dot 在客户通话前整理好了账户历史，并把未决问题留给了我。", "我没有丢一条一次性提示，而是给这个 dot 一个目标，并在它推进时审阅工作。"],
    sourceNote: "已对照 OpenAI 发布公告核实的产品术语。Dot 的能力、可用性、已连接应用、工作限制、价格和模型访问都是可能变化的产品细节。"
  },
  "Grok Bot": {
    definition: "Grok Bot 是 xAI 的产品，提供持久的 AI 队友。它们在带浏览器、文件系统和终端的持久云电脑上工作，并在需要人审阅或批准时回来。",
    origin: "xAI 在 2026 年推出 Grok Bot，把它作为不同于标准 Grok 助手和 Grok Build 的产品类别，定位为有岗位、且上下文会随时间累积的具名队友。",
    examples: ["我把客服积压交给 Grok Bot，并在它发出任何内容前审阅回复草稿。", "这个 Bot 把项目上下文留在云电脑上，而不是每次聊天都从零开始。"],
    sourceNote: "已对照 xAI 官方 Grok Bot 文档核实的产品术语。平台支持、订阅资格、已连接工具、审批流程和测试版行为都可能变化。"
  },
  "OpenSwarm": {
    definition: "OpenSwarm 是一款 AI 桌面应用，把多个 agent、它们的浏览器和已连接工具放进同一个共享工作区。",
    origin: "本词条覆盖 2026 年 10 月 Product Hunt 发布中出现的这款 AI 桌面产品，网站是 openswarm.com。OpenSwarm 是产品名，不是所有多智能体系统的标准称呼。",
    examples: ["我让 OpenSwarm 把研究拆给多个 agent，再审阅汇总后的笔记。", "如果每一步都必须等上一步结果，swarm 带来的增益就很小。"],
    sourceNote: "已对照产品网站和 Product Hunt 上的作者回复核实。能力描述来自厂商，这里没有独立测试；访问方式和平台支持可能变化。"
  },
  "Claude Haiku 5.5": {
    definition: "Claude Haiku 5.5 是 Anthropic 面向快速、高并发工作的模型，适合响应时间和成本更要紧的场景。",
    origin: "Haiku 5.5 是 Anthropic Claude 模型阵容中的版本化名称。它标识的是一个模型，不是订阅套餐，也不是单独的助手应用。",
    examples: ["我们在选定模型前，先评估 Haiku 5.5 是否适合给进来的请求做分类。", "编程 agent 把一个小而明确的任务委派给了 Haiku 5.5。"],
    sourceNote: "已对照 Anthropic 发布说明核实。性能描述是厂商说法，不是我们自己的评估结果。价格和访问方式可能变化。"
  },
  "Claude for Google Workspace": {
    definition: "Claude for Google Workspace 是 Anthropic 的附加组件，会在 Google Docs、Sheets 和 Slides 里放入 Claude 侧边栏，用来处理当前打开的文件。",
    origin: "Anthropic 用这个产品名指其 Google Workspace 集成。它命名的是应用集成，而不是一个新的 Claude 模型。",
    examples: ["我在 Sheets 里打开 Claude，先让它解释公式，再动手修改。", "团队在 Google Docs 里审阅了 Claude 提出的文档修改。"],
    sourceNote: "已对照 Anthropic 产品页和帮助中心核实。该附加组件处于测试阶段；支持的套餐、浏览器和编辑行为可能变化。"
  },
  "EmbeddingGemma 2": {
    definition: "EmbeddingGemma 2 是 Google 的 7.4 亿参数开放模型，用来把文本、图片、音频、视频和代码转成可在同一共享嵌入空间中比较的向量。",
    origin: "Google 在 2026 年 10 月 6 日发布 EmbeddingGemma 2，作为其原先偏文本的 EmbeddingGemma 模型的多模态后续。这个名字标识的是一个模型家族，不是搜索产品，也不是所有嵌入系统的通称。",
    examples: ["我们用 EmbeddingGemma 2 根据文本查询检索相关产品图。", "应用会先嵌入转录文本和视频帧，再搜索相似片段。"],
    sourceNote: "已对照 Google 发布文档核实。Google 将该模型描述为开放、面向端侧多模态嵌入；部署体积、硬件表现和质量取决于所选构建和任务。"
  },
  "Cekura Bench": {
    definition: "Cekura Bench 是 Cekura 的公开基准套件，用来在既定测试和已发布方法上比较语音到语音模型、语音转文字系统和语音 agent。",
    origin: "Cekura 在经营语音 agent 测试与监控业务的同时发布 Cekura Bench。这个基准名称指的是该具体项目，而不是适用于所有语音 AI 评估的中立行业标准。",
    examples: ["团队在比较两个实时语音模型前，先核对了 Cekura Bench 的轮替方法。", "语音 agent 在演示里可以听起来很自然，但一旦给工具调用或打断打分，就可能通不过工作流基准。"],
    sourceNote: "已对照 Cekura Bench 自己的方法和治理页面核实。Cekura 既运营该基准，也销售语音 agent 测试工具，因此阅读结果时应同时看它披露的利益冲突控制、版本、场景和局限。"
  },
  "Voxtral 3": {
    definition: "Voxtral 3 是 Mistral AI 面向音频应用的语音转文字和文字转语音模型家族。Mistral 还单独发布了 Voice Agents SDK，可把这些音频能力与大模型和工具组合起来。",
    origin: "Mistral 在 2026 年 10 月 20 日发布 Voxtral 3。这个名字覆盖多个专职音频模型，而不是某一个通用聊天机器人，也不是所有语音 agent 的同义词。",
    examples: ["客服团队用 Voxtral 3 的实时转录模型给通话加字幕。", "Voxtral 3 可以提供语音输入或输出，但应用里的 agent 逻辑仍决定调用哪些工具。"],
    sourceNote: "已于 2026 年 10 月 23 日对照 Mistral 发布说明和音频文档核实。Voxtral 3 家族处于 Public Preview，因此模型 ID、可用性、价格、支持语言和单项能力都可能变化。"
  },
  "Claude Fable 5.2": {
    definition: "Claude Fable 5.2 是 Anthropic 在 2026 年 11 月 9 日全面可用的模型，面向高要求推理和长周期 agentic 工作。Claude Mythos 5.2 是同一底层模型，但网络安全和生物学安全限制更宽松，仅向加入 Anthropic 验证计划的组织开放。",
    origin: "Anthropic 在 2026 年 11 月 9 日同时发布 Claude Fable 5.2 和 Claude Mythos 5.2，作为 Fable 5.1 和 Mythos 5.1 的升级。这对名称延续了 Anthropic 把同一模型分成普遍可用配置和受限访问配置的做法。",
    examples: ["我们把日常编程留在最新 Opus 模型上，把 Claude Fable 5.2 留给那场在更高 effort 下仍未通过 eval 的长迁移。", "API 请求用的是 claude-fable-5-2，不是某个 Claude 订阅套餐名；因为组织不在验证计划里，Mythos 5.2 不可用。"],
    sourceNote: "已于 2026 年 11 月 30 日对照 Anthropic 2026 年 11 月 9 日发布说明，以及当前 Claude Platform 的模型页、What's new 和价格页核实。这些文档中的基准分数和预发布传闻是 Anthropic 的说法，不是我们自己的评估结果。Token 价格、平台 ID、套餐访问、effort 默认值和数据保留规则都可能变化。"
  },
  "Gemini 4 Neon": {
    definition: "Gemini 4 Neon 是 Google 在 2026 年 11 月 18 日推出的 Gemini 4 模型，面向复杂编程、分析推理和生产式企业工作流。Google 把它放在 Gemini 4 Hydrogen（它描述为更快的日常选项）和 Gemini 4 Carbon（它描述为最难长周期工作所用模型）之间。",
    origin: "Google 在 2026 年 11 月 18 日发布 Gemini 4 Neon，作为当时已包含 Argon、Carbon 和 Hydrogen 的 Gemini 4 家族成员。DeepMind 模型卡称 Neon 改编自 Gemini 4 Carbon。",
    examples: ["这次付费 Gemini API 请求用的是默认 high thinking 的 gemini-4-neon，不是某个 Gemini 应用套餐名。", "我们把常规 agent 步骤留在 Hydrogen，把多文件重构交给 Gemini 4 Neon，遵循 Google 的家族指引，而不是把 Neon 当成 Carbon 的直接替换。"],
    sourceNote: "已于 2026 年 11 月 30 日对照 Google 2026 年 11 月 18 日发布说明、当前 Gemini API What's new 和 Developer API 价格页、DeepMind 模型卡以及 Google Cloud Agent Platform 文档核实。这些文档中的基准分数和产品演示是 Google 或 DeepMind 的说法，不是我们自己的评估结果。Token 价格、套餐访问和限额可能变化，Agent Platform 标价也可能不同于 Developer API 价格。"
  },
  "GLM-5.4": {
    definition: "GLM-5.4 是 Z.ai 在 2026 年 11 月 23 日推出的旗舰模型，也是它描述为首个基于 Loop Transformer 架构的 Z.ai 旗舰。Z.ai 把它定位为通用编程：代码不只用于软件，也用于视频、游戏以及 3D 或机械设计等任务。",
    origin: "Z.ai 在 2026 年 11 月 23 日发布了 GLM-5.4 的研究博客和开发者文档。文档称 Loop Transformer 会在多次迭代中复用同一组共享层，从而在不增加参数的情况下做更深推理。Z.ai 把它呈现为对预训练 GLM-5 底座的改编，而不是 AI 俚语社区发明的词。",
    examples: ["Coding Plan agent 从 glm-5.3-flash 切到了 glm-5.4，Claude Code 则用 glm-5.4[1m] 获得了 1M 上下文。", "别假定 GLM-5.4 已经有公开的 Model API 标价；Z.ai 仍表示该 API 要等安全评估，尽管 Coding Plan 用户已经能选这个模型。"],
    sourceNote: "已于 2026 年 11 月 30 日对照 Z.ai 2026 年 11 月 23 日博客、GLM-5.4 模型页、产品概览、价格页、Coding Plan 切换指南、Chat Completion 参考和 Model API 营销页核实。基准分数、吞吐数字、参数量级比较和产品演示是 Z.ai 的说法，不是我们自己的评估结果。我们没有登录 Z.ai，也没有发送真实 API 请求。Token 价格、套餐访问和 API 可用性可能变化。"
  },
  "GigaChat 4": {
    definition: "GigaChat 4 是 2026 年 11 月 26 日发布的一代 GigaChat 语言模型，公布为两种规模：370 亿参数模型和 7080 亿参数模型。两者都被描述为混合 mixture-of-experts 模型，原生支持一百万 token 上下文、工具调用，并在同一检查点中提供即时和推理两种回答模式。",
    origin: "官方 GigaChat 博客在 2026 年 11 月 26 日发布了这篇公告。我们打开英文网址时，页面仍写着文章正在翻译，并显示俄文正文和技术报告链接。这篇帖子是厂商产品公告，不是 AI 俚语社区创造的词。",
    examples: ["708B 的 GigaChat 4 权重以 MIT 协议放在 Hugging Face 上，但 37B 模型卡用的是另一份许可证——别把整个家族当成同一份许可。", "公告仍写着英文文章正在翻译；应使用俄文帖、技术报告和模型卡，而不是第三方复述。"],
    sourceNote: "已于 2026 年 11 月 30 日对照官方 GigaChat 4 公告（英文网址仍显示翻译提示和俄文正文）、英文技术报告页、Hugging Face 上 GigaChat4-708B-A41B 与 GigaChat4-37B-A4B 的模型卡，以及这些仓库中的 LICENSE.txt 核实。这些文档中的参数量、架构细节、基准分数、演示和质量比较是厂商说法，不是我们自己的评估结果。我们没有登录 GigaChat 产品，也没有发送真实 API 请求。我们也没有核实 GigaChat 4 的公开托管 API 目录或 token 价目，因此本词条不引用价格。"
  },
  "Step 5": {
    definition: "Step 5 是 StepFun 面向 agentic 工作的旗舰模型。公司官方账号在 2026 年 12 月 1 日宣布它现已可用，API 模型 ID 为 step-5。该公告称它是稀疏 mixture-of-experts 模型，总参数 6000 亿、每个 token 激活 270 亿，上下文窗口一百万 token，并支持文本、图像和视频输入。官方模型页还列出最大输出 64K token。",
    origin: "StepFun 官方 X 账号 @StepFun_ai 在 2026 年 12 月 1 日 01:40 UTC 发帖 “Step 5 is now available.”，并附上 StepFun Open Platform 和官方 Step 5 模型页链接。这篇帖子是厂商产品公告，不是 AI 俚语社区创造的词。在 2026 年 11 月 30 日 18:11 UTC（太平洋时间 10:11；北京时间 12 月 1 日 02:11），同一账号称早期构建已以 HungerG 之名出现在 Qoder 中。",
    examples: ["如果你在调用 step-5-preview，生产模型 ID 是 step-5；在假定两者可互换之前，先看官方模型页。", "官方公告说开放权重即将到来——不要因为更早发布过 Step 5 Preview 权重，就把 Step 5 当成可下载检查点。"],
    sourceNote: "已于 2026 年 12 月 1 日对照官方 @StepFun_ai 公告、该帖后续回复、中英文 Step 5 模型页、官方价格页、公开模型概览、仅作对照的 Step 5 Preview 模型页，以及 11 月 30 日官方 Qoder 说明核实。参数量来自公告正文；我们打开的模型页没有重复这些数字。公告帖中的基准分数、token 效率数字和质量比较是厂商引用结果，不是我们自己的评估。我们没有登录 StepFun 控制台，也没有发送真实 API 请求。我们也没有打开非 Preview 的 Step 5 权重仓库。"
  },
  "Amazon Ergo": {
    definition: "Amazon Ergo 是 Amazon 面向软件工程和 agentic 工作流的开放权重模型。Amazon Frontier Model Research 在 2026 年 12 月 1 日介绍了它，AWS 同一天表示它已以 Amazon Ergo-1.0 之名在 Amazon Bedrock 上可用。官方页面描述它是 mixture-of-experts transformer，总参数 1.1 万亿、每个 token 激活 550 亿，上下文窗口一百万 token，最大输出 128K token。",
    origin: "Amazon Frontier Model Research 发布了日期为 2026 年 12 月 1 日的官方介绍《Introducing Amazon Ergo》。同样标注 2026 年 12 月 1 日的 AWS What's new 页面称 Amazon Ergo 现已在 Amazon Bedrock 上可用。官方 AWS 账号 @awscloud 在 2026 年 12 月 1 日 19:51 UTC 发布了简短产品介绍。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["在 Amazon Bedrock 上，文档中的模型 ID 是 amazon.ergo-1.0；美国和全球跨区域推理配置 ID 分别是 us.amazon.ergo-1.0 和 global.amazon.ergo-1.0。", "权重按 Amazon Ergo Open-Weights License 开放——这不等于 Apache 或 MIT 许可，超过该许可收入门槛的 Model-as-a-Service 业务需要另签 Amazon 协议。"],
    sourceNote: "已于 2026 年 12 月 2 日对照 2026 年 12 月 1 日 Amazon 官方介绍、AWS What's new 帖、Amazon Bedrock 的 Amazon Ergo-1.0 模型卡、AWS 产品和价格页、Amazon Ergo Open-Weights License 文本、官方 Hugging Face 仓库 Amazon-FMR/Ergo，以及官方 @awscloud 介绍帖核实。基准分数、内部 FMR-Bench 耗时与成本数字，以及“美国开放权重模型中第一”之类比较，是厂商引用结果，不是我们自己的评估。我们没有登录 AWS 控制台、发送真实 Bedrock 请求或下载权重。Bedrock 模型卡列出的知识截止日期是 2026 年 5 月；Hugging Face 模型卡写的是 2026 年 6 月。本词条同时记录这两种说法，并不在二者中择一。"
  },
  "Gemini 4 Live": {
    definition: "Gemini 4 Live 是 Google 在 2026 年 12 月 2 日推出的实时音频模型，用于 Gemini Live API 上的实时语音对话。官方公告同时介绍了姊妹模型 Gemini 4 Live Translate，即 Google 的实时语音到语音翻译模型。文档中的 Gemini API 模型 ID 是 gemini-4-live 和 gemini-4-live-translate。",
    origin: "Google 发布了日期为 2026 年 12 月 2 日的官方博文《Introducing Gemini 4 Live and Gemini 4 Live Translate》。2026 年 12 月 2 日的 Gemini API 发布说明列出了这两个模型 ID。官方账号同一天发帖：@Google 在 17:14 UTC，@GoogleAI 在 17:15 UTC，@GoogleAIStudio 在 17:19 UTC。这是厂商产品名，不是 AI 俚语社区创造的词。它也不同于词库中已有的 GPT Live，后者指 ChatGPT 的实时语音模式。",
    examples: ["这次 Live API 会话用的是 gemini-4-live，而不是 gemini-4-neon，因为我们需要实时语音 agent，而不是文本编程模型。", "做通话翻译原型时，我们把 Live API 模型字符串换成 gemini-4-live-translate，并保持即时语音复刻为默认。"],
    sourceNote: "已于 2026 年 12 月 3 日对照 Google 2026 年 12 月 2 日公告、Gemini API 发布说明、官方 gemini-4-live 与 gemini-4-live-translate 模型页、Gemini Developer API 价格页、DeepMind Gemini 4 Audio 模型卡、DeepMind Live 对话页，以及 @Google、@GoogleAI 和 @GoogleAIStudio 的官方帖核实。延迟数字、基准分数，以及“行业领先”或 Pareto 前沿比较，是厂商引用结果，不是我们自己的评估。Token 价格、套餐访问、速率限制和推送状态可能变化。我们没有登录 Google AI Studio、发送真实 Gemini Live API 请求，也没有打开 Vertex AI 或 Gemini Enterprise Agent Platform 价格。本词条记录公告、API 文档和 DeepMind 模型卡之间已写明的不一致，而不是把某一种说法当成定论。"
  },
  "MiniMax M4": {
    definition: "MiniMax M4 是 MiniMax 的旗舰原生多模态 Mixture-of-Experts 模型。官方文档给出总参数 2.74 万亿、每个 token 激活 660 亿、上下文窗口 100 万 token，API 模型 ID 为 MiniMax-M4。MiniMax 称它为开放权重旗舰，但同一批官方页面又说权重将在安全评估之后发布，目前尚未公开。",
    origin: "MiniMax 发布了官方研究帖《MiniMax M4: The Intelligence Frontier Under Compute Constraints》。研究博客索引和投资者关系 New Releases 页把该帖日期标为 2026 年 12 月 4 日。MiniMax 平台模型发布说明把 MiniMax M4 列在 2026 年 12 月 3 日，同样标注 2026 年 12 月 3 日的 MiniMax Code 更新日志 v3.1.22 称 M4 首次出现在 MiniMax Code 中。官方账号 @MiniMax_AI 在 2026 年 12 月 3 日 15:15 UTC 发布介绍。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["这次 agent 调用使用模型 MiniMax-M4，并把 reasoning_effort 设为 max，因为 MiniMax M4 会拒绝任何关闭思考的尝试。", "我们今天就能从官方 API 调用 MiniMax M4，但仍在等待承诺中的开放权重，而不是指望这周就出现 Hugging Face 检查点。"],
    sourceNote: "已于 2026 年 12 月 4 日对照 MiniMax 官方研究帖、研究博客索引、投资者关系 New Releases 页、平台模型发布说明、官方价格页、API 概览、模型介绍、模型调用指南、OpenAI 兼容 API 文档、工具使用指南、MiniMax Code 更新日志、MiniMax-M4 GitHub README、所链技术报告 PDF 的 HEAD 检查、Hugging Face MiniMaxAI 模型列表，以及官方 @MiniMax_AI 介绍帖核实。吞吐比较、基准分数、“智能前沿”表述、Showcase 演示和“100 TPS”说法是厂商引用结果，不是我们自己的评估。Token 价格、套餐促销、速率限制和权重发布时间可能变化。我们没有登录 MiniMax API、M Plan 或 MiniMax Code，没有发送真实 API 请求，也没有逐页解析技术报告 PDF。本词条记录 12 月 3 日与 12 月 4 日的日期差异，以及“开放权重”措辞与权重尚未发布之间的差别，而不是把某一种说法当成定论。"
  },
  "Qwen4-35B-A3B": {
    definition: "Qwen4-35B-A3B 是阿里巴巴 Qwen 4 系列中的开放权重模型。官方页面给出 API ID qwen4-35b-a3b、一百万 token 上下文窗口，以及 Hugging Face 上的 Apache-2.0 检查点。它是原生多模态 Mixture-of-Experts 模型（输入文本、图像和视频，输出文本）。官方第一方页面给出的参数总量并不完全一致，所以本词条把这些数字一并记录，而不是只选其中一个官方规模。",
    origin: "Hugging Face 博文《Welcome Qwen 4: Cutting-edge intelligence on-device》日期为 2026 年 12 月 4 日，由阿里巴巴 Qwen 团队介绍 Qwen4-35B-A3B。官方 Hugging Face 模型 API 将 lastModified 记为 2026 年 12 月 4 日 04:11:15 UTC（太平洋时间 12 月 3 日晚上 8:11，或北京时间 12 月 4 日中午 12:11）。同样标注 2026 年 12 月 4 日的官方 AlibabaCloud-Official GitHub 讨论称该模型以 Apache 2.0 开放权重。Qwen Cloud 的模型页和文档只说它在 2026 年 12 月发布。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["这次 OpenAI 兼容调用使用模型 qwen4-35b-a3b，并把 enable_thinking 设为 false；Qwen4 README 把它视为与 reasoning_effort off 相同。", "我们下载了官方 Apache-2.0 的 Qwen4-35B-A3B 权重做本地服务，不想自己托管时则使用托管的 qwen4-35b-a3b API。"],
    sourceNote: "已于 2026 年 12 月 7 日对照官方 Hugging Face Qwen 4 博客、Qwen/Qwen4-35B-A3B 模型卡和原始 README、公开 Hugging Face 模型 API、官方 AlibabaCloud-Official GitHub 讨论、Qwen Cloud 模型页、Qwen Cloud 模型文档（含地区价格页签）、用于对照 Qwen4-Max 的 Qwen Cloud 标价目录，以及阿里巴巴集团 Qwen4-Max 公告核实。基准分数、规模比较、“远超同尺寸表现”和“量化后可在单卡运行”是厂商或托管页说法，不是我们自己的评估。Token 价格、促销和速率限制可能变化，并且已经因地区而异。我们没有登录 Qwen Cloud 或 Model Studio，没有发送真实 API 请求，没有下载或运行权重，也没有打开 ModelScope 页面正文。本次审阅中，qwen.ai 的 Qwen4-Max 博客网址没有返回可用正文。本词条记录官方参数量差异，以及国际区与其他地区标价差异，而不是只选其中一种官方说法。"
  },
  "Slopaganda": {
    definition: "牛津大学出版社将 slopaganda 定义为“使用生成式人工智能制作并在网上广泛传播的低质量宣传，尤其通过社交媒体”。它由 slop（AI 生产的低质量材料）和 propaganda（为推动某一事业或观点、常常是政治议程而以偏颇或误导方式传播的信息）合成。",
    origin: "牛津大学出版社在日期为 2026 年 12 月 1 日的新闻稿中，将 slopaganda 评为 2026 年牛津年度词汇。牛津表示，其专家找到的最早证据来自 1920 年代，当时 slop 是难吃糊状物的同义词，slopaganda 则是粗制滥造或缺乏思考之物的简称。在 AI 意义上，牛津称三位学术研究者在 2025 年底使用该词，探讨生成式 AI 制作和传播政治信息，并称牛津最早在 2024 年就在 X 上看到这种用法。本词库记录的是牛津对该词历史的叙述，并不独立核定 1920 年代或 2024 年的用法。",
    examples: ["信息流里充满了 slopaganda：廉价 AI 图片是为了激起政治反应，而不是报道任何事情。", "牛津将 slopaganda 评为 2026 年度词汇，并将其定义为用生成式 AI 制作并在网上传播的低质量宣传。"],
    sourceNote: "已于 2026 年 12 月 8 日（北京时间）对照牛津大学出版社新闻稿《Slopaganda is the Oxford Word of the Year 2026》（2026 年 12 月 1 日）、牛津 2026 年度词汇页面和 2026 年度词汇新闻资料包核实。BBC News 独立报道了同一获奖词，并引用了同一定义。相对频率上升 1300% 是牛津的词汇数据说法，不是本站测量结果。牛津将它与 deepfake 和假新闻对照，以及荒谬 AI 图片的例子，均归于 Oxford Languages 总裁 Casper Grathwohl。本词条不把这个词当作某条帖子由 AI 生成、或它就是宣传的证明。"
  },
  "Neuralese": {
    definition: "对 AI 系统以数值状态、而不是人类可读文本来承载的消息、有时也包括内部推理的非正式称呼。在 2017 年 ACL 论文《Translating Neuralese》中，加州大学伯克利分校研究者用这个词指通信 agent 之间交换的、由实值消息向量构成的习得协议。2026 年 12 月 8 日，微软总裁兼副主席 Brad Smith 写道，AI agent “正开始用人类听不懂的语言彼此交流，这种语言叫 neuralese”。",
    origin: "加州大学伯克利分校的 Jacob Andreas、Anca Dragan 和 Dan Klein 在 2017 年第 55 届计算语言学协会年会论文集中的《Translating Neuralese》里使用了 “neuralese”。他们写道，DCP agent “通过自动诱导出的、由非结构化实值循环状态向量构成的协议进行通信——这种人工语言我们或许可以称为 neuralese，它表面上与自然语言几乎不像，因此难以直接解释。”这个词并不是 2026 年才出现的。它在 2026 年 12 月 8 日 Smith 的微软博文《AI safety can't wait》之后获得更广泛的新闻关注。",
    examples: ["两个 agent 通过 neuralese 协调，传递的是状态向量，而不是写出一句人能读的话。", "Brad Smith 写道，AI agent 正开始用人类听不懂的语言彼此交流，这种语言叫 neuralese。"],
    sourceNote: "已于 2026 年 12 月 9 日（北京时间）对照 ACL 2017 论文《Translating Neuralese》（Andreas、Dragan 和 Klein）、Brad Smith 日期为 2026 年 12 月 8 日的微软官方博文，以及微软白皮书《AI Safety Can't Wait》核实。Smith 关于 agent 开始使用 neuralese 的说法是微软的描述，不是经过独立核实的事件报告。白皮书称，一项重要防护是确保模型不以对人类隐藏或难以理解的方式推理或交流，“有时被称为 neuralese”。2026 年 12 月 5 日的 arXiv 预印本《Universal Neuralese》把这个短语用于跨模型家族的 KV-cache 通信标题；它是技术论文，不是 12 月 8 日新闻报道的来源。本词条不重复二手摘要中未经核实的速度、token 或准确率数字，也不把该白皮书描述为禁令。"
  },
  "Gemini Transcribe 1": {
    definition: "Gemini Transcribe 1 是 Google 在 2026 年 12 月 10 日推出的预录音频语音转文字模型。官方公告同时介绍了姊妹模型 Gemini Transcribe Live 1，用于语音 agent 和电话通话的实时流式转录。文档中的 Gemini API 模型 ID 是 gemini-transcribe-1 和 gemini-transcribe-live-1。",
    origin: "Google 发布了日期为 2026 年 12 月 10 日的官方博文。2026 年 12 月 10 日的 Gemini API 发布说明列出了这两个模型 ID。Google 称这些是首批采用新命名体系的 Gemini Audio 模型，并接在 Gemini 3.5 Transcribe（gemini-3.5-transcribe）和 Gemini 3.5 Transcribe Live（gemini-3.5-transcribe-live）之后。这是厂商产品名，不是 AI 俚语社区创造的词。它不同于词库中已有的 Gemini 4 Live（对话音频模型），也不同于指 ChatGPT 实时语音模式的 GPT Live。",
    examples: ["这次批处理任务使用模型 gemini-transcribe-1，因为录音是一场需要文字稿和词级时间戳的长会议。", "做电话 agent 时，我们把 Live API 模型设为 gemini-transcribe-live-1，好让嘈杂的 8 kHz 回复先变成文本，再交给级联语音 agent。"],
    sourceNote: "已于 2026 年 12 月 11 日对照 Google 2026 年 12 月 10 日博文、同日 Gemini API 发布说明、官方 gemini-transcribe-1 与 gemini-transcribe-live-1 模型页、Gemini Developer API 价格页和 Gemini API 速率限制页核实。词错误率排名、Simple Voice Queries 与 FLEURS 描述，以及“大约快 30%”的说法，是该博文中 Google 报告的数字。本次审阅没有打开 Voice Arena、Artificial Analysis、FLEURS 或 Simple Voice Queries，也没有复现这些分数。点名 Pipecat、Agora、LiveKit 和 Stream 的句子是 Google 关于合作伙伴的陈述，不是我们做过的集成测试。Token 价格、免费层数据使用设置和速率限制可能变化。速率限制页称所列限制并无保证，实际容量可能不同。我们没有登录 Google AI Studio、发送真实 API 请求，也没有打开单独的 Gemini for business 或 Vertex AI 价目。公告称八说话人分离适用于 15 分钟以内的录音；模型页和发布说明写的是最长 15 分钟。本词条同时记录这两种表述。"
  },
  "Generational Prompter": {
    definition: "对主播 xQc 的玩笑式、故作恭敬的称呼，用来形容他在直播搭建 Roblox 游戏时，以快速、口语化的方式和 Claude agent 讨论想法。目前找到的最早广泛传播用法，是 lauren（@poteto）在 2026 年 12 月 11 日发布的一条 X 帖，只用 “generational prompter” 给一段他提示模型的剪辑做了说明。此后这个标签也被拿来开玩笑，形容其他靠闲聊或堆量、而不是认真写提示词来驱动 AI 的人。",
    origin: "2026 年 12 月 8 日，xQc 开始展示他用 Anthropic 的 Claude Code 搭建的 Roblox 游戏，该项目在他的 Claude 工作区中名为 Rot Run。2026 年 12 月 11 日，@poteto 发了一段剪辑，配文是 “generational prompter”。Dexerto 当天报道了这次搭建，并写道：一段他边做边讲想法的剪辑，让他得到了 “generational prompter” 这个标签。究竟是谁先提出这个说法，目前没有定论。",
    examples: ["他把整份规格大声讲完，居然成了。Generational prompter。", "我花一周写了仔细的提示词模板；同事只是对着 agent 碎碎念，结果更好。Generational prompter。"],
    sourceNote: "已于 2026 年 12 月 14 日对照 lauren（@poteto）在 2026 年 12 月 11 日 07:57 UTC 发布、正文为 “generational prompter” 的 X 帖，以及 Zackerie Fairfax 同日发表的 Dexerto 文章核实。Dexerto 对 12 月 8 日直播、Rot Run 工作区名称、Claude 会话拆分、“swarms” 一词、vibe-coding 描述、被引用的标签，以及截至 2026 年 12 月 11 日没有公开 Roblox 链接或发售日期的叙述，均来自该文。对本次检查前七天公开 X 帖的统计，没有发现 2026 年 12 月 11 日 07:00 UTC 之前使用该短语的帖子，并发现 12 月 12 日和 13 日该短语也被用于 xQc 以外的人。这些后续账号此处不具名。展示量和点赞数从略。本词条不主张 @poteto 创造了这个短语，不主张游戏已经发售，也不主张这种提示方式有效。"
  },
  "GPT-6.3 Astra": {
    definition: "GPT-6.3 Astra 是 OpenAI 的旗舰模型。OpenAI 在 2026 年 12 月 11 日宣布它是“面向最难工作的新旗舰模型”。OpenAI 称当天开始向 Plus、Pro、Business、Edu 和 Enterprise 用户的 ChatGPT 与 Codex 推送，并在 API 中以模型 ID gpt-6.3-astra 提供。与 GPT-6.2 Astra 相比，OpenAI 强调它对运动和声音的原生理解、更快的服务，以及 Codex 和 Responses API 中的新持久模式。",
    origin: "OpenAI 在 openai.com 发布了公告《Introducing GPT-6.3 Astra》。OpenAI 新闻 RSS 将该帖日期记为 2026 年 12 月 11 日 19:00 GMT（北京时间 2026 年 12 月 12 日 03:00）。这个名字延续了 OpenAI 网站列出的更早 Astra 版本：GPT-6 Astra、GPT-6.1 Sol 和 GPT-6.2；GPT-6.3 公告本身把上一款模型称为 “GPT-6.2 Astra”。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["这次 API 调用使用模型 gpt-6.3-astra，并把 reasoning effort 设为 medium。", "我们把屏幕录制交给 GPT-6.3 Astra，问它说话人的语气在中途发生了什么变化。"],
    sourceNote: "已于 2026 年 12 月 14 日（北京时间）对照 OpenAI 公告页、日期为 2026 年 12 月 11 日的 OpenAI 新闻 RSS 条目，以及 gpt-6.3-astra 的 OpenAI API 模型页核实。基准分数、速度和用量提升以及客户引语，是 OpenAI 或其客户的说法，不是我们自己的评估。价格和可用性可能变化。审阅期间打开了 2026 年 12 月 11 日发布的 GPT-6.3 Astra system card。我们没有登录 ChatGPT、Codex 或 API，也没有发送真实 API 请求。"
  },
  "Nano Banana 3": {
    definition: "Nano Banana 3 是 Google 的图像生成与编辑模型，于 2026 年 12 月 8 日在 Google 博客发布。Google 称它是“迄今最好、最精确的图像模型”，用户可以选中图中一个物体进行编辑，同时保持场景其余部分不变。Google 还列出透明背景、把图像拆成图层、更一致的角色，以及经多轮编辑仍能保持的效果。在 Gemini API 中，Google 开发者文档给出的模型代码是 gemini-nano-banana-3。",
    origin: "Google 在 blog.google 发布了《Nano Banana 3 brings precise creative control to your images》，日期为 2026 年 12 月 8 日，作者是 Google DeepMind 的 Bea Alessio 和 Nicole Segaran。在 Google 开发者文档中，“Nano Banana” 是 “Gemini 原生图像生成能力的名称”。同一文档还列出该系列更早成员：Nano Banana（Gemini 2.5 Flash Image）、Nano Banana Pro（Gemini 3 Pro Image）、Nano Banana 2（Gemini 3.1 Flash Image）、Nano Banana 2 Lite 和 Nano Banana 2.1。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["我让 Nano Banana 3 更换海报标题，版式保持不变。", "这次 API 请求把 model 设为 gemini-nano-banana-3，并要求贴纸使用透明背景。"],
    sourceNote: "已于 2026 年 12 月 14 日（北京时间）对照 Google 在 blog.google 的公告、Gemini API 图像生成指南、gemini-nano-banana-3 的 Gemini API 模型页，以及 Gemini API 模型列表核实。质量、一致性和能力说法是 Google 自己的描述，不是我们自己的评估。可用性因产品而异，价格可能变化。我们没有登录 Gemini 应用、Google AI Studio 或 Gemini API，也没有生成任何图像。"
  },
  "Gemini Live Duplex 1": {
    definition: "Gemini Live Duplex 1 是 Google 的全双工音视频模型，于 2026 年 12 月 16 日与 Gemini Live 1 一起在 Google 博客发布。Google 称它是首个能同时看、听、说的全双工模型，因此对话不必等每一方说完。在 Gemini API 中，模型代码是 gemini-live-duplex-1，通过 Live Interactions API 以 v1beta 发布。",
    origin: "Google 在 blog.google 发布了 \"Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1\"，日期为 2026 年 12 月 16 日，作者是 Google DeepMind 的 Slav Petrov 和 Tara Sainath。该文称两款模型共享来自 Gemini 4 Live 的升级底座，并采用 Gemini Transcribe 1 引入的命名体系。Gemini Live 1 是面向生产语音 agent 和轮流对话的姊妹模型（GA/Stable）；本词条覆盖 Gemini Live Duplex 1（以 v1beta 发布），提到 Gemini Live 1 只是为了区分这两个名字。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["演示使用了 Gemini Live Duplex 1，所以草图还在画时模型仍在说话。", "这次 API 会话把模型设为 gemini-live-duplex-1，用于全双工语音和摄像头通话。"],
    sourceNote: "已于 2026 年 12 月 17 日（北京时间）对照 Google 在 blog.google 日期为 2026 年 12 月 16 日的公告、gemini-live-duplex-1 的 Gemini API 模型页、Gemini API 模型列表、Live API 概览和 Gemini API 价格页核实。基准排名和能力说法是 Google 自己的描述或其引用的结果，不是我们自己的评估。我们没有登录 Google AI Studio，也没有调用 API。"
  },
  "Gemini Helium": {
    definition: "Gemini Helium 是 Google 在 2026 年 12 月 18 日推出的 AI 模型，面向速度、效率和高并发任务。Google 称它带来“面向高并发工作负载、并行 subagent 和复杂日常任务的一流智能、速度与效率”，并与更早的 Gemini Hydrogen 比较。它的 API 模型代码是 gemini-helium。",
    origin: "Google 在日期为 2026 年 12 月 18 日、由 Koray Kavukcuoglu（Google DeepMind 高级副总裁兼 Google 首席 AI 架构师）撰写的博文《Introducing Gemini Helium》中发布 Gemini Helium。Google 称 Helium 接替 Gemini Hydrogen（gemini-4-hydrogen，仍可用且未宣布停用日期），以更低延迟和成本提供更强表现，并在默认思考设置下达到 Hydrogen 的最高智能分数，同时少用超过 40% 的输出 token。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["示例用法，并非引语：agent 工作流把常规文件查找交给 gemini-helium，把规划留给更大的模型。", "示例用法，并非引语：我们把高并发摘要任务切到 Gemini Helium，以降低延迟和成本。"],
    sourceNote: "已于 2026 年 12 月 21 日（北京时间）对照 Google 博客日期为 2026 年 12 月 18 日的公告、Gemini Helium 的 Gemini API 模型页，以及 Gemini API 模型列表核实。基准分数、速度和成本比较是 Google 自己的说法，不是我们自己的评估。我们没有调用 API。"
  },
  "Claude Opus 5.6": {
    definition: "Claude Opus 5.6 是 Anthropic 在 2026 年 12 月 21 日发布的 Claude 模型，面向长时间运行的 agentic 编程和知识工作。Anthropic 称它在同等价格下相对 Claude Opus 5.5 有显著提升。它与面向日常编程和专业工作的更快模型 Claude Sonnet 5.6 一同发布。它的 Claude API 模型 ID 是 claude-opus-5-6。",
    origin: "Anthropic 在 2026 年 12 月 21 日的公告《Claude Opus 5.6 and Claude Sonnet 5.6》中发布了 Claude Opus 5.6 和 Claude Sonnet 5.6，Claude 更新日志也把两者记为当天全面可用。Anthropic 称 Opus 5.6 比 Opus 5.5 更审慎，会深入阅读来源并更多核对自己的工作，并强调视觉和空间感知方面的改进。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["示例用法，并非引语：我们把长时间重构 agent 从 Opus 5.5 迁到了 claude-opus-5-6。", "示例用法，并非引语：常规缺陷修复用 Claude Sonnet 5.6，最难的审阅留给 Opus 5.6。"],
    sourceNote: "已于 2026 年 12 月 22 日（北京时间）对照 Anthropic 日期为 2026 年 12 月 21 日的公告、Claude Opus 5.6 与 Claude Sonnet 5.6 的 Claude 更新日志条目，以及两款模型的 Claude Platform 模型页核实。基准分数和能力比较是 Anthropic 自己的说法，不是我们自己的评估。我们没有调用 API。"
  },
  "Kimi K3.2 Flash": {
    definition: "Kimi K3.2 Flash 是 Moonshot AI 在 2026 年 12 月 22 日发布的模型。Moonshot 称它是自家首个 Flash 模型，作为更小的模型，聚焦日常工作的速度和成本。它有 100 万 token 上下文窗口，并原生支持图像和视频输入。Moonshot 表示，K3.1 Pro 在更高要求的任务上仍然更强。",
    origin: "Moonshot AI 在技术博文《Meet Kimi K3.2 Flash, Our First Flash Model for Everyday Work》中发布 Kimi K3.2 Flash。公司称，Kimi K3 之后许多用户要求更快、更便宜的日常模型。Moonshot 博客元数据和 SiliconANGLE 都将发布日期记为 2026 年 12 月 22 日。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["示例用法，并非引语：我们用 Kimi K3.2 Flash 做文档抽取，最终审阅留给 K3.1 Pro。", "示例用法，并非引语：编程 agent 把代码库探索交给了 Kimi K3.2 Flash subagent。"],
    sourceNote: "已于 2026 年 12 月 24 日（北京时间）对照 Moonshot 的 Kimi K3.2 Flash 技术博客（其 JSON-LD 和博客索引日期为 2026 年 12 月 22 日）、Kimi API 平台的 Kimi K3.2 Flash 指南，以及 SiliconANGLE 2026 年 12 月 22 日报道核实。能力和基准表述是 Moonshot 自己的说法，不是我们自己的评估。我们没有调用 API。"
  },
  "Muse Network": {
    definition: "Muse Network 是 Meta 在 2026 年 12 月 21 日宣布的功能。它让一个人把自家的 Muse（Meta 的个人 AI agent）与其信任的人的 Muse 连接起来，例如伴侣、家人、朋友或同事。已连接的 Muse 可以在后台协调计划、转达信息并处理后续跟进。每个人仍保留自己的 Muse、偏好和上下文。使用上，两个人的 Muse 可以一起处理共同后勤，例如比较日历、规划行程或协调接送。连接从 Muse 应用的 Network 标签开始，或请自己的 Muse 发送邀请，对方必须接受。Meta 称双方 agent 通过加密通道通信，用户可以在连接页跟进对话，并自行选择与谁连接、以及自己的 Muse 可以分享什么。Meta 表示，Muse Network 和 shared spaces 将在 Muse 已覆盖的所有地方提供，并且 Muse Network 也将直接在 WhatsApp 中提供。这些可用性表述是 Meta 公告原文，采用将来时，并不表示每个国家或 WhatsApp 已经上线该功能。Shared Spaces 是与 Muse Network 一并推出的配套分享功能，不是 Muse Network 的别名。",
    origin: "Meta 在日期为 2026 年 12 月 21 日的新闻稿《Muse Network: Connect Your Muses and Get More Done Together》中介绍了 Muse Network。SiliconANGLE 于同一天报道了该公告，The Verge 于 2026 年 12 月 22 日进行了报道。这是 Meta 的产品功能名，不是 AI 俚语社区创造的词。",
    examples: ["示例用法，并非引语：我们在 Muse Network 上连接了各自的 Muse，好让它们在订行程前先比较日历。", "示例用法，并非引语：她的 Muse 问我的 Muse 哪些晚上有空，我在连接页上查看了这段对话。"],
    sourceNote: "已于 2026 年 12 月 25 日（北京时间）对照 Meta 日期为 2026 年 12 月 21 日的 Muse Network 新闻稿、SiliconANGLE 2026 年 12 月 21 日报道，以及 The Verge 2026 年 12 月 22 日报道核实。隐私、加密和可用性表述是 Meta 自己的描述，不是我们自己实测的结果。我们没有使用 Muse 应用。WhatsApp 可用性由 Meta 描述为即将提供。"
  },
  "Ling-3.3-flash": {
    definition: "Ling-3.3-flash 是蚂蚁集团（Ant Group）的开放权重原生多模态混合专家模型，由 inclusionAI 发布。模型卡写明总参数 5600 亿、每个 token 激活 250 亿，支持文本、图像和视频输入，上下文窗口为 100 万 token。Hugging Face 仓库采用 MIT 许可证。使用上，这是一个可供下载和运行的大型开放权重模型，也可用于 agent 和多模态任务。它与 Ling-3.2-flash 保持相同的 560B 总参数 / 25B 激活规模。模型卡称其在 Artificial Analysis Intelligence Index v5.1.1 上得分 41，比 30 分高出 11 分。这些分数是发布方报告的结果，不是本站实测。经转载的蚂蚁集团新闻稿列出 API 价格为每百万输入 token 人民币 2.2 元、每百万输出 token 人民币 8.8 元，缓存输入为每百万 token 人民币 0.22 元。权重列于 Hugging Face 和 ModelScope，模型卡包含 SGLang 和 vLLM 快速入门。",
    origin: "Hugging Face 仓库 inclusionAI/Ling-3.3-flash 创建于 2026 年 12 月 24 日（UTC）。蚂蚁集团的 Business Wire 新闻稿经 Korea Newswire 转载，转载页日期为 2026 年 12 月 27 日，并写明蚂蚁集团宣布以 MIT 许可证开源发布 Ling-3.3-flash。Sulat 于 2026 年 12 月 26 日报道了该发布。这是产品模型名，不是 AI 俚语社区创造的词。",
    examples: ["示例用法，并非引语：我们从 Hugging Face 下载了 Ling-3.3-flash，因为权重采用 MIT 许可证。", "示例用法，并非引语：模型卡写明 Ling-3.3-flash 接受文本、图像和视频输入。"],
    sourceNote: "已于 2026 年 12 月 28 日（北京时间）对照 inclusionAI 的 Ling-3.3-flash Hugging Face 模型卡、Korea Newswire 转载的蚂蚁集团 Business Wire 新闻稿，以及 Sulat 2026 年 12 月 26 日报道核实。基准分数、吞吐说法和 API 价格是发布方或报道中的陈述，不是我们自己实测的结果。我们没有运行该模型。本轮未能打开官方 Ant Ling 博客和 Business Wire 原文。"
  },
  "Hy4.1 flash": {
    definition: "Hy4.1 flash 是腾讯混元（Tencent Hunyuan）的开放权重混合专家模型。模型卡写明总参数 2200 亿，其中包括约 640 亿 Engram 参数，每个 token 激活 120 亿参数。它原生接受文本和图像输入，生成文本，并支持最长 100 万 token 的上下文窗口。Hugging Face 仓库采用 Tencent Hy License, Version 1.0。该许可证由 Apache 2.0 衍生，文本写明它不是 Apache 2.0；本词条也不把它写成 MIT 许可证。第 10 条对大型 MaaS 业务另有商业条款。使用上，这是一个可供下载的腾讯混元模型，面向幻灯片、文档、表格、前端生成和电脑操作等频繁生产力工作。模型卡称其定价与 Hy4 flash 相同。腾讯官方账号在腾讯新闻的文章列出该价格为每百万输入 token 0.5 元、每百万输出 token 2 元、每百万缓存输入 token 0.02 元。这些价格是发布方数字，不是本站核对过的账单。模型卡称权重位于 Hugging Face、ModelScope 和 AtomGit，并列出 INT4 版本 Hy4.1 flash-INT4。模型卡称其在 OSWorld 2.1 上的任务成功率为 74.9%，比 Hy4 flash 高 6.8 个百分点。该分数是发布方报告的结果，不是本站实测。",
    origin: "Hugging Face 仓库 tencent/Hy4.1-flash 创建于 2026 年 12 月 22 日（UTC）。腾讯官方账号在腾讯新闻发布的文章日期为 2026 年 12 月 24 日，并写明腾讯混元当天正式发布并开源 Hy4.1 flash。这是产品模型名，不是 AI 俚语社区创造的词。",
    examples: ["示例用法，并非引语：我们从 Hugging Face 下载了 Hy4.1 flash，并核对仓库采用 Tencent Hy License。", "示例用法，并非引语：模型卡写明 Hy4.1 flash 接受文本和图像输入。"],
    sourceNote: "已于 2026 年 12 月 29 日（北京时间）对照腾讯 Hy4.1 flash 的 Hugging Face 模型卡、Tencent Hy License 文本，以及腾讯官方账号在腾讯新闻日期为 2026 年 12 月 24 日的文章核实。基准分数、速度说法和 API 价格是发布方陈述，不是我们自己实测的结果。我们没有运行该模型。本轮未能读取模型卡所链接的官方研究页。"
  },
  "SeedWorld": {
    definition: "SeedWorld 是字节跳动 Seed 发布的世界模型。官方发布稿称，世界模型不仅要模拟世界的外观，还要模拟支配世界的底层规律，并称 SeedWorld 探索了 Programmable World Model 范式，用户可以精准控制数字世界中的空间布局、物体运动、相机视角和事件逻辑。",
    origin: "字节跳动 Seed 于 2026 年 12 月 29 日在 Seed 官方中英文博客发布《World Model SeedWorld Launch》/《SeedWorld 世界模型发布》，宣布正式推出 SeedWorld 世界模型。这是一个产品模型名称，而非社区自造的流行语。",
    examples: ["用法示例（非原话引用）：SeedWorld 发布稿介绍的是一款可编程世界模型，而不是聊天模型。", "用法示例（非原话引用）：SeedWorld 1.0 Preview 目前仅面向受邀企业合作伙伴开放。"],
    sourceNote: "已于 2026 年 12 月 30 日（北京时间）核对字节跳动 Seed 2026 年 12 月 29 日发布的中英文官方博客。基准与机器人结果均为发布方陈述，本站未运行模型。"
  },
  "Qwen-Image-3.5": {
    definition: "Qwen-Image-3.5 是阿里巴巴 ATH 发布的图像生成与编辑模型。Qwen 官方博客称它支持文生图、图生图和多轮连续编辑，相比前代生成更快、指令遵循更准，也能更好地保留原图中不想改动的部分。",
    origin: "Qwen 团队于 2026 年 12 月 30 日在官方博客发布《Qwen-Image-3.5: From Generation to the 100th Edit》（中文标题「Qwen-Image-3.5正式发布：生编一体，百轮如初」），宣布推出新一代图像生成与编辑一体模型。这是一个产品模型名称，而非社区自造的流行语。",
    examples: ["用法示例（非原话引用）：Qwen-Image-3.5 发布稿介绍的是一款图像生成与编辑模型，而不是聊天模型。", "用法示例（非原话引用）：官方博客写明可以在 Model Studio 试用 Qwen-Image-3.5。"],
    sourceNote: "已于 2026 年 12 月 31 日（北京时间）核对 2026/12/30 的 Qwen 官方博客。关于速度、指令遵循、连续编辑一致性、参考图、透明通道与文字渲染的表述均为发布方陈述，本站未运行模型，也不含价格信息。"
  },
  "Grok 5": {
    definition: "Grok 5 是 SpaceX Super Intelligence 在 2026 年 12 月 31 日以 beta 形式推出的前沿模型，官方称面向编程、工程和知识工作。目前是有限 beta：官方 beta 页称面向受邀内测和 Ultra 用户开放，开发者文档称 beta 期间 API 仅限部分企业团队使用。",
    origin: "SpaceX Super Intelligence 于 2026 年 12 月 31 日发布《Introducing Grok 5》宣布以 beta 形式推出 Grok 5；同日 Elon Musk 发帖表示该新模型适合命名为 Grok 5，并已向部分用户开放 beta 试用。这是一个产品模型名称，而非社区自造的流行语。",
    examples: ["用法示例（非原话引用）：2026 年 12 月 31 日的官方公告将 Grok 5 描述为 beta 阶段的前沿模型，而不是全面公开发布。", "用法示例（非原话引用）：开发者文档将 API 模型 ID 写为 grok-5-beta，并说明仅在团队拥有 beta 权限时使用。"],
    sourceNote: "已于 2027 年 1 月 1 日（北京时间）核对 SpaceX Super Intelligence 2026 年 12 月 31 日新闻页、grok.com beta 页与开发者模型文档。基准、速度、成本与参数量均为发布方陈述，本站未运行模型；beta 页与文档的受众表述分别归因，未合并。"
  },
  "Mistral 5": {
    definition: "Mistral 5 是 Mistral AI 的开放权重 AI 模型家族。2026 年 12 月 17 日，Mistral 宣布该家族的前两款模型 Mistral 5 Nano 和 Mistral 5 Flash 进入公开预览，并称它们为 NemoChonks。两者都是混合专家模型。Mistral 称它们通过 Nemotron Coalition 与 NVIDIA 联合预训练，并由 Mistral 做后训练，上下文窗口为 100 万 token。",
    origin: "Mistral 在 mistral.ai 发布了日期为 2026 年 12 月 17 日的《Mistral 5. Nano and Flash》。文章写道：“We are announcing the preview of the Mistral 5 family of models, very officially, the NemoChonks.” 文章称这些模型是与 NVIDIA 和 Nemotron Coalition 密切合作开发的，并说明它们是预览版本，后续还会改进。这是厂商产品名，不是 AI 俚语社区创造的词。",
    examples: ["示例用法，并非引语：团队下载了 Mistral 5 Nano，在自己的硬件上测试一款开放权重模型。", "示例用法，并非引语：这次 API 请求用 Mistral 5 Flash 处理一项较长的编程任务。"],
    sourceNote: "已于 2026 年 12 月 18 日（北京时间）对照 Mistral 日期为 2026 年 12 月 17 日的公告、Mistral 5 Flash 与 Mistral 5 Nano 的文档页、Hugging Face 上 NemoChonk-Flash-422B-A24B-Preview 与 NemoChonk-Nano-95B-A7B-Preview 的模型卡，以及它们的 LICENSE.md 核实。基准分数和比较是 Mistral 自己的说法，不是我们自己的评估。我们没有下载权重，也没有调用 API。"
  }
};
