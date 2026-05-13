import React, { useMemo, useState } from "react";

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

const profile = {
  name: "熊张航",
  school: "南京理工大学",
  schoolEn: "Nanjing University of Science and Technology",
  email: "3024568223@qq.com",
  github: "https://github.com/baricklounsbury-max",
  avatar: "./avatar_enhanced.png",
  intro: "信息与计算科学专业本科生，关注数据分析、机器学习、Agent 应用与智能工具落地，喜欢把问题拆解、建模并做成真正可展示的结果。",
};

const projects = [
  {
    id: "lab-data-analyst",
    icon: "🧪",
    time: "2023.06 - 2023.08",
    tag: "实验室数据分析",
    category: "实习",
    color: "blue",
    title: "材料测试中心数据分析：实验数据整理与报告支持",
    brief: "在材料导向化学工程相关实验场景中，负责仪器数据导出、初步清洗、统计分析与实验报告整理。",
    role: "Data Analyst of Materials Testing Center",
    achievement: "完成实验数据从仪器导出到统计分析、报告撰写的基础流程支持。",
    growth: "实验数据意识 · 统计软件 · 科研报告表达",
    note: "把真实实验参数转化为可分析数据，训练数据清洗、统计分析与报告表达能力。",
    skills: ["Excel", "Origin", "SPSS", "数据清洗", "实验报告", "统计分析"],
    details: [
      "负责从实验仪器中导出关键实验数据，包括反应物浓度、温度、压力、产物收率等参数，并进行初步清洗和格式整理。",
      "使用 Excel、Origin、SPSS 等工具和统计方法分析实验数据，识别变量之间的相关关系，辅助判断实验结果的有效性。",
      "参与实验报告撰写，将实验目的、方法、结果、讨论与结论组织成完整文本，并配合完成相关领域的文献检索和实验设计讨论。",
      "这段经历让我更早接触到真实科研数据处理流程，也为后续数据挖掘、建模竞赛和毕业设计中的数据预处理打下基础。",
    ],
  },
  {
    id: "njust-modeling",
    icon: "🏫",
    time: "2023.09",
    tag: "校级一等奖",
    category: "竞赛",
    color: "green",
    title: "南京理工大学数学建模竞赛：多校区学生容量评估",
    brief: "围绕南京校区学生容纳量评估与多校区学生分配方案优化，建立指标体系并完成模型求解。",
    role: "问题分析 / 指标体系建设 / 模型求解",
    achievement: "获得 2023 年南京理工大学数学建模竞赛校级一等奖。",
    growth: "复杂系统建模 · 灰色关联分析 · 决策建议",
    note: "从校园真实问题出发，构建容量评估模型并提出多校区协同优化方案。",
    skills: ["数学建模", "灰色关联分析", "指标体系", "多目标评估", "方案优化"],
    details: [
      "项目核心是评估南京校区学生容纳量，并针对多校区学生分配提出更合理的资源配置建议。",
      "结合学校实际情况，从校舍面积、教室利用率、学院人数、学科实力、导师情况、经济效益和社会效益等角度搭建指标体系。",
      "采用灰色关联分析衡量各因素与学生规模之间的关联程度，得到南京校区学生容纳量约为 34100 人的结论。",
      "进一步评估“一年级去江阴校区，二年级以上留在南京校区”方案，发现容量匹配和资源配置存在现实阻碍，因此提出“按专业分流，多校区协同”的优化思路。",
    ],
  },
  {
    id: "mcm",
    icon: "🏆",
    time: "2024.02",
    tag: "国际赛 M 奖",
    category: "精选",
    color: "pink",
    title: "美国大学生数学建模竞赛：网球动量建模",
    brief: "以 2023 年温网男单决赛为背景，刻画并预测比赛过程中选手状态与动量变化。",
    role: "前期数据处理 / 指标筛选 / 模型构建",
    achievement: "获得美国国际大学生数学建模竞赛 M 奖（一等奖）。",
    growth: "时序建模 · 预测模型 · 统计检验",
    note: "从数据处理到模型构建，完成网球比赛动量评分、走势预测与随机性检验。",
    skills: ["数据处理", "指标筛选", "TMMS", "CNN-LSTM-Attention", "蒙特卡洛模拟", "K-S 检验"],
    details: [
      "围绕比赛过程中选手状态起伏能否被刻画和预测展开研究，将影响比赛动量的因素拆分为赛前因素与赛中因素。",
      "主要负责前期数据处理、指标筛选和模型构建，建立 TMMS 动量评分模型，用于描述比赛不同阶段双方优势变化。",
      "结合 CNN-LSTM-Attention 预测模型分析比赛走势，并通过蒙特卡洛模拟与 K-S 检验讨论动量变化是否完全随机。",
      "项目体现了我对复杂问题拆解、指标体系构建、时序建模和团队协作答辩的综合能力。",
    ],
  },
  {
    id: "statistics-modeling",
    icon: "📊",
    time: "2024.08",
    tag: "校级二等奖",
    category: "竞赛",
    color: "yellow",
    title: "全国大学生统计建模大赛：网球动量模型稳健性改进",
    brief: "在美赛建模基础上继续保留时序特征，并引入显著性检验、分层回归与交叉验证来增强解释性。",
    role: "模型复盘 / 显著性检验 / 稳健性验证",
    achievement: "获得第十届全国大学生统计建模大赛校级二等奖。",
    growth: "模型解释性 · 分层回归 · 交叉验证",
    note: "把“能预测”进一步推进到“能解释”，强化模型稳健性与实用价值。",
    skills: ["统计建模", "显著性检验", "分层回归", "交叉验证", "对比验证"],
    details: [
      "在美赛建模的基础上继续保留比赛时序特征，围绕模型可解释性和稳健性进行二次改进。",
      "增加特征显著性检验和分层回归，用更清晰的统计逻辑解释不同因素对比赛动量的影响。",
      "通过交叉验证与对比验证检验模型稳定性，使模型不仅能够预测结果，也能够说明产生预测结论的原因。",
      "该项目让我意识到建模结果不能只追求复杂模型，还需要兼顾解释性、验证逻辑和实际应用价值。",
    ],
  },
  {
    id: "fractal-review",
    icon: "🌀",
    time: "2024.08",
    tag: "重点科研训练",
    category: "科研",
    color: "blue",
    title: "分形几何综述：分形维数定义、关系与应用场景",
    brief: "从分形定义、豪斯多夫维数和盒维数出发，系统整理分形维数体系及其跨学科应用。",
    role: "文献整理 / 概念框架梳理 / 应用场景归纳",
    achievement: "完成校级重点科研训练项目中的分形几何综述研究。",
    growth: "文献综述 · 数学抽象 · 跨学科迁移",
    note: "从抽象数学概念出发，梳理不同分形维数的定义、关系与跨学科应用。",
    skills: ["分形几何", "豪斯多夫维数", "盒维数", "文献综述", "跨学科应用"],
    details: [
      "围绕“分形维数如何刻画几何图形的不规则度或空间填充能力”展开，梳理分形定义、豪斯多夫维数与盒维数等基础概念。",
      "将已知分形维数归纳为两类：一类是以豪斯多夫维数为代表、从数学测度出发定义的维数；另一类是以盒维数为代表、可用于复杂网络等场景的维数。",
      "综述不仅整合不同维数定义及其关系，也讨论了分形维数在医学测量、地质测绘、材料科学、混沌动力学等领域的应用。",
      "最后尝试根据不同使用场景提出分形维数选择建议，训练了我从文献中抽象结构、归纳方法和形成判断的能力。",
    ],
  },
  {
    id: "physics",
    icon: "⚛️",
    time: "2024.09 - 2024.12",
    tag: "国家赛二等奖",
    category: "精选",
    color: "green",
    title: "全国大学生物理实验竞赛：弗兰克-赫兹实验",
    brief: "参与实验装置调试与数据算法处理，完成曲线平滑、峰值提取、拟合与误差分析。",
    role: "实验装置调试 / 数据算法处理 / 答辩材料制作",
    achievement: "获得第十届全国大学生物理实验竞赛国家赛二等奖。",
    growth: "实验建模 · 信号处理 · 科学表达",
    note: "实验装置调试 + 数据算法处理 + 误差分析，把物理现象转化为可解释的图像与结论。",
    skills: ["实验数据处理", "平滑滤波", "峰值提取", "最小二乘法", "逐差法", "误差分析"],
    details: [
      "参与弗兰克-赫兹实验装置搭建与调试，重点优化灯丝电压、栅极电压、拒斥电压等关键参数。",
      "使用算法处理原始电流-电压曲线，完成平滑滤波、峰值提取，并结合最小二乘法拟合实验结果。",
      "采用逐差法计算相邻峰值电压差，更直观展示电子能量随加速电压周期性变化的现象。",
      "负责将实验原理、改进方案、数据处理与误差分析串联成答辩材料，提升项目表达完整度。",
    ],
  },
  {
    id: "tcn",
    icon: "📈",
    time: "2024.08 - 2026.05",
    tag: "毕业设计",
    category: "精选",
    color: "pink",
    title: "TCN 新能源汽车龙头股短期预测",
    brief: "围绕宁德时代短期收益率方向预测，构建多源特征下的时间序列分类模型。",
    role: "数据收集 / 特征工程 / TCN 建模 / 可视化分析",
    achievement: "形成完整毕业设计项目，覆盖数据、模型、评估、回测和论文图表解释。",
    growth: "多源数据融合 · 时间序列分类 · 金融机器学习",
    note: "多源特征 + 时间序列建模 + 模型评估分析，形成可展示的毕业设计主项目。",
    skills: ["Python", "PyTorch", "TCN", "时间序列", "特征工程", "模型评估", "ROC/PR", "回测分析"],
    details: [
      "项目以新能源汽车板块龙头股宁德时代为研究对象，将未来 5 个交易日收益方向转化为二分类预测问题。",
      "在传统价量数据之外，引入原材料价格、竞争公司股价和行业政策情绪，构建更贴近产业链逻辑的多源时间序列特征。",
      "使用 TCN 模型进行短期收益率方向预测，并通过 Accuracy、Precision、Recall、F1、ROC-AUC、PR 曲线等指标评估模型表现。",
      "项目完整覆盖数据收集、清洗、特征构建、模型训练、阈值决策、策略回测、可视化分析与结果解释。",
    ],
  },
  {
    id: "bike-sharing",
    icon: "🚲",
    time: "课程项目",
    tag: "课程最高分",
    category: "数据挖掘",
    color: "yellow",
    title: "伦敦共享单车出行规律挖掘：多源统计分析",
    brief: "使用 Python 清洗共享单车数据，构建时间、空间与流量特征，识别出行高峰、热门线路和站点类型。",
    role: "数据清洗 / 特征提炼 / 聚类分析 / 规律解释",
    achievement: "项目获得数据挖掘课程设计最高分。",
    growth: "数据工程 · 流量矩阵 · 聚类分析",
    note: "从原始出行记录中提取时间、站点和流量特征，让城市出行模式变得可解释。",
    skills: ["Python", "数据清洗", "异常值处理", "流量矩阵", "聚类分析", "肘部法则"],
    details: [
      "使用 Python 对原始共享单车数据进行处理，剔除缺失值和异常记录，保留有效出行样本。",
      "从有效记录中提炼时间特征、站点空间特征和流量特征，并基于流量矩阵识别出行高峰时间、热门线路和关键站点。",
      "通过肘部法则确定最优聚类数，对站点进行分类，并构建多因素反差分析模型解释不同站点类型的出行差异。",
      "该项目让我熟悉了从原始数据清洗、特征提取到统计分析结论展示的完整数据挖掘流程。",
    ],
  },
  {
    id: "yolo",
    icon: "🤖",
    time: "大四前小学期",
    tag: "答辩最高分",
    category: "AI 实训",
    color: "green",
    title: "YOLO + Streamlit 目标检测应用构建",
    brief: "集成 YOLOv11 模型，搭建支持图像、视频、实时摄像头检测的 Web 应用。",
    role: "AI 应用开发 / Web Demo 构建 / 模型集成",
    achievement: "项目获得 AI 实训答辩最高分。",
    growth: "计算机视觉 · 模型部署 · 交互式应用",
    note: "把目标检测模型做成可交互 Web Demo，完成从模型能力到用户界面的落地。",
    skills: ["Python", "YOLOv11", "Streamlit", "计算机视觉", "图像检测", "视频检测", "Web Demo"],
    details: [
      "实训课程系统讲解 Python AI 开发流程，涵盖机器学习、深度学习、计算机视觉和自然语言处理等核心领域。",
      "使用 Streamlit 构建 Web 应用，集成 YOLOv11 目标检测模型，实现图像、视频和实时摄像头三种检测模式。",
      "项目强调 AI 模型的应用落地与交互展示能力，最终获得实训答辩最高分。",
      "该项目体现了我将模型、界面和用户体验结合起来完成可运行 Demo 的能力。",
    ],
  },
];

const timeline = projects.map((project, idx) => ({
  ...project,
  side: idx % 2 === 0 ? "left" : "right",
}));

const skills = ["Python", "C++", "MATLAB", "SQL", "数据分析", "数据可视化", "特征工程", "时间序列建模"];
const traits = ["ESTJ", "结构化思考", "认真负责", "执行力", "团队协作", "复盘意识", "抗压能力", "沟通表达", "组织协调", "好奇心"];

const hobbies = [
  { icon: "🏸", title: "体育运动", text: "羽毛球、网球、游泳、健身、跑步。喜欢用运动保持稳定状态。" },
  { icon: "🤝", title: "志愿服务", text: "山区支教、社区送温暖、校园活动组织。志愿服务让我保持真诚和行动力。" },
  { icon: "💬", title: "辩论", text: "数理辩论队领队、校辩论队成员、校辩论赛最佳辩手。喜欢清晰表达和逻辑交锋。" },
  { icon: "📚", title: "阅读", text: "阅读范围包括哲学、人文社科、中外名著、心理学、法律等。" },
];

const updates = [
  { icon: "📌", title: "最近在做", text: "整理毕业设计与求职作品集" },
  { icon: "🤖", title: "最近关注", text: "AI Agent 与自动化工作流" },
  { icon: "📊", title: "最近学习", text: "数据分析、AI 产品经理等岗位工作内容" },
  { icon: "⚙️", title: "最近探索", text: "Python 自动化、可视化与智能工具落地" },
];

const highlights = [
  ["GPA / Rank", "3.33 / 4.00 · 8/44"],
  ["Best Awards", "美赛 M 奖 · 国赛二等奖"],
  ["Core Focus", "Data / ML / Agent"],
];

function runSelfChecks() {
  if (typeof console === "undefined") return;
  console.assert(profile.email.includes("@"), "email should contain @");
  console.assert(projects.length >= 9, "timeline should include enriched projects");
  console.assert(projects.every((p) => p.details.length >= 3), "each project should have details");
  console.assert(timeline.length >= 9, "timeline should have enough milestones");
  console.assert(skills.includes("Python") && skills.includes("SQL"), "skills should include Python and SQL");
}
runSelfChecks();

const colorClasses = {
  pink: "bg-[#ff78b5]",
  blue: "bg-[#4f8dff] text-white",
  green: "bg-[#6ee58b]",
  yellow: "bg-[#ffd84d]",
  white: "bg-white",
};

function Badge({ children, color = "white" }) {
  return (
    <span className={cx("inline-flex rounded-lg border-[3px] border-black px-2.5 py-1 text-xs font-black shadow-[2px_2px_0_#111]", colorClasses[color] || colorClasses.white)}>
      {children}
    </span>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={cx("rounded-[1.6rem] border-[4px] border-black bg-white p-6 shadow-[7px_7px_0_#111]", className)}>
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, highlight }) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-sm font-black uppercase tracking-[0.22em] text-neutral-500">{eyebrow}</p>
      <h2 className="text-4xl font-black tracking-tight md:text-5xl">
        {title} <span className="inline-block -rotate-1 border-[4px] border-black bg-[#ff78b5] px-3 shadow-[5px_5px_0_#111]">{highlight}</span>
      </h2>
    </div>
  );
}

function AvatarSketch() {
  return (
    <div className="relative mx-auto w-full max-w-[380px] rotate-[1deg] rounded-[2rem] border-[5px] border-black bg-white shadow-[10px_10px_0_#111]">
      <div className="rounded-t-[1.7rem] border-b-[4px] border-black bg-[#8df08f] px-5 py-4">
        <div className="text-sm font-black tracking-wide">ID CARD</div>
        <div className="mt-1 text-xs font-bold uppercase tracking-wider text-neutral-700">{profile.schoolEn}</div>
      </div>
      <div className="p-5">
        <div className="relative mx-auto mb-5 h-[280px] w-[280px] overflow-hidden rounded-full border-[5px] border-black bg-[#ff8fbd] shadow-[6px_6px_0_#111]">
          <img src={profile.avatar} alt="熊张航高清插画头像" className="h-full w-full object-cover object-top" />
        </div>
        <div className="grid gap-3">
          <div className="rounded-2xl border-[3px] border-black bg-[#fff3a8] px-4 py-3 shadow-[3px_3px_0_#111]">
            <p className="text-xs font-black text-neutral-500">姓名 / NAME</p>
            <p className="mt-1 text-2xl font-black">{profile.name}</p>
          </div>
          <div className="rounded-2xl border-[3px] border-black bg-[#e8f0ff] px-4 py-3 shadow-[3px_3px_0_#111]">
            <p className="text-xs font-black text-neutral-500">学校 / SCHOOL</p>
            <p className="mt-1 text-base font-black">{profile.school}</p>
          </div>
          <div className="rounded-2xl border-[3px] border-black bg-[#f4e9ff] px-4 py-3 shadow-[3px_3px_0_#111]">
            <p className="text-xs font-black text-neutral-500">专业 / MAJOR</p>
            <p className="mt-1 text-base font-black">信息与计算科学</p>
          </div>
        </div>
      </div>
      <div className="absolute -right-5 -top-5 rounded-full border-[4px] border-black bg-[#ff78b5] px-4 py-3 text-sm font-black shadow-[5px_5px_0_#111]">NUST</div>
      <div className="absolute -bottom-4 right-5 rounded-full border-[4px] border-black bg-[#ffd84d] px-4 py-2 text-xs font-black shadow-[5px_5px_0_#111]">KEEP GROWING</div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <button onClick={() => onOpen(project)} className="group text-left transition hover:-translate-y-1 hover:-rotate-1">
      <Card className="h-full">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div className={cx("grid h-14 w-14 place-items-center rounded-2xl border-[4px] border-black text-2xl shadow-[4px_4px_0_#111]", colorClasses[project.color])}>
            {project.icon}
          </div>
          <span className="text-3xl font-black transition group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
        </div>
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge color={project.color}>{project.time}</Badge>
          <Badge>{project.tag}</Badge>
        </div>
        <h3 className="mb-3 text-2xl font-black leading-tight">{project.title}</h3>
        <p className="mb-5 text-base font-semibold leading-relaxed text-neutral-700">{project.brief}</p>
        <div className="flex flex-wrap gap-2">
          {project.skills.slice(0, 4).map((skill) => <Badge key={skill}>{skill}</Badge>)}
        </div>
      </Card>
    </button>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[88vh] w-full max-w-3xl overflow-auto rounded-[2rem] border-[5px] border-black bg-[#fffdf7] p-6 shadow-[12px_12px_0_#111]">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge color={project.color}>{project.time}</Badge>
              <Badge>{project.tag}</Badge>
            </div>
            <h3 className="text-3xl font-black leading-tight md:text-4xl">{project.title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="关闭弹窗" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[4px] border-black bg-[#ff78b5] text-3xl font-black shadow-[4px_4px_0_#111]">×</button>
        </div>
        <div className="mb-6 rounded-2xl border-[4px] border-black bg-white p-5">
          <div className="mb-3 flex items-center gap-3 text-2xl">
            <span>{project.icon}</span>
            <p className="text-lg font-black">项目简介</p>
          </div>
          <p className="font-semibold leading-relaxed text-neutral-700">{project.brief}</p>
        </div>
        {(project.role || project.achievement || project.growth) && (
          <div className="mb-6 grid gap-3 md:grid-cols-3">
            {[["我的角色", project.role], ["项目成果", project.achievement], ["成长关键词", project.growth]].filter(([, value]) => value).map(([label, value], idx) => (
              <div key={label} className={cx("rounded-2xl border-[3px] border-black p-4 shadow-[3px_3px_0_#111]", idx === 0 && "bg-[#e9f0ff]", idx === 1 && "bg-[#fff5bd]", idx === 2 && "bg-[#e6ffe9]")}>
                <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-neutral-500">{label}</p>
                <p className="font-black leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        )}
        <div className="mb-6 flex flex-wrap gap-2">
          {project.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}
        </div>
        <div className="space-y-3">
          {project.details.map((item, idx) => (
            <div key={item} className="flex gap-3 rounded-2xl border-[3px] border-black bg-white p-4 shadow-[3px_3px_0_#111]">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-[3px] border-black bg-[#ffd84d] text-sm font-black">{idx + 1}</span>
              <p className="font-semibold leading-relaxed text-neutral-700">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PersonalHomepage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const navItems = useMemo(() => [
    ["首页", "#home"],
    ["关于我", "#about"],
    ["成长进度条", "#timeline"],
    ["最近生活", "#updates"],
    ["交流一下", "#contact"],
  ], []);

  return (
    <div className="min-h-screen bg-[#f7f7f2] text-[#111]">
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(#ddd_1px,transparent_1px),linear-gradient(90deg,#ddd_1px,transparent_1px)] bg-[size:34px_34px] opacity-55" />

      <header className="sticky top-4 z-40 mx-auto w-[92%] max-w-5xl rounded-full border-[5px] border-black bg-white px-4 py-3 shadow-[6px_6px_0_#111]">
        <nav className="flex flex-wrap items-center justify-center gap-2 md:gap-6">
          {navItems.map(([label, href], idx) => (
            <a key={label} href={href} className={cx("rounded-xl border-[3px] border-transparent px-3 py-1.5 text-sm font-black hover:border-black hover:bg-[#ffd84d]", idx === 0 && "border-black bg-white shadow-[3px_3px_0_#111]")}>{label}</a>
          ))}
          <a href={`mailto:${profile.email}`} className="ml-1 grid h-9 w-9 place-items-center rounded-full border-[3px] border-black bg-[#ff78b5] shadow-[3px_3px_0_#111]">✉</a>
        </nav>
      </header>

      <main>
        <section id="home" className="mx-auto grid min-h-[86vh] w-[92%] max-w-6xl items-center gap-12 py-16 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border-[4px] border-black bg-white px-4 py-2 font-black shadow-[4px_4px_0_#111]">✦ 南京理工大学 · 2026 届 · 求职中</div>
            <h1 className="text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              你好，<br />我是 <span className="inline-block -rotate-1 border-[5px] border-black bg-[#ff78b5] px-3 shadow-[6px_6px_0_#111]">熊张航</span>
            </h1>
            <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">南京理工大学 · 信息与计算科学专业大四学生</h2>
            <p className="mt-4 inline-block border-[4px] border-black bg-[#4f8dff] px-3 py-1 text-2xl font-black text-white shadow-[5px_5px_0_#111] md:text-4xl">数据分析 · 机器学习 · AI 智能体开发与应用</p>
            <p className="mt-7 max-w-2xl text-lg font-semibold leading-relaxed text-neutral-700">{profile.intro}</p>
            <div className="mt-7 grid max-w-3xl gap-3 sm:grid-cols-3">
              {highlights.map(([label, value], idx) => (
                <div key={label} className={cx("rounded-2xl border-[4px] border-black px-4 py-4 shadow-[4px_4px_0_#111]", idx === 0 && "bg-[#fff5bd]", idx === 1 && "bg-[#e9f0ff]", idx === 2 && "bg-[#e6ffe9]")}>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-neutral-500">{label}</p>
                  <p className="mt-2 text-lg font-black leading-snug">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#timeline" className="rounded-2xl border-[4px] border-black bg-black px-6 py-3 font-black text-white shadow-[5px_5px_0_#ff78b5]">查看成长进度条</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-2xl border-[4px] border-black bg-white px-6 py-3 font-black shadow-[5px_5px_0_#111]">查看 GitHub</a>
              <a href={`mailto:${profile.email}`} className="rounded-2xl border-[4px] border-black bg-[#ffd84d] px-6 py-3 font-black shadow-[5px_5px_0_#111]">交流一下</a>
            </div>
          </div>
          <AvatarSketch />
        </section>

        <section id="about" className="mx-auto w-[92%] max-w-6xl py-16">
          <SectionTitle eyebrow="ABOUT ME" title="关于" highlight="我" />
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <Card>
              <h3 className="mb-4 text-2xl font-black">学生证信息卡</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {[["学校", "南京理工大学"], ["专业", "信息与计算科学"], ["学院", "数学与统计学院"], ["毕业年份", "2026 届本科生"], ["加权均分", "83.42 / 100"], ["GPA / 排名", "3.33 / 4.00 · 8 / 44"], ["英语水平", "CET-4 517 · CET-6 482"], ["求职方向", "数据分析 / 机器学习 / AI 应用"]].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border-[3px] border-black bg-[#fffdf7] p-4">
                    <p className="mb-1 text-sm font-black text-neutral-500">{k}</p>
                    <p className="text-lg font-black">{v}</p>
                  </div>
                ))}
              </div>
            </Card>
            <div className="grid gap-6">
              <Card className="bg-[#dfffe7]"><h3 className="mb-4 text-2xl font-black">技能栈 Skills</h3><div className="flex flex-wrap gap-3">{skills.map((s, i) => <Badge key={s} color={i % 4 === 0 ? "blue" : i % 4 === 1 ? "pink" : i % 4 === 2 ? "green" : "yellow"}>{s}</Badge>)}</div></Card>
              <Card className="bg-[#fff5bd]"><h3 className="mb-4 text-2xl font-black">性格关键词 ESTJ</h3><p className="mb-4 font-semibold leading-relaxed text-neutral-700">偏向目标明确、结构化推进和结果负责的做事方式，喜欢把复杂问题拆成清晰步骤，也愿意在团队中承担组织、推进和复盘角色。</p><div className="flex flex-wrap gap-3">{traits.map((t) => <Badge key={t}>{t}</Badge>)}</div></Card>
            </div>
          </div>
        </section>

        <section id="timeline" className="mx-auto w-[92%] max-w-6xl py-16">
          <SectionTitle eyebrow="GROWTH TIMELINE" title="成长" highlight="进度条" />
          <div className="rounded-[2rem] border-[5px] border-black bg-white/70 p-6 shadow-[8px_8px_0_#111]">
            <div className="mb-8 inline-block -rotate-1 rounded-xl border-[4px] border-black bg-[#ff78b5] px-5 py-3 text-2xl font-black shadow-[5px_5px_0_#111]">
              项目 / 竞赛 / 实习成长线
            </div>
            <div className="relative mx-auto max-w-5xl py-4">
              <div className="absolute left-[18px] top-0 h-full border-l-[5px] border-dashed border-black md:left-1/2 md:-translate-x-1/2" />
              <div className="space-y-9">
                {timeline.map((item, idx) => {
                  const alignRight = idx % 2 === 1;
                  const cardBg = item.color === "pink" ? "bg-[#fff0f7]" : item.color === "blue" ? "bg-[#edf4ff]" : item.color === "green" ? "bg-[#effff1]" : "bg-[#fff9de]";

                  return (
                    <div key={item.id} className="relative md:grid md:grid-cols-2 md:gap-10">
                      <div className={cx("pl-14 md:pl-0", alignRight ? "md:col-start-2" : "")}> 
                        <div role="button" tabIndex={0} onClick={() => setSelectedProject(item)} onKeyDown={(e) => { if (e.key === "Enter") setSelectedProject(item); }} className={cx("cursor-pointer rounded-[1.7rem] border-[4px] border-black p-5 shadow-[7px_7px_0_#111] transition hover:-translate-y-1", cardBg)}>
                          <div className="mb-3 flex items-center justify-between gap-3">
                            <div className={cx("grid h-12 w-12 place-items-center rounded-2xl border-[4px] border-black text-2xl shadow-[3px_3px_0_#111]", colorClasses[item.color])}>{item.icon}</div>
                            <div className="flex flex-wrap justify-end gap-2">
                              <Badge color={item.color}>{item.time}</Badge>
                              <Badge>{item.tag}</Badge>
                              <Badge color="yellow">{item.category}</Badge>
                            </div>
                          </div>
                          <h3 className="mb-2 text-2xl font-black leading-tight">{item.title}</h3>
                          <p className="mb-4 font-semibold leading-relaxed text-neutral-700">{item.note}</p>
                          <div className="mb-5 flex flex-wrap gap-2">
                            {item.skills.slice(0, 4).map((skill) => <Badge key={skill}>{skill}</Badge>)}
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(item)}
                            className="inline-flex rounded-xl border-[3px] border-black bg-white px-4 py-2 font-black shadow-[3px_3px_0_#111] transition hover:-translate-y-0.5 hover:bg-[#ffd84d]"
                          >
                            点击展开详情 →
                          </button>
                        </div>
                      </div>
                      <div className="absolute left-0 top-10 grid h-10 w-10 place-items-center rounded-full border-[5px] border-black bg-[#ffd84d] font-black shadow-[3px_3px_0_#111] md:left-1/2 md:-translate-x-1/2">
                        {idx + 1}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="updates" className="mx-auto w-[92%] max-w-6xl py-16">
          <SectionTitle eyebrow="RECENT UPDATES" title="最近" highlight="生活" />
          <div className="grid gap-5 md:grid-cols-4">
            {updates.map((u, idx) => <Card key={u.title} className={cx(idx === 0 && "bg-[#e9f0ff]", idx === 1 && "bg-[#ffe4f0]", idx === 2 && "bg-[#e6ffe9]", idx === 3 && "bg-[#fff5bd]")}><div className="mb-4 text-4xl">{u.icon}</div><h3 className="mb-2 text-xl font-black">{u.title}</h3><p className="font-semibold leading-relaxed text-neutral-700">{u.text}</p></Card>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">{["数据分析岗位", "AI 工具", "Agent 开发", "Python 自动化", "数据可视化", "金融科技", "量化分析"].map((x, i) => <Badge key={x} color={i % 4 === 0 ? "pink" : i % 4 === 1 ? "blue" : i % 4 === 2 ? "green" : "yellow"}>{x}</Badge>)}</div>
        </section>

        <section className="mx-auto w-[92%] max-w-6xl py-16">
          <SectionTitle eyebrow="LIFE OUTSIDE WORK" title="不止" highlight="简历" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {hobbies.map((h) => <Card key={h.title}><div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl border-[4px] border-black bg-[#fff5bd] text-3xl shadow-[4px_4px_0_#111]">{h.icon}</div><h3 className="mb-3 text-2xl font-black">{h.title}</h3><p className="font-semibold leading-relaxed text-neutral-700">{h.text}</p></Card>)}
          </div>
        </section>

        <section id="contact" className="mx-auto w-[92%] max-w-6xl py-16 pb-24">
          <div className="rounded-[2rem] border-[5px] border-black bg-[#111] p-8 text-white shadow-[10px_10px_0_#ff78b5]">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div><p className="mb-2 text-sm font-black uppercase tracking-[0.22em] text-[#ff78b5]">CONTACT</p><h2 className="mb-4 text-4xl font-black md:text-5xl">交流一下</h2><p className="max-w-2xl text-lg font-semibold text-neutral-300">如果你正在寻找数据分析、机器学习、AI 应用或智能体开发方向的实习 / 就业候选人，欢迎通过邮箱联系我。</p></div>
              <div className="flex flex-wrap gap-3"><a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-2xl border-[4px] border-white bg-[#ff78b5] px-5 py-3 font-black text-black shadow-[4px_4px_0_#fff]">✉ 邮箱</a><a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border-[4px] border-white bg-white px-5 py-3 font-black text-black shadow-[4px_4px_0_#ff78b5]">⌘ GitHub</a><a href="./简历.docx" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border-[4px] border-white bg-[#ffd84d] px-5 py-3 font-black text-black shadow-[4px_4px_0_#fff]">⇩ 下载简历</a></div>
            </div>
          </div>
        </section>
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
