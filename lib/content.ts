// Public-facing content. Provenance and status qualifications: docs/CONTENT_SOURCES.md.
export const profile = {
  name: 'Shine Yuan', chineseName: '张晰元', location: 'Hangzhou, China',
  email: 'mail_Xiyuan_Zhang@126.com', qq: '3438036864',
  description: '浙江大学伊利诺伊大学厄巴纳香槟校区联合学院（ZJU‑UIUC Institute）博士生。毕业于电子科技大学，获校级最高荣誉「成电杰出学生」提名。创立电子科技大学交叉学科协会。',
};
export const navigation = [
  { id: 'about', label: 'About', zh: '关于' },
  { id: 'research', label: 'Research', zh: '研究' },
  { id: 'community', label: 'Community', zh: '开源社区' },
  { id: 'making', label: 'Products', zh: '自媒体与产品' },
  { id: 'beyond', label: 'Interests', zh: '兴趣爱好' },
  { id: 'contact', label: 'Contact', zh: '联系' },
];
type Paper = {
  id: string;
  title: string;
  titleEn: string;
  venue: string;
  status: 'Under review' | 'Accepted' | 'Published';
  topic: string;
  topicEn: string;
  authorship?: string;
  authorshipEn?: string;
  summary: string;
  summaryEn: string;
  pdf?: string;
};

export const papers: Paper[] = [
  {
    id: 'mem-sonar',
    title: 'Mem-Sonar：基于交替强化学习的自组织与自导航记忆',
    titleEn: 'Mem-Sonar: Self-Organizing and Self-Navigating Memory via Alternating Reinforcement Learning',
    venue: 'ICLR 2027',
    status: 'Accepted',
    topic: '智能体记忆',
    topicEn: 'Agent memory',
    pdf: 'https://openreview.net/pdf?id=xtqWywawQ6',
    summary: 'Mem-Sonar 让同一个大语言模型学习如何组织和检索长期记忆。模型先按语义路径把事实组织成一棵记忆树，回答问题时再沿路径查找证据。通过多轮交替强化学习，模型根据检索结果调整树的结构，再用更新后的记忆树训练检索策略。',
    summaryEn: 'Mem-Sonar trains a single language model to organize and retrieve long-term memories. The model groups facts into a tree using semantic paths, then follows those paths to find evidence for a question. Alternating reinforcement learning uses retrieval feedback to refine the tree and the updated tree to train the model’s navigation strategy.',
  },
  {
    id: 'brainmatch',
    title: 'BrainMATCH：实现跨队列与扫描协议的高数据效率脑 MRI 图谱迁移',
    titleEn: 'BrainMATCH enables data-efficient transfer of brain MRI atlases across cohorts and protocols',
    venue: 'Nature Communications',
    status: 'Under review',
    topic: '医学影像',
    topicEn: 'Medical AI',
    authorship: '共同第一作者',
    authorshipEn: 'Co-first author',
    summary: '仅用少量带标注的参考脑 MRI，通过解剖表征学习、跨个体匹配与图谱特定解码，将新图谱迁移到目标扫描。在五个队列、八种图谱协议的少样本评估中优于配准传播和三维分割基线，并在未见中心保持泛化性能。',
    summaryEn: 'Transfers atlas definitions to new brain MRI scans from a few annotated references through anatomical representation learning, cross-subject matching and atlas-specific decoding. Outperforms registration-based label propagation and 3D segmentation baselines in few-shot evaluations across five cohorts and eight atlas protocols, with generalization to an unseen center.',
  },
  {
    id: 'neuroimaging',
    title: '基于视觉基础模型的多图谱神经影像统一少样本分割框架',
    titleEn: 'A Unified Few-Shot Framework for Multi-Atlas Neuroimaging Segmentation Leveraging Vision Foundation Models',
    venue: 'MICCAI 2026',
    status: 'Published',
    topic: '医学影像',
    topicEn: 'Medical AI · Co-first author',
    authorship: '共同第一作者',
    authorshipEn: 'Co-first author',
    pdf: 'https://papers.miccai.org/miccai-2026/paper/3573_paper.pdf',
    summary: '将视觉基础模型适配到三维多图谱脑影像分割。结合解剖先验自监督、线性 Transformer 匹配与轻量细化模块，在少量标注下进行跨图谱标签迁移，并通过冻结主干、微调细化模块适配新图谱。',
    summaryEn: 'Adapts vision foundation models to 3D multi-atlas brain segmentation. Anatomically informed self-supervision, linear Transformer matching and a lightweight refinement module support label transfer with few annotations. New atlases are accommodated by freezing the backbone and tuning the refinement module.',
  },
];
export const products = [
  { id: 'ask-why', name: 'Ask Why', category: '智能体技能', description: '让 Agent 先问对问题，再执行。把不确定性转化为聚焦的决策问题，留下可追溯的思考与规划路径。支持 Cursor、Claude Code、Codex 等工具。', repo: 'https://github.com/maxkura/Ask_Why', stars: 119, forks: 9, video: 'https://b23.tv/7KZexrM', promotion: '已发布功能演示与工作流教程', number: '01' },
  { id: 'yuan-kb', name: 'Yuan Knowledge Base', category: '个人知识工作区', description: '个人 AI 知识工作区，支持新知识调研、基础复习、模拟面试和可复用 Agent Skills 管理。', repo: 'https://github.com/ZetaZeroHub/yuan-knowledge-base', stars: 25, forks: 6, video: 'https://www.bilibili.com/video/BV1cyTE6rE2Z/', promotion: '已发布知识库搭建与使用介绍', number: '02' },
];
export const videos = [
  { title: '竞赛经验：从国奖获奖者的实践出发', category: '竞赛经验', href: 'https://b23.tv/yFE5ydx' },
  { title: '学术图表设计：CCF-A 论文实例拆解', category: '科研工作流', href: 'https://b23.tv/TSkpUM4' },
  { title: 'Beyond ChatGPT Image 2.0：科研绘图工作流', category: 'AI 工作流', href: 'https://b23.tv/GXQFJDy' },
  { title: 'Ask Why：让 Agent 行动前先提问', category: '智能体技能', href: 'https://b23.tv/7KZexrM' },
  { title: 'Yuan Knowledge Base：构建能积累的知识', category: '个人知识库', href: 'https://www.bilibili.com/video/BV1cyTE6rE2Z/' },
];
export const social = [
  { name: 'GitHub', handle: 'ZHANGXiyuan2004', href: 'https://github.com/ZHANGXiyuan2004' },
  { name: 'Bilibili', handle: '627492887', href: 'https://space.bilibili.com/627492887' },
  { name: '小红书', handle: '11493226950', href: 'https://www.xiaohongshu.com/user/profile/660d61f5000000000600fcdc' },
  { name: '抖音', handle: '74741606998', href: 'https://www.douyin.com/user/MS4wLjABAAAAnvG1Vw82Zareta_IZQyJIRwFGX2Y7MhekSde7Wa-_T_GOH5b9F9SRw03mhwAuThd?from_tab_name=main&relation=0&vid=7632235084963845049' },
];
export const photos = [
  { file: 'DSC_2365', place: '敦煌', caption: '敦煌摄影作品', width: 1280, height: 818 },
  { file: 'DSC_2671', place: '重庆', caption: '重庆摄影作品', width: 1280, height: 852 },
  { file: '1', place: '厦门', caption: '厦门摄影作品', width: 1280, height: 853 },
  { file: 'DSC_2683', place: '重庆', caption: '重庆城市摄影', width: 1280, height: 852 },
  { file: 'selection-05-20261005', place: '北京', caption: '北京古建筑与飞鸟', width: 1280, height: 853 },
  { file: 'DSC_2470', place: '重庆', caption: '重庆街景摄影', width: 1280, height: 852 },
  { file: 'selection-07-20261005', place: '北京', caption: '北京天坛祈年殿', width: 1280, height: 639 },
  { file: 'selection-08-20261005', place: '太原', caption: '太原城市与飞鸟', width: 1280, height: 709 },
  { file: 'selection-09-20261005', place: '重庆', caption: '重庆桥梁与城市天际线', width: 1280, height: 852 },
];
export const community = {
  name: '电子科技大学交叉学科协会', englishName: 'UESTC Interdisciplinary Association',
  description: '主要讨论 LLM、Physical AI、AI for Science 和 AI for Engineering。以技术交流为主，也会聊聊行业八卦，分享有意思的产品。',
  members: 600, url: 'https://uestc-ia.github.io/', join: 'https://uestc-ia.github.io/community.html',
};

export type Language = 'zh' | 'en';
export function getContent(language: Language) {
  if (language === 'zh') return { profile, papers, products, videos, social, photos, community };
  const englishProducts = [
    { category: 'Agent skill', description: 'A decision-making skill that turns uncertainty into focused questions and traceable plans. Supports Cursor, Claude Code, Codex and other AI coding tools.', promotion: 'Feature demo and workflow tutorial published' },
    { category: 'Knowledge workspace', description: 'A personal AI workspace for research, reviewing fundamentals, mock interviews and reusable Agent Skills.', promotion: 'Setup guide and product walkthrough published' },
  ];
  const englishVideos = [
    ['Competition Guide — Lessons from National Award Winners', 'Competition'],
    ['Academic Figure Design — CCF-A Accepted Paper Walkthrough', 'Research workflow'],
    ['Beyond ChatGPT Image 2.0 — Publication-Ready Figures', 'AI workflow'],
    ['Ask Why Skills — Let Agents Ask Before They Act', 'Agent skills'],
    ['Yuan Knowledge Base — A Personal AI Learning Workspace', 'Personal knowledge'],
  ];
  const places = ['Dunhuang', 'Chongqing', 'Xiamen', 'Chongqing', 'Beijing', 'Chongqing', 'Beijing', 'Taiyuan', 'Chongqing'];
  return {
    profile: { ...profile, description: 'Ph.D. student at ZJU‑UIUC Institute, Zhejiang University. Graduated from UESTC — nominee for the Outstanding Student Award (university-wide top honor). Founded the UESTC Interdisciplinary Association.' },
    papers: papers.map(paper => ({ ...paper, title: paper.titleEn, topic: paper.topicEn, authorship: paper.authorshipEn, summary: paper.summaryEn })),
    products: products.map((product, i) => ({ ...product, ...englishProducts[i] })),
    videos: videos.map((video, i) => ({ ...video, title: englishVideos[i][0], category: englishVideos[i][1] })),
    social: social.map((entry, i) => ({ ...entry, name: ['GitHub', 'Bilibili', 'Xiaohongshu', 'Douyin'][i] })),
    photos: photos.map((photo, i) => ({ ...photo, place: places[i], caption: `Photograph of ${places[i]}` })),
    community: { ...community, description: 'A community focused on LLMs, Physical AI, AI for Science and AI for Engineering. Mostly technical discussions, with room for industry chatter and interesting products.' },
  };
}
