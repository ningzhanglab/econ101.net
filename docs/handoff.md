# Econ101 教学与维护交接（第三版）

适用范围为 [econ101.net 主仓库](https://github.com/ningzhanglab/econ101.net)。上一版提出的多仓迁移已经完成。现由同一个提交确定主站、Research 和五门课的内容。合并到主分支会触发发布。是否已上线，以对应提交的发布记录和线上 `course-versions.json` 为准。

## 读者从哪里开始

新手可以从 [Start](https://econ101.net/start/) 做一个无需账号的判断。有项目的读者从 [Research](https://econ101.net/research/) 进入。只想解决一个问题时，直接搜自然语言、报错或符号。首页的论文示例可跳过，任何课程都不要求先完成同一个案例。

保留顶部 Start、Tools、Research、Reference、About。五门课前五章统一为 Overview、Quick Start、Beginner、Intermediate、Advanced。后续章节由课程目录决定。相同的位置便于查找，具体的教学动作可以各不相同。

| 读者带来的问题 | 先自己做 | 可以交给 AI | 何时停下 |
|---|---|---|---|
| 文献真支持这句话吗 | 圈出句子中最强的动词 | 逐句找出处并区分原文与推断 | 只有时间先后却声称因果 |
| 我该接受这次修改吗 | 写下不能变的事实 | 列出每处差异及受影响的材料 | 标题改动同时放宽了核查规则 |
| 这张表里的样本对吗 | 手写边界记录和预期名单 | 写筛选、合并和断言 | 人数相等但对象不同，或右表键重复 |
| 求解器给的价格能用吗 | 先算一个已知解 | 输出步长、残差、单位、迭代次数和退出原因 | 只满足步长条件或达到次数上限 |
| 一段文字能交稿吗 | 对照原始表、公式和数据说明 | 标出改动，保留未确定项 | 缺失被写成零、下标消失或估计值与标准误互换 |

给 AI 的任务写清问题、可用材料、不可改动的内容、预期交付和检查方法。遇到口径冲突时，要求列出差异和影响，等研究者选定。将决定、理由和复核结果留在项目里。未经许可的数据只用虚构样例演示。

## 内容位置与本轮改动

| 位置 | 改动和回归检查 |
|---|---|
| [任务清单](../src/content/tasks.js) | 原有七个任务按顺序保留。前三个分别练习辨认复现证据、预测边界记录、写一页项目说明。第八个区分患者和就诊人次。第九个从一次失败开始，修改规则再复测。任务书签由数组顺序生成，新增任务应追加。 |
| [工具入口](../src/content/tools.js) 和 [方法课](../src/content/units.js) | 从 Tools 直达操作。方法课保留原有十五个单元的地址，要求交代预期结果、决定来源、首次不一致和 AI 参与步骤的核查。 |
| [Research](../research/) | Handbook 串起启动、暂停、验证与交接。十八篇 Recipes 可独立使用，新任务从样本与权重排查复现差异。Templates 和 Skills 提供可带走的材料。新增跨课链接，避免在两处维护同一份代码。 |
| [AI](../courses/ai/website/pages/build-a-skill.md) | 区分一次请求、项目规则、可复用 Skill 和程序检查。用有单位、算错差值、缺单位、注释冲突四种材料比较行为。保留未见样本，模拟回答与实测分开。 |
| [GitHub](../courses/github/pages/lessons/review-a-skill.html) | 从 Issue 到分支、差异、评审、复测和恢复。能指出哪行修改会让缺少单位的结论被接受，并写出退回理由。 |
| [Python 入门](../courses/python/work-with-ai/04-test-before-code.qmd) | 先写名单再看代码。年龄恰好达到门槛应保留，缺失需复核。尝试人数相同的错误名单、非法年龄和重复地区键。配套 [Notebook](../courses/python/notebooks/4.4-test-before-code.ipynb) 可以独立运行。 |
| [Python 进阶](../courses/python/topics/residual-vs-step.qmd) | 价格调整很慢时，第一步仅移动 $10^{-5}$ 美元，超额需求仍有 $9.99999$ 单位。分别设置两种容差。换计量单位后，检查相同的经济标准是否仍然成立。 |
| [Markdown](../courses/markdown/04_Lessons/Markdown_AI_Request.md) | 保留输入、限制、输出，检查 AI 有没有把空白改成确定答案。沿用已有课程。 |
| [LaTeX](../courses/latex/course/lookup-check-ai.md) | 观察 $\alpha_i$ 变成 $\alpha$ 后模型的含义，再找出表中换位的数字。编译检查和内容核对分别做。 |

## 进阶课与可移交成果

- [固定效应课](../courses/python/lessons/02-research/06-fixed-effects.qmd) 先给一个各国收入都变、双向去均值后却全是零的反例。再用历史面板核对同一批样本，保留的组内对数收入变异约为 $51.6\%$，重新估计的斜率约为 $1.45$。不平衡面板应拒绝该快捷算法。
- [复现差异](../research/recipes/reconcile-results.md) 用虚构工厂数据把三件事分开。原程序重跑得到 $22$，等权平均工厂比率得到 $20$，保留工人权重并加入试点得到 $17$。后两者回答不同问题。运行 `python research/practice/output-study/reproduce.py` 检查原口径。
- [团队交接](../research/handbook/handoff.md) 对比两种行顺序，检查录取人数而非只查分母。将失败记录、代码版本、已验证范围和待决事项写入 [运行记录](../research/practice/run-record.md)。未实际运行的步骤标为未测试。

## 数值精度、发表结果与自动检查

- [储蓄模型](../courses/python/lessons/04-dynamic/02-saving.qmd) 对比网格间距与上限。以相同初始储蓄比较策略，检查贝尔曼残差。停止规则控制的是当前网格内的值函数误差。更细网格仍可能改变家庭选择。
- [公开论文练习](../research/recipes/rebuild-a-published-result.md) 独立计算 Card 和 Krueger（1994）表 3。公开镜像中全部可用样本得到 $2.753606$，与论文第 3 行的 $2.76$ 未能在两位小数上一致。平衡样本第 4 行的 $2.75$ 一致。保留差异，未核实镜像与作者压缩包完全相同。仓库仅提交读取脚本和虚构测试，不重新分发原始数据。
- [Skill 发布审查](../research/skills/review-a-release.md) 用 Python 检查同一规则版本的四条人工评审记录。缺失、重复、混合版本和未测试应被拦下。保留“错误回答但表格完整”的反例。GitHub Actions 步骤为教学示例，主站不会自动发布 Skill 或使用模型凭据。

## 复查交互练习

使用现有组件，保留可独立阅读的例子和结论。读者无需登录或调用真实模型。AI 页切换同一张表上的两版指令。GitHub 页让读者判断还缺哪一项测试。Markdown 页要求区分未回答与拒绝。LaTeX 页可点选表格单元格核对列名。Python 页先辨认能区分两个筛选条件的记录，再用滑块观察市场调整。

在手机与桌面宽度下运行 `smoke.py`，检查切换、错误反馈、改选和键盘操作。数值题用 $r=0.5$，第 $n$ 轮的剩余超额需求为 $10/2^n$。浏览器逐一核对前十七轮。若改动初值、调整率或容差，同步更新题目、程序、滑块与独立验算。

## 下一位维护者如何修改

1. 在主仓库开分支。先读根目录和目标课程的 AGENTS.md。原分仓不再同步提交。Econ Agent Skills 仍是独立项目，课程只引用其来源。
2. 先确定读者要做的决定。可以在一页内解决的，优先补原页的例子和查找别名。涉及多个工具的任务放在 Research。命令、语法和可运行代码归工具课。
3. 新页面保留稳定 ID，在所属目录中只安排一次。工具间链接先查课程 catalog，再查主站映射。旧网址、页内锚点、下载和作者署名全部保留。检查生成页面，不能只看源稿。
4. 在相应课程目录执行生成命令。AI 用 `python website/build.py`，GitHub 用 `node tools/build-guide.cjs`，Python 用 `python scripts/make_notebooks.py --sync`。连同新增的生成文件一起审查。Markdown 与 LaTeX 改教材源文件，按 [courses.json](../courses.json) 构建。
5. 从根目录完成以下检查。使用 [CONTRIBUTING.md](../CONTRIBUTING.md) 指定的环境。Python 单独阅读器使用本次 Quarto 输出重新生成。若工作目录产生差异，一并审查并重跑受影响的测试。

```bash
set -e
npm run check
for tool in ai github markdown python latex
do
  npm run check -- --course "$tool"
  npm run test -- --course "$tool"
done
npm run build
python lesson/build.py python .courses/python courses/python/scripts/textbook.js
python scripts/check_addresses.py dist --record
npm test
git status --short
```

## 合并前验收

- 搜索 `build a skill` 首项是制作课。`stop point` 前三项同时包含研究者决策和数值计算。`test plan` 指向 Python 样本检查。`-99` 和 `−99` 前五项一致。正文和复制的代码保留原字符。
- 从 Tools、Research 和旧任务页分别点进新课。在桌面和手机宽度检查菜单、页内定位、代码和表格。用干净环境运行下载的 Notebook。核对任何预期失败的触发原因。
- 确认课程独立检查、主站集成测试和发布所用提交。PR 的检查通过不代表站点已经发布。获明确授权后再合并，发布后核对主站版本与新页面。回退时用新的撤销提交，保留已发布地址。

## 第四至第八阶段交付与复查

| 方向 | 交付 | 接手者应检查什么 |
|---|---|---|
| AI 与研究设计 | [上下文练习](../research/handbook/context.md)、[分析计划](../research/handbook/research-design.md) | 切换三个信息版本，核对统计对象、分母与应暂停的情形。比较失访率并用极端值计算界限。 |
| Python | [两项数值实验](../research/handbook/numerical-checks.md) 和第 2.4、2.5、3.2、3.3 课及其 Notebook | 模拟误差与样本误差分开。检查成组抽样、事件时间基准期、越界的牛顿步和漏掉的局部峰值。 |
| GitHub 与 Agent | [项目练习](../research/handbook/agent-project.md)、[项目源文件](../research/starter/)、[打包程序](../lesson/starter.py) | 从空目录解压，运行测试。在副本增加 D 的完成记录，核对三种输出从 50% 同步变为 75%。GitHub 工作流文件以 .example 结尾，默认不运行。 |
| 研究任务 | [Recipes 目录](../research/recipes/index.md) 新增十项 | 文献阅读、引用、比较设计、读代码、重整 Notebook、系数变化、函数测试、表格更新、期刊复现包、审稿回复。涉及数据的示例均注明来源或虚构性质。 |
| 定位与查阅 | Start、Research、Reference、Templates 和搜索 | 保持原章节与旧网址。从自然语言问题进入练习，核对答案、下载和后续链接。 |

项目模板由课程构建时生成，单独下载地址为 `/course-files/research/practice/research-project.zip`，也随 practice.zip 分发。只打包明确列出的文件。添加文件时同步检查 `lesson/starter.py`、测试和下载清单。不要把运行产物、真实数据或密钥加入模板。

下一步应让新手、临时查错的助研和需要交接的研究者分别试用。记录首次点击、能否独立发现错用分母，以及换输入后能否复现。自动化测试不能替代这项观察。真实论文练习中表 3 第 3 行的数据版本差异仍未核实。跨项目安装 Skill 和生产环境发布另行评估。

## 可带走的练习

在 Research 中搜索 workflow builder、prompt builder 或 skills builder。三个练习分别生成两日去重计划 `two-day-plan.md`、访问统计请求 `request.md` 和表格核查指令 `check-table-claim/SKILL.md`（下载后自行放入同名目录）。通用空白计划仍为 `project.md`。先切换判断条件，再改写虚构材料。对照预览检查范围，下载后人工复核。示例只覆盖各自的研究任务。输入由浏览器本地处理，不调用模型，不自动保存。

数值检查页沿用起点滑块。逐步表用未舍入的价格计算供需差，提议越出当前区间时改取中点。把起点从 25 移到 30，检查第一步为何不同。每次更新后同时检查最后一行的残差和退出说明。

维护时在对应 Markdown 页修改示例、选项和预览。共享行为在 lesson/research-tools.js，assemble.py 将它和主站练习合并，脚本只在找到对应标记时启用交互。保留无脚本时的完整示例。运行 smoke.py 验证手机与桌面的输入、下载和重置。
