/* 由 tools/build-offline.mjs 生成，请勿手改。源码在 web/js/ 下。 */
(function () {
"use strict";
/* ==== data/cet4.js ==== */
// 四级高频词（精选，例句为真题语境改写）
const cet4_high = [
{w:"abandon",p:"/əˈbændən/",pos:"v.",cn:"放弃，抛弃；遗弃",ex:"The plan was abandoned when the funds ran out.",excn:"资金耗尽后，这个计划被放弃了。",col:["abandon oneself to","abandon hope"]},
{w:"absorb",p:"/əbˈzɔːb/",pos:"v.",cn:"吸收；理解；使专心",ex:"Plants absorb carbon dioxide from the air.",excn:"植物从空气中吸收二氧化碳。",col:["be absorbed in","absorb nutrients"]},
{w:"abstract",p:"/ˈæbstrækt/",pos:"a./n.",cn:"抽象的；摘要",ex:"It is hard for children to grasp such abstract ideas.",excn:"孩子很难理解这样抽象的概念。",col:["abstract concept","in the abstract"]},
{w:"abundant",p:"/əˈbʌndənt/",pos:"a.",cn:"丰富的，充裕的",ex:"The region is abundant in natural resources.",excn:"该地区自然资源丰富。",col:["abundant in","abundant evidence"]},
{w:"accelerate",p:"/əkˈseləreɪt/",pos:"v.",cn:"加速，促进",ex:"New technology has accelerated the pace of change.",excn:"新技术加快了变化的步伐。",col:["accelerate growth","accelerate the process"]},
{w:"access",p:"/ˈækses/",pos:"n./v.",cn:"进入；使用权；访问",ex:"Students have free access to the library database.",excn:"学生可以免费使用图书馆数据库。",col:["have access to","easy access"]},
{w:"accomplish",p:"/əˈkʌmplɪʃ/",pos:"v.",cn:"完成，实现",ex:"She accomplished the task ahead of schedule.",excn:"她提前完成了任务。",col:["accomplish a goal","accomplish the task"]},
{w:"accurate",p:"/ˈækjərət/",pos:"a.",cn:"准确的，精确的",ex:"The report gives an accurate picture of the situation.",excn:"这份报告准确地反映了情况。",col:["accurate data","be accurate in"]},
{w:"acquire",p:"/əˈkwaɪə/",pos:"v.",cn:"获得，取得；习得",ex:"Children acquire language without formal teaching.",excn:"儿童无需正式教学就能习得语言。",col:["acquire knowledge","acquire a skill"]},
{w:"adapt",p:"/əˈdæpt/",pos:"v.",cn:"适应；改编",ex:"It took him a month to adapt to the new climate.",excn:"他花了一个月才适应新的气候。",col:["adapt to","adapt from"]},
{w:"adequate",p:"/ˈædɪkwət/",pos:"a.",cn:"足够的；适当的",ex:"The room was small but adequate for one person.",excn:"房间不大，但一个人住够了。",col:["adequate for","adequate supply"]},
{w:"adjust",p:"/əˈdʒʌst/",pos:"v.",cn:"调整，调节；适应",ex:"You can adjust the volume with these buttons.",excn:"你可以用这些按钮调节音量。",col:["adjust to","adjust the settings"]},
{w:"balance",p:"/ˈbæləns/",pos:"n./v.",cn:"平衡；余额；权衡",ex:"It is not easy to balance work and family life.",excn:"平衡工作与家庭生活并不容易。",col:["keep a balance","balance A against B"]},
{w:"barrier",p:"/ˈbæriə/",pos:"n.",cn:"障碍；屏障",ex:"Language can be a barrier to communication.",excn:"语言可能成为交流的障碍。",col:["language barrier","break down barriers"]},
{w:"benefit",p:"/ˈbenɪfɪt/",pos:"n./v.",cn:"利益，好处；使受益",ex:"Both sides will benefit from the agreement.",excn:"双方都将从这项协议中获益。",col:["benefit from","for the benefit of"]},
{w:"bias",p:"/ˈbaɪəs/",pos:"n./v.",cn:"偏见；使有偏见",ex:"The report was criticized for its obvious bias.",excn:"这份报告因明显的偏见而受到批评。",col:["bias against","have a bias towards"]},
{w:"boost",p:"/buːst/",pos:"v./n.",cn:"促进，提高；增长",ex:"The policy is designed to boost consumer confidence.",excn:"这项政策旨在提振消费者信心。",col:["boost the economy","a boost to"]},
{w:"burden",p:"/ˈbɜːdn/",pos:"n./v.",cn:"负担；使负重",ex:"High tuition fees are a heavy burden for many families.",excn:"高昂的学费对许多家庭来说是沉重的负担。",col:["bear the burden","a financial burden"]},
{w:"capacity",p:"/kəˈpæsəti/",pos:"n.",cn:"容量；能力；职位",ex:"The stadium has a seating capacity of 60,000.",excn:"这座体育场可容纳六万人。",col:["capacity for","at full capacity"]},
{w:"category",p:"/ˈkætəɡəri/",pos:"n.",cn:"类别，范畴",ex:"These books fall into three broad categories.",excn:"这些书可分为三大类。",col:["fall into a category","a broad category"]},
{w:"cease",p:"/siːs/",pos:"v.",cn:"停止，终止",ex:"The factory ceased production last year.",excn:"这家工厂去年停止了生产。",col:["cease to exist","cease doing"]},
{w:"challenge",p:"/ˈtʃælɪndʒ/",pos:"n./v.",cn:"挑战；质疑",ex:"Rising costs pose a serious challenge to small firms.",excn:"成本上升给小公司带来了严峻挑战。",col:["pose a challenge","meet the challenge"]},
{w:"circumstance",p:"/ˈsɜːkəmstəns/",pos:"n.",cn:"环境，情况",ex:"Under no circumstances should you lend him money.",excn:"在任何情况下你都不该借钱给他。",col:["under the circumstances","in no circumstances"]},
{w:"cite",p:"/saɪt/",pos:"v.",cn:"引用；举例",ex:"The author cites several studies to support his view.",excn:"作者引用了几项研究来支持自己的观点。",col:["cite an example","cite sources"]},
{w:"claim",p:"/kleɪm/",pos:"v./n.",cn:"声称；要求；主张",ex:"He claims to have finished the work himself.",excn:"他声称这份工作是他自己完成的。",col:["claim that","lay claim to"]},
{w:"commit",p:"/kəˈmɪt/",pos:"v.",cn:"犯（错、罪）；承诺；投入",ex:"The company is committed to reducing waste.",excn:"这家公司致力于减少浪费。",col:["be committed to","commit a mistake"]},
{w:"compensate",p:"/ˈkɒmpenseɪt/",pos:"v.",cn:"补偿，弥补；赔偿",ex:"Nothing can compensate for the loss of a friend.",excn:"失去朋友是任何东西都无法弥补的。",col:["compensate for","compensate sb. for sth."]},
{w:"compete",p:"/kəmˈpiːt/",pos:"v.",cn:"竞争，比赛",ex:"Small shops find it hard to compete with supermarkets.",excn:"小店很难与超市竞争。",col:["compete with","compete for"]},
{w:"complex",p:"/ˈkɒmpleks/",pos:"a./n.",cn:"复杂的；综合体",ex:"The problem is far more complex than it appears.",excn:"这个问题比看起来复杂得多。",col:["a complex issue","complex system"]},
{w:"concentrate",p:"/ˈkɒnsntreɪt/",pos:"v.",cn:"集中；专心",ex:"It is hard to concentrate in a noisy room.",excn:"在嘈杂的房间里很难集中注意力。",col:["concentrate on","concentrate one's attention"]},
{w:"conclude",p:"/kənˈkluːd/",pos:"v.",cn:"得出结论；结束",ex:"The study concluded that exercise improves memory.",excn:"该研究得出结论：运动能改善记忆力。",col:["conclude that","conclude with"]},
{w:"conduct",p:"/kənˈdʌkt/",pos:"v./n.",cn:"进行；实施；行为",ex:"The survey was conducted among 2,000 students.",excn:"这项调查在两千名学生中进行。",col:["conduct a survey","conduct oneself"]},
{w:"confirm",p:"/kənˈfɜːm/",pos:"v.",cn:"确认；证实",ex:"Please confirm your booking by email.",excn:"请通过邮件确认您的预订。",col:["confirm that","confirm a reservation"]},
{w:"conflict",p:"/ˈkɒnflɪkt/",pos:"n./v.",cn:"冲突；矛盾",ex:"There is a conflict between the two sets of data.",excn:"两组数据之间存在矛盾。",col:["in conflict with","resolve a conflict"]},
{w:"consequence",p:"/ˈkɒnsɪkwəns/",pos:"n.",cn:"结果，后果",ex:"He had to face the consequences of his decision.",excn:"他不得不面对自己决定的后果。",col:["as a consequence","face the consequences"]},
{w:"decline",p:"/dɪˈklaɪn/",pos:"v./n.",cn:"下降；衰退；婉拒",ex:"Sales declined sharply in the second quarter.",excn:"第二季度销售额大幅下降。",col:["decline to do","a sharp decline"]},
{w:"dedicate",p:"/ˈdedɪkeɪt/",pos:"v.",cn:"致力于；奉献",ex:"She has dedicated her life to teaching.",excn:"她把一生献给了教学。",col:["dedicate oneself to","be dedicated to"]},
{w:"define",p:"/dɪˈfaɪn/",pos:"v.",cn:"定义；界定",ex:"The term is difficult to define precisely.",excn:"这个术语很难精确定义。",col:["define as","clearly defined"]},
{w:"demonstrate",p:"/ˈdemənstreɪt/",pos:"v.",cn:"证明；演示；示范",ex:"The results demonstrate the value of early treatment.",excn:"结果证明了早期治疗的价值。",col:["demonstrate that","demonstrate how to"]},
{w:"deny",p:"/dɪˈnaɪ/",pos:"v.",cn:"否认；拒绝给予",ex:"He denied any knowledge of the plan.",excn:"他否认知道这个计划。",col:["deny doing","deny sb. sth."]},
{w:"derive",p:"/dɪˈraɪv/",pos:"v.",cn:"取得；源于",ex:"She derives great pleasure from painting.",excn:"她从绘画中获得极大乐趣。",col:["derive from","be derived from"]},
{w:"deserve",p:"/dɪˈzɜːv/",pos:"v.",cn:"值得，应得",ex:"The team deserved to win after such effort.",excn:"付出这样的努力之后，这支队伍理应获胜。",col:["deserve to do","deserve attention"]},
{w:"determine",p:"/dɪˈtɜːmɪn/",pos:"v.",cn:"决定；查明；下决心",ex:"The result will determine what we do next.",excn:"结果将决定我们接下来做什么。",col:["be determined to","determine whether"]},
{w:"device",p:"/dɪˈvaɪs/",pos:"n.",cn:"装置，设备；手段",ex:"The device measures the air quality every minute.",excn:"这个装置每分钟测量一次空气质量。",col:["a mobile device","leave sb. to their own devices"]},
{w:"devote",p:"/dɪˈvəʊt/",pos:"v.",cn:"把…奉献给；专心于",ex:"He devoted most of his free time to reading.",excn:"他把大部分空闲时间都用于读书。",col:["devote to","devote oneself to"]},
{w:"diminish",p:"/dɪˈmɪnɪʃ/",pos:"v.",cn:"减少；削弱",ex:"The pain gradually diminished over two weeks.",excn:"两周内疼痛逐渐减轻。",col:["diminish the risk","diminishing returns"]},
{w:"distinguish",p:"/dɪˈstɪŋɡwɪʃ/",pos:"v.",cn:"区分，辨别；使杰出",ex:"Children must learn to distinguish fact from opinion.",excn:"孩子必须学会区分事实与观点。",col:["distinguish A from B","distinguish between"]},
{w:"distribute",p:"/dɪˈstrɪbjuːt/",pos:"v.",cn:"分配；分发；分布",ex:"The books were distributed free of charge.",excn:"这些书是免费发放的。",col:["distribute to","be widely distributed"]},
{w:"diverse",p:"/daɪˈvɜːs/",pos:"a.",cn:"多种多样的；不同的",ex:"The city has a diverse population.",excn:"这座城市的人口构成十分多元。",col:["diverse culture","a diverse range of"]},
{w:"domestic",p:"/dəˈmestɪk/",pos:"a.",cn:"家庭的；国内的",ex:"Domestic travel grew faster than overseas travel.",excn:"国内旅游增长快于出境旅游。",col:["domestic market","domestic violence"]},
{w:"dominate",p:"/ˈdɒmɪneɪt/",pos:"v.",cn:"支配，主导；占优势",ex:"A few large firms dominate the market.",excn:"少数几家大公司主导着市场。",col:["dominate the market","be dominated by"]},
{w:"eager",p:"/ˈiːɡə/",pos:"a.",cn:"渴望的，热切的",ex:"She was eager to learn how the machine worked.",excn:"她急切地想知道这台机器如何运转。",col:["be eager to do","eager for"]},
{w:"efficient",p:"/ɪˈfɪʃnt/",pos:"a.",cn:"高效的；效率高的",ex:"The new system is far more efficient than the old one.",excn:"新系统比旧系统效率高得多。",col:["energy efficient","efficient use of"]},
{w:"eliminate",p:"/ɪˈlɪmɪneɪt/",pos:"v.",cn:"消除；淘汰",ex:"The new treatment can eliminate most of the pain.",excn:"新的治疗方法可以消除大部分疼痛。",col:["eliminate the risk","be eliminated from"]},
{w:"emerge",p:"/ɪˈmɜːdʒ/",pos:"v.",cn:"出现，浮现；显露",ex:"A clear pattern emerged from the data.",excn:"数据中浮现出一个清晰的规律。",col:["emerge from","it emerged that"]},
{w:"emphasize",p:"/ˈemfəsaɪz/",pos:"v.",cn:"强调，着重",ex:"The teacher emphasized the importance of practice.",excn:"老师强调了练习的重要性。",col:["emphasize the need","emphasize that"]},
{w:"enable",p:"/ɪˈneɪbl/",pos:"v.",cn:"使能够；使成为可能",ex:"The app enables users to track their spending.",excn:"这款应用让用户可以记录开支。",col:["enable sb. to do","enable access"]},
{w:"encounter",p:"/ɪnˈkaʊntə/",pos:"v./n.",cn:"遇到；遭遇",ex:"We encountered several problems during the test.",excn:"测试过程中我们遇到了几个问题。",col:["encounter difficulties","a chance encounter"]},
{w:"endure",p:"/ɪnˈdjʊə/",pos:"v.",cn:"忍受，容忍；持续",ex:"She could not endure the noise any longer.",excn:"她再也无法忍受那种噪音了。",col:["endure pain","endure for years"]},
{w:"enhance",p:"/ɪnˈhɑːns/",pos:"v.",cn:"提高，增强",ex:"Reading widely can enhance your writing skills.",excn:"广泛阅读能提高你的写作能力。",col:["enhance the quality","enhance efficiency"]},
{w:"enormous",p:"/ɪˈnɔːməs/",pos:"a.",cn:"巨大的，庞大的",ex:"The project required an enormous amount of money.",excn:"这个项目需要巨额资金。",col:["an enormous amount of","enormous pressure"]},
{w:"ensure",p:"/ɪnˈʃʊə/",pos:"v.",cn:"确保，保证",ex:"Please ensure that all windows are closed.",excn:"请确保所有窗户都已关好。",col:["ensure that","ensure safety"]},
{w:"essential",p:"/ɪˈsenʃl/",pos:"a./n.",cn:"必要的；本质的；要素",ex:"Water is essential to all forms of life.",excn:"水对一切生命形式都必不可少。",col:["essential to","it is essential that"]},
{w:"facilitate",p:"/fəˈsɪlɪteɪt/",pos:"v.",cn:"促进；使便利",ex:"The new road will facilitate trade between the two towns.",excn:"这条新路将促进两镇之间的贸易。",col:["facilitate the process","facilitate communication"]},
{w:"factor",p:"/ˈfæktə/",pos:"n.",cn:"因素，要素",ex:"Cost is only one factor in the decision.",excn:"成本只是决策中的一个因素。",col:["a key factor","take into account all factors"]},
{w:"feature",p:"/ˈfiːtʃə/",pos:"n./v.",cn:"特征；以…为特色",ex:"The main feature of the design is its simplicity.",excn:"这个设计的主要特点是简洁。",col:["a key feature","feature prominently"]},
{w:"finance",p:"/ˈfaɪnæns/",pos:"n./v.",cn:"财政；为…提供资金",ex:"The project is financed by the local government.",excn:"该项目由当地政府提供资金。",col:["public finance","finance a project"]},
{w:"flexible",p:"/ˈfleksəbl/",pos:"a.",cn:"灵活的；可弯曲的",ex:"Workers want more flexible working hours.",excn:"员工希望工作时间更灵活。",col:["flexible hours","be flexible about"]},
{w:"focus",p:"/ˈfəʊkəs/",pos:"v./n.",cn:"集中；焦点，重点",ex:"This chapter focuses on the causes of the problem.",excn:"本章重点讨论问题的成因。",col:["focus on","come into focus"]},
{w:"forecast",p:"/ˈfɔːkɑːst/",pos:"n./v.",cn:"预报；预测",ex:"The forecast says it will rain tomorrow.",excn:"预报说明天会下雨。",col:["weather forecast","forecast growth"]},
{w:"formal",p:"/ˈfɔːml/",pos:"a.",cn:"正式的；形式的",ex:"You should write a formal letter of complaint.",excn:"你应该写一封正式的投诉信。",col:["formal education","formal occasion"]},
{w:"former",p:"/ˈfɔːmə/",pos:"a.",cn:"以前的；前者的",ex:"The former manager now works for a rival company.",excn:"前任经理现在为一家竞争对手工作。",col:["the former","in former times"]},
{w:"foundation",p:"/faʊnˈdeɪʃn/",pos:"n.",cn:"基础；基金会；创建",ex:"Trust is the foundation of any relationship.",excn:"信任是任何关系的基础。",col:["lay the foundation for","on a solid foundation"]},
{w:"frequent",p:"/ˈfriːkwənt/",pos:"a.",cn:"频繁的，经常的",ex:"Frequent breaks help you stay focused.",excn:"频繁休息有助于保持专注。",col:["frequent visits","a frequent problem"]},
{w:"function",p:"/ˈfʌŋkʃn/",pos:"n./v.",cn:"功能；运转",ex:"The heart's main function is to pump blood.",excn:"心脏的主要功能是泵血。",col:["function as","a key function"]},
{w:"generate",p:"/ˈdʒenəreɪt/",pos:"v.",cn:"产生，引起；发电",ex:"The plant generates enough power for 10,000 homes.",excn:"这座电厂发的电足够一万户家庭使用。",col:["generate electricity","generate interest"]},
{w:"genuine",p:"/ˈdʒenjuɪn/",pos:"a.",cn:"真正的；真诚的",ex:"She showed a genuine interest in our work.",excn:"她对我们的工作表现出真正的兴趣。",col:["genuine concern","a genuine article"]},
{w:"gradual",p:"/ˈɡrædʒuəl/",pos:"a.",cn:"逐渐的，逐步的",ex:"There has been a gradual improvement in air quality.",excn:"空气质量逐步改善。",col:["a gradual change","gradual process"]},
{w:"grasp",p:"/ɡrɑːsp/",pos:"v./n.",cn:"抓住；领会；掌握",ex:"He quickly grasped the main idea of the article.",excn:"他很快领会了文章的主旨。",col:["grasp the meaning","within one's grasp"]},
{w:"guarantee",p:"/ˌɡærənˈtiː/",pos:"v./n.",cn:"保证，担保",ex:"Hard work does not guarantee success.",excn:"努力并不保证成功。",col:["guarantee that","under guarantee"]},
{w:"handle",p:"/ˈhændl/",pos:"v./n.",cn:"处理；应付；把手",ex:"She handled the complaint calmly.",excn:"她冷静地处理了这起投诉。",col:["handle a problem","handle with care"]},
{w:"hesitate",p:"/ˈhezɪteɪt/",pos:"v.",cn:"犹豫，迟疑",ex:"Do not hesitate to ask if you need help.",excn:"如果需要帮助，请不要犹豫，尽管开口。",col:["hesitate to do","hesitate about"]},
{w:"highlight",p:"/ˈhaɪlaɪt/",pos:"v./n.",cn:"强调；突出；最精彩部分",ex:"The report highlights the gap between rich and poor.",excn:"报告强调了贫富差距。",col:["highlight the importance","the highlight of"]},
{w:"identify",p:"/aɪˈdentɪfaɪ/",pos:"v.",cn:"识别；确认；认同",ex:"Researchers identified three main causes of the failure.",excn:"研究者确认了失败的三个主要原因。",col:["identify with","identify the cause"]},
{w:"ignore",p:"/ɪɡˈnɔː/",pos:"v.",cn:"忽视，不理会",ex:"He ignored the warning and went on.",excn:"他无视警告，继续下去。",col:["ignore the fact","completely ignore"]},
{w:"illustrate",p:"/ˈɪləstreɪt/",pos:"v.",cn:"说明，阐明；举例",ex:"The chart illustrates how prices have changed.",excn:"这张图表说明了价格的变化情况。",col:["illustrate the point","as illustrated by"]},
{w:"impose",p:"/ɪmˈpəʊz/",pos:"v.",cn:"强加；征收",ex:"The government imposed a new tax on tobacco.",excn:"政府对烟草征收了新税。",col:["impose on","impose a ban"]},
{w:"indicate",p:"/ˈɪndɪkeɪt/",pos:"v.",cn:"表明；指示",ex:"The survey indicates a change in public opinion.",excn:"调查显示公众意见发生了变化。",col:["indicate that","as indicated above"]},
{w:"individual",p:"/ˌɪndɪˈvɪdʒuəl/",pos:"n./a.",cn:"个人；个别的",ex:"Each individual has different learning habits.",excn:"每个人都有不同的学习习惯。",col:["individual needs","as an individual"]},
{w:"inevitable",p:"/ɪnˈevɪtəbl/",pos:"a.",cn:"不可避免的，必然的",ex:"Some delay is inevitable in such a large project.",excn:"这么大的项目出现一些延误是不可避免的。",col:["it is inevitable that","an inevitable result"]},
{w:"influence",p:"/ˈɪnfluəns/",pos:"n./v.",cn:"影响，作用",ex:"Parents have a strong influence on their children.",excn:"父母对孩子有很大的影响。",col:["have an influence on","under the influence of"]},
{w:"initial",p:"/ɪˈnɪʃl/",pos:"a./n.",cn:"最初的；首字母",ex:"The initial results were disappointing.",excn:"最初的结果令人失望。",col:["initial stage","initial reaction"]},
{w:"insight",p:"/ˈɪnsaɪt/",pos:"n.",cn:"洞察力；深入了解",ex:"The book offers fresh insight into modern life.",excn:"这本书对现代生活提出了新的见解。",col:["gain insight into","a valuable insight"]},
{w:"justify",p:"/ˈdʒʌstɪfaɪ/",pos:"v.",cn:"证明…正当；为…辩护",ex:"Nothing can justify such rudeness.",excn:"任何理由都无法为这种无礼辩解。",col:["justify doing","be justified in"]},
{w:"keen",p:"/kiːn/",pos:"a.",cn:"热衷的；敏锐的；强烈的",ex:"He is keen on outdoor sports.",excn:"他热衷于户外运动。",col:["be keen on","a keen interest"]},
{w:"label",p:"/ˈleɪbl/",pos:"n./v.",cn:"标签；贴标签；把…称为",ex:"The bottle carries a warning label.",excn:"这个瓶子上贴有警示标签。",col:["a warning label","label as"]},
{w:"launch",p:"/lɔːntʃ/",pos:"v./n.",cn:"发起；发射；推出",ex:"The company will launch a new product next month.",excn:"公司下个月将推出一款新产品。",col:["launch a campaign","product launch"]},
{w:"legal",p:"/ˈliːɡl/",pos:"a.",cn:"法律的；合法的",ex:"You should seek legal advice before signing.",excn:"签字前你应该寻求法律意见。",col:["legal system","take legal action"]},
{w:"liberal",p:"/ˈlɪbərəl/",pos:"a.",cn:"开明的；自由的；慷慨的",ex:"He holds fairly liberal views on education.",excn:"他在教育问题上持相当开明的观点。",col:["liberal arts","a liberal attitude"]},
{w:"locate",p:"/ləʊˈkeɪt/",pos:"v.",cn:"位于；找出…的位置",ex:"The hotel is located near the station.",excn:"这家酒店位于车站附近。",col:["be located in","locate a problem"]},
{w:"maintain",p:"/meɪnˈteɪn/",pos:"v.",cn:"维持；保养；坚持认为",ex:"It is important to maintain a healthy diet.",excn:"保持健康的饮食很重要。",col:["maintain a balance","maintain that"]},
{w:"major",p:"/ˈmeɪdʒə/",pos:"a./n.",cn:"主要的；专业",ex:"The major cause of the accident was human error.",excn:"这起事故的主要原因是人为失误。",col:["a major role","major in"]},
{w:"margin",p:"/ˈmɑːdʒɪn/",pos:"n.",cn:"页边空白；差额；余地",ex:"She won the race by a narrow margin.",excn:"她以微弱优势赢得了比赛。",col:["by a narrow margin","profit margin"]},
{w:"mature",p:"/məˈtʃʊə/",pos:"a./v.",cn:"成熟的；成熟，长成",ex:"He is very mature for his age.",excn:"就他的年龄来说，他相当成熟。",col:["mature for one's age","a mature attitude"]},
{w:"measure",p:"/ˈmeʒə/",pos:"v./n.",cn:"测量；衡量；措施",ex:"The government took measures to control prices.",excn:"政府采取措施控制物价。",col:["take measures","measure up to"]},
{w:"modify",p:"/ˈmɒdɪfaɪ/",pos:"v.",cn:"修改；调整；缓和",ex:"The design was modified to reduce noise.",excn:"为降低噪音，设计做了修改。",col:["modify the plan","slightly modified"]},
{w:"monitor",p:"/ˈmɒnɪtə/",pos:"v./n.",cn:"监测；监控；显示器",ex:"Doctors monitored his heart rate all night.",excn:"医生整夜监测他的心率。",col:["monitor progress","closely monitor"]},
{w:"negative",p:"/ˈneɡətɪv/",pos:"a./n.",cn:"负面的；否定的",ex:"Too much screen time has a negative effect on sleep.",excn:"屏幕时间过长对睡眠有负面影响。",col:["negative effect","negative attitude"]},
{w:"neglect",p:"/nɪˈɡlekt/",pos:"v./n.",cn:"忽视，疏忽",ex:"He neglected his health while working abroad.",excn:"他在国外工作时忽视了自己的健康。",col:["neglect to do","neglect one's duty"]},
{w:"negotiate",p:"/nɪˈɡəʊʃieɪt/",pos:"v.",cn:"谈判，协商",ex:"The two sides are negotiating a new contract.",excn:"双方正在协商一份新合同。",col:["negotiate with","negotiate a deal"]},
{w:"notion",p:"/ˈnəʊʃn/",pos:"n.",cn:"观念，看法；概念",ex:"He rejected the notion that money brings happiness.",excn:"他不认同金钱带来幸福这一观念。",col:["the notion that","have no notion of"]},
{w:"numerous",p:"/ˈnjuːmərəs/",pos:"a.",cn:"众多的，许多的",ex:"Numerous studies support this conclusion.",excn:"大量研究支持这一结论。",col:["numerous times","on numerous occasions"]},
{w:"objective",p:"/əbˈdʒektɪv/",pos:"n./a.",cn:"目标；客观的",ex:"A good report should stay objective.",excn:"一份好的报告应当保持客观。",col:["achieve an objective","objective evidence"]},
{w:"obtain",p:"/əbˈteɪn/",pos:"v.",cn:"获得，得到",ex:"You must obtain permission before entering.",excn:"进入前你必须获得许可。",col:["obtain permission","obtain information"]},
{w:"obvious",p:"/ˈɒbviəs/",pos:"a.",cn:"明显的，显而易见的",ex:"It was obvious that he had not read the book.",excn:"很明显他没读过这本书。",col:["it is obvious that","for obvious reasons"]},
{w:"occupy",p:"/ˈɒkjupaɪ/",pos:"v.",cn:"占据；占用；使忙碌",ex:"The books occupy most of the shelf.",excn:"这些书占了书架的大部分空间。",col:["be occupied with","occupy a position"]},
{w:"occur",p:"/əˈkɜː/",pos:"v.",cn:"发生；出现；想到",ex:"The idea occurred to her on the way home.",excn:"她在回家路上想到了这个主意。",col:["occur to sb.","occur frequently"]},
{w:"operate",p:"/ˈɒpəreɪt/",pos:"v.",cn:"操作；运转；经营",ex:"Only trained staff can operate this machine.",excn:"只有受过培训的员工才能操作这台机器。",col:["operate on","operate a business"]},
{w:"oppose",p:"/əˈpəʊz/",pos:"v.",cn:"反对，反抗",ex:"Local residents oppose the new airport.",excn:"当地居民反对修建新机场。",col:["oppose doing","be opposed to"]},
{w:"participate",p:"/pɑːˈtɪsɪpeɪt/",pos:"v.",cn:"参加，参与",ex:"All students are encouraged to participate in the debate.",excn:"鼓励所有学生参加这场辩论。",col:["participate in","actively participate"]},
{w:"perceive",p:"/pəˈsiːv/",pos:"v.",cn:"察觉；认为；理解",ex:"Many people perceive the change as a threat.",excn:"许多人把这一变化视为威胁。",col:["perceive as","perceive a difference"]},
{w:"permanent",p:"/ˈpɜːmənənt/",pos:"a.",cn:"永久的，长期的",ex:"He finally found a permanent job.",excn:"他终于找到了一份长期工作。",col:["permanent damage","a permanent position"]},
{w:"persist",p:"/pəˈsɪst/",pos:"v.",cn:"坚持；持续",ex:"If the pain persists, see a doctor.",excn:"如果疼痛持续，要去看医生。",col:["persist in","persist with"]},
{w:"phenomenon",p:"/fəˈnɒmɪnən/",pos:"n.",cn:"现象；非凡的人或事",ex:"Migration is a worldwide phenomenon.",excn:"人口流动是一个全球性现象。",col:["a natural phenomenon","a social phenomenon"]},
{w:"policy",p:"/ˈpɒləsi/",pos:"n.",cn:"政策，方针；保单",ex:"The school has a strict policy on lateness.",excn:"学校对迟到有严格的规定。",col:["carry out a policy","policy maker"]},
{w:"positive",p:"/ˈpɒzətɪv/",pos:"a.",cn:"积极的；肯定的；明确的",ex:"Exercise has a positive effect on mood.",excn:"运动对情绪有积极影响。",col:["positive attitude","be positive about"]},
{w:"potential",p:"/pəˈtenʃl/",pos:"a./n.",cn:"潜在的；潜力",ex:"She has the potential to become a good writer.",excn:"她有成为好作家的潜力。",col:["potential customer","reach one's potential"]},
{w:"precise",p:"/prɪˈsaɪs/",pos:"a.",cn:"精确的；确切的",ex:"Can you give me the precise time of the call?",excn:"你能告诉我通话的确切时间吗？",col:["to be precise","precise information"]},
{w:"predict",p:"/prɪˈdɪkt/",pos:"v.",cn:"预测，预言",ex:"No one can predict how the market will move.",excn:"没人能预测市场会如何变动。",col:["predict that","hard to predict"]},
{w:"preserve",p:"/prɪˈzɜːv/",pos:"v.",cn:"保护；保存；维持",ex:"We must preserve these old buildings.",excn:"我们必须保护这些老建筑。",col:["preserve the environment","preserve traditions"]},
{w:"qualify",p:"/ˈkwɒlɪfaɪ/",pos:"v.",cn:"使合格；取得资格",ex:"She qualified as a doctor last year.",excn:"她去年取得了医生资格。",col:["qualify for","be qualified to do"]},
{w:"quote",p:"/kwəʊt/",pos:"v./n.",cn:"引用；报价",ex:"He quoted a line from Shakespeare.",excn:"他引用了莎士比亚的一句话。",col:["quote from","a quote from"]},
{w:"range",p:"/reɪndʒ/",pos:"n./v.",cn:"范围；一系列；变动",ex:"Prices range from 20 to 200 yuan.",excn:"价格从二十元到两百元不等。",col:["a wide range of","range from A to B"]},
{w:"react",p:"/riˈækt/",pos:"v.",cn:"反应；起化学反应",ex:"How did she react to the news?",excn:"她对这个消息有什么反应？",col:["react to","react against"]},
{w:"recall",p:"/rɪˈkɔːl/",pos:"v.",cn:"回忆；召回",ex:"I cannot recall exactly what he said.",excn:"我记不清他到底说了什么。",col:["recall doing","as far as I can recall"]},
{w:"recognize",p:"/ˈrekəɡnaɪz/",pos:"v.",cn:"认出；承认；认可",ex:"I did not recognize him without his glasses.",excn:"他没戴眼镜，我没认出他来。",col:["recognize as","be recognized for"]},
{w:"recommend",p:"/ˌrekəˈmend/",pos:"v.",cn:"推荐；建议",ex:"I recommend reading the book twice.",excn:"我建议这本书读两遍。",col:["recommend doing","highly recommend"]},
{w:"reduce",p:"/rɪˈdjuːs/",pos:"v.",cn:"减少，降低",ex:"Walking to work reduces your carbon footprint.",excn:"步行上班可以减少碳足迹。",col:["reduce to","reduce the risk of"]},
{w:"refer",p:"/rɪˈfɜː/",pos:"v.",cn:"提到；参考；查阅",ex:"He referred to the report several times.",excn:"他多次提到这份报告。",col:["refer to","refer to as"]},
{w:"reflect",p:"/rɪˈflekt/",pos:"v.",cn:"反映；反射；反思",ex:"The figures reflect a real change in habits.",excn:"这些数字反映了习惯上的真实变化。",col:["reflect on","be reflected in"]},
{w:"secure",p:"/sɪˈkjʊə/",pos:"a./v.",cn:"安全的；获得；使牢固",ex:"She secured a place at a top university.",excn:"她在一所顶尖大学获得了一个名额。",col:["secure a job","feel secure"]},
{w:"sensitive",p:"/ˈsensətɪv/",pos:"a.",cn:"敏感的；体贴的",ex:"He is very sensitive to criticism.",excn:"他对批评非常敏感。",col:["be sensitive to","a sensitive issue"]},
{w:"significant",p:"/sɪɡˈnɪfɪkənt/",pos:"a.",cn:"重要的；显著的",ex:"There has been a significant rise in prices.",excn:"物价出现了显著上涨。",col:["a significant increase","statistically significant"]},
{w:"specific",p:"/spəˈsɪfɪk/",pos:"a.",cn:"具体的；特定的",ex:"Could you be more specific about the problem?",excn:"你能把问题说得更具体一些吗？",col:["specific to","a specific example"]},
{w:"strategy",p:"/ˈstrætədʒi/",pos:"n.",cn:"策略，战略",ex:"The company needs a new marketing strategy.",excn:"公司需要新的营销策略。",col:["a long-term strategy","develop a strategy"]},
{w:"tolerate",p:"/ˈtɒləreɪt/",pos:"v.",cn:"容忍，忍受",ex:"The teacher will not tolerate cheating.",excn:"老师不会容忍作弊。",col:["tolerate doing","cannot tolerate"]},
{w:"transform",p:"/trænsˈfɔːm/",pos:"v.",cn:"改变，转变",ex:"The internet has transformed the way we learn.",excn:"互联网改变了我们的学习方式。",col:["transform into","be transformed by"]},
{w:"unique",p:"/juˈniːk/",pos:"a.",cn:"独特的，唯一的",ex:"Every fingerprint is unique.",excn:"每个指纹都是独一无二的。",col:["unique to","a unique opportunity"]},
{w:"vary",p:"/ˈveəri/",pos:"v.",cn:"变化，不同",ex:"Prices vary from shop to shop.",excn:"各家商店的价格不同。",col:["vary from","vary in size"]},
{w:"verify",p:"/ˈverɪfaɪ/",pos:"v.",cn:"核实，验证",ex:"We need to verify the accuracy of the figures.",excn:"我们需要核实这些数字的准确性。",col:["verify the facts","independently verified"]},
{w:"vital",p:"/ˈvaɪtl/",pos:"a.",cn:"至关重要的；生命的",ex:"Sleep is vital to good health.",excn:"睡眠对健康至关重要。",col:["vital to","play a vital role"]},
{w:"voluntary",p:"/ˈvɒləntri/",pos:"a.",cn:"自愿的；志愿的",ex:"She does voluntary work at the hospital.",excn:"她在一家医院做志愿工作。",col:["voluntary work","on a voluntary basis"]},
{w:"welfare",p:"/ˈwelfeə/",pos:"n.",cn:"福利；幸福",ex:"The government spends more on welfare than before.",excn:"政府在福利方面的支出比以前更多。",col:["social welfare","animal welfare"]},
{w:"widespread",p:"/ˈwaɪdspred/",pos:"a.",cn:"广泛的，普遍的",ex:"The belief is widespread among young people.",excn:"这种看法在年轻人中很普遍。",col:["widespread use","widespread concern"]},
{w:"witness",p:"/ˈwɪtnəs/",pos:"n./v.",cn:"目击者；目睹",ex:"The past decade has witnessed rapid change.",excn:"过去十年见证了快速的变化。",col:["witness to","eye witness"]},
{w:"yield",p:"/jiːld/",pos:"v./n.",cn:"产生；屈服；产量",ex:"The experiment yielded surprising results.",excn:"这项实验产生了令人惊讶的结果。",col:["yield to","yield results"]}
];

/* ==== data/cet6.js ==== */
// 六级高频词（精选，例句为真题语境改写）
const cet6_high = [
{w:"abolish",p:"/əˈbɒlɪʃ/",pos:"v.",cn:"废除，取消（制度、法律）",ex:"The country abolished the death penalty in 1998.",excn:"该国于1998年废除了死刑。",col:["abolish slavery","abolish a law"]},
{w:"abrupt",p:"/əˈbrʌpt/",pos:"a.",cn:"突然的；生硬的",ex:"The meeting came to an abrupt end.",excn:"会议突然结束了。",col:["an abrupt change","an abrupt manner"]},
{w:"absurd",p:"/əbˈsɜːd/",pos:"a.",cn:"荒谬的，荒唐的",ex:"It is absurd to blame the weather for the delay.",excn:"把延误归咎于天气是荒唐的。",col:["it is absurd to","an absurd idea"]},
{w:"acute",p:"/əˈkjuːt/",pos:"a.",cn:"严重的；敏锐的；急性的",ex:"The city is facing an acute shortage of housing.",excn:"这座城市正面临严重的住房短缺。",col:["acute shortage","acute pain"]},
{w:"ambiguous",p:"/æmˈbɪɡjuəs/",pos:"a.",cn:"模棱两可的，含糊的",ex:"His answer was deliberately ambiguous.",excn:"他的回答故意含糊其辞。",col:["an ambiguous answer","deliberately ambiguous"]},
{w:"arbitrary",p:"/ˈɑːbɪtrəri/",pos:"a.",cn:"任意的；专断的",ex:"The decision seemed completely arbitrary.",excn:"这个决定看起来完全是武断的。",col:["arbitrary decision","arbitrary power"]},
{w:"bewilder",p:"/bɪˈwɪldə/",pos:"v.",cn:"使迷惑，使不知所措",ex:"The instructions bewildered most of the users.",excn:"这些说明让大多数用户不知所措。",col:["be bewildered by","a bewildering variety"]},
{w:"bizarre",p:"/bɪˈzɑː/",pos:"a.",cn:"古怪的，离奇的",ex:"The story has a rather bizarre ending.",excn:"这个故事有个相当离奇的结局。",col:["a bizarre story","bizarre behaviour"]},
{w:"bolster",p:"/ˈbəʊlstə/",pos:"v.",cn:"支持，加强",ex:"The figures bolster the case for reform.",excn:"这些数据为改革的主张提供了支持。",col:["bolster confidence","bolster the economy"]},
{w:"breach",p:"/briːtʃ/",pos:"n./v.",cn:"违反；缺口；突破",ex:"The company was accused of a breach of contract.",excn:"该公司被指控违约。",col:["breach of contract","a security breach"]},
{w:"brittle",p:"/ˈbrɪtl/",pos:"a.",cn:"易碎的；脆弱的",ex:"Old paper becomes brittle and yellow.",excn:"旧纸张会变脆发黄。",col:["brittle bones","brittle material"]},
{w:"bureaucracy",p:"/bjʊəˈrɒkrəsi/",pos:"n.",cn:"官僚机构；官僚作风",ex:"Too much bureaucracy slows everything down.",excn:"过多的官僚程序让一切都变慢。",col:["government bureaucracy","cut bureaucracy"]},
{w:"candid",p:"/ˈkændɪd/",pos:"a.",cn:"坦率的，直言不讳的",ex:"She gave a candid account of her failures.",excn:"她坦率地讲述了自己的失败。",col:["to be candid","a candid opinion"]},
{w:"casualty",p:"/ˈkæʒuəlti/",pos:"n.",cn:"伤亡人员；受害者",ex:"The storm caused heavy casualties in the region.",excn:"这场风暴在该地区造成了严重伤亡。",col:["heavy casualties","the first casualty of"]},
{w:"cater",p:"/ˈkeɪtə/",pos:"v.",cn:"迎合；提供饮食",ex:"The course caters for students of all levels.",excn:"这门课程适合各个水平的学生。",col:["cater for","cater to"]},
{w:"coherent",p:"/kəʊˈhɪərənt/",pos:"a.",cn:"连贯的；条理清楚的",ex:"He could not give a coherent explanation.",excn:"他给不出一个条理清楚的解释。",col:["a coherent argument","coherent policy"]},
{w:"commodity",p:"/kəˈmɒdəti/",pos:"n.",cn:"商品；有用之物",ex:"Clean water is becoming a scarce commodity.",excn:"干净的水正在成为一种稀缺商品。",col:["a valuable commodity","commodity prices"]},
{w:"compel",p:"/kəmˈpel/",pos:"v.",cn:"强迫，迫使",ex:"Bad weather compelled us to cancel the trip.",excn:"恶劣天气迫使我们取消了旅行。",col:["compel sb. to do","feel compelled to"]},
{w:"consensus",p:"/kənˈsensəs/",pos:"n.",cn:"共识，一致意见",ex:"The committee reached a consensus on the plan.",excn:"委员会就这个方案达成了共识。",col:["reach a consensus","a broad consensus"]},
{w:"decisive",p:"/dɪˈsaɪsɪv/",pos:"a.",cn:"决定性的；果断的",ex:"Her support was decisive in the final vote.",excn:"她的支持在最终投票中起了决定作用。",col:["a decisive role","be decisive about"]},
{w:"deficit",p:"/ˈdefɪsɪt/",pos:"n.",cn:"赤字；不足",ex:"The government is trying to reduce the budget deficit.",excn:"政府正设法减少预算赤字。",col:["trade deficit","a deficit of"]},
{w:"deliberate",p:"/dɪˈlɪbərət/",pos:"a.",cn:"故意的；深思熟虑的",ex:"The damage was clearly deliberate.",excn:"这种破坏显然是故意的。",col:["a deliberate attempt","deliberate choice"]},
{w:"deteriorate",p:"/dɪˈtɪəriəreɪt/",pos:"v.",cn:"恶化，变坏",ex:"His health deteriorated rapidly after the operation.",excn:"手术之后他的健康状况迅速恶化。",col:["deteriorate rapidly","deteriorating conditions"]},
{w:"disclose",p:"/dɪsˈkləʊz/",pos:"v.",cn:"透露，揭露",ex:"The company refused to disclose the figures.",excn:"公司拒绝透露这些数字。",col:["disclose information","refuse to disclose"]},
{w:"drastic",p:"/ˈdræstɪk/",pos:"a.",cn:"剧烈的；极端的",ex:"Drastic measures are needed to cut emissions.",excn:"需要采取激烈措施来减少排放。",col:["drastic measures","a drastic change"]},
{w:"elaborate",p:"/ɪˈlæbərət/",pos:"a./v.",cn:"精心制作的；详述",ex:"He refused to elaborate on his decision.",excn:"他拒绝对自己的决定作进一步说明。",col:["elaborate on","an elaborate plan"]},
{w:"elicit",p:"/ɪˈlɪsɪt/",pos:"v.",cn:"引出，诱出（回应、信息）",ex:"The question elicited a long silence.",excn:"这个问题引来了一阵长久的沉默。",col:["elicit a response","elicit information"]},
{w:"embark",p:"/ɪmˈbɑːk/",pos:"v.",cn:"着手，开始；上船",ex:"She embarked on a career in journalism.",excn:"她开始了新闻业的职业生涯。",col:["embark on","embark upon"]},
{w:"empirical",p:"/ɪmˈpɪrɪkl/",pos:"a.",cn:"经验的；实证的",ex:"There is little empirical evidence for the claim.",excn:"这一说法几乎没有实证依据。",col:["empirical evidence","empirical research"]},
{w:"endorse",p:"/ɪnˈdɔːs/",pos:"v.",cn:"赞同，支持；背书",ex:"Several famous athletes endorse the product.",excn:"几位著名运动员为这款产品代言。",col:["endorse a plan","widely endorsed"]},
{w:"escalate",p:"/ˈeskəleɪt/",pos:"v.",cn:"升级，加剧",ex:"The dispute escalated into a public argument.",excn:"这场争执升级为公开争吵。",col:["escalate into","escalating costs"]},
{w:"fabricate",p:"/ˈfæbrɪkeɪt/",pos:"v.",cn:"捏造；制造",ex:"He fabricated the whole story to avoid punishment.",excn:"为了逃避惩罚，他捏造了整个故事。",col:["fabricate evidence","fabricate a story"]},
{w:"feasible",p:"/ˈfiːzəbl/",pos:"a.",cn:"可行的，行得通的",ex:"It is not feasible to finish the work in one week.",excn:"一周内完成这项工作不可行。",col:["a feasible plan","technically feasible"]},
{w:"fluctuate",p:"/ˈflʌktʃueɪt/",pos:"v.",cn:"波动，起伏",ex:"Prices fluctuate with the seasons.",excn:"价格随季节波动。",col:["fluctuate between","fluctuating prices"]},
{w:"formulate",p:"/ˈfɔːmjuleɪt/",pos:"v.",cn:"制定；构想；阐述",ex:"The team formulated a clear strategy.",excn:"团队制定了一套清晰的策略。",col:["formulate a policy","formulate a plan"]},
{w:"fragile",p:"/ˈfrædʒaɪl/",pos:"a.",cn:"易碎的；脆弱的",ex:"The peace agreement remains fragile.",excn:"这份和平协议依然脆弱。",col:["a fragile economy","fragile peace"]},
{w:"frustrate",p:"/frʌˈstreɪt/",pos:"v.",cn:"使沮丧；阻挠",ex:"The endless delays frustrated everyone.",excn:"无休止的延误让每个人都感到沮丧。",col:["be frustrated with","frustrate a plan"]},
{w:"gauge",p:"/ɡeɪdʒ/",pos:"v./n.",cn:"判断，估计；计量器",ex:"It is hard to gauge public opinion from one poll.",excn:"仅凭一次民调很难判断公众意见。",col:["gauge the mood","pressure gauge"]},
{w:"glamour",p:"/ˈɡlæmə/",pos:"n.",cn:"魅力，诱惑力",ex:"The job lost its glamour after a few months.",excn:"几个月后这份工作就失去了吸引力。",col:["the glamour of","add glamour to"]},
{w:"grief",p:"/ɡriːf/",pos:"n.",cn:"悲伤，悲痛",ex:"She was overcome with grief at the news.",excn:"听到这个消息，她悲痛欲绝。",col:["come to grief","deep grief"]},
{w:"hamper",p:"/ˈhæmpə/",pos:"v.",cn:"妨碍，阻碍",ex:"Bad weather hampered the rescue effort.",excn:"恶劣天气妨碍了救援工作。",col:["hamper progress","be hampered by"]},
{w:"harness",p:"/ˈhɑːnɪs/",pos:"v.",cn:"利用；控制",ex:"The village harnesses solar energy for cooking.",excn:"这个村子利用太阳能做饭。",col:["harness energy","harness technology"]},
{w:"hierarchy",p:"/ˈhaɪərɑːki/",pos:"n.",cn:"等级制度；层级",ex:"Promotion depends on your place in the hierarchy.",excn:"晋升取决于你在等级体系中的位置。",col:["social hierarchy","a strict hierarchy"]},
{w:"hostile",p:"/ˈhɒstaɪl/",pos:"a.",cn:"敌对的；恶劣的",ex:"The proposal met with a hostile reception.",excn:"这项提议遭到了敌意的对待。",col:["be hostile to","a hostile environment"]},
{w:"hypothesis",p:"/haɪˈpɒθəsɪs/",pos:"n.",cn:"假设，假说",ex:"The data do not support this hypothesis.",excn:"数据不支持这一假设。",col:["test a hypothesis","put forward a hypothesis"]},
{w:"identical",p:"/aɪˈdentɪkl/",pos:"a.",cn:"完全相同的",ex:"The two copies are identical in every detail.",excn:"这两份副本在每个细节上都完全相同。",col:["identical to","identical twins"]},
{w:"immense",p:"/ɪˈmens/",pos:"a.",cn:"巨大的，极大的",ex:"The project was completed at immense cost.",excn:"这个项目以巨大的代价完成了。",col:["immense pressure","immense value"]},
{w:"implicit",p:"/ɪmˈplɪsɪt/",pos:"a.",cn:"含蓄的；暗含的",ex:"There was an implicit threat in his words.",excn:"他的话里含有隐含的威胁。",col:["implicit in","an implicit assumption"]},
{w:"incentive",p:"/ɪnˈsentɪv/",pos:"n.",cn:"激励，诱因",ex:"Tax cuts provide an incentive to invest.",excn:"减税为投资提供了激励。",col:["an incentive to do","financial incentive"]},
{w:"indispensable",p:"/ˌɪndɪˈspensəbl/",pos:"a.",cn:"不可或缺的",ex:"A dictionary is indispensable for language learners.",excn:"词典对语言学习者来说不可或缺。",col:["indispensable to","an indispensable tool"]},
{w:"inhibit",p:"/ɪnˈhɪbɪt/",pos:"v.",cn:"抑制，阻止",ex:"Fear of failure can inhibit creativity.",excn:"对失败的恐惧会抑制创造力。",col:["inhibit growth","inhibit sb. from"]},
{w:"jeopardize",p:"/ˈdʒepədaɪz/",pos:"v.",cn:"危及，损害",ex:"Such careless remarks could jeopardize the talks.",excn:"这样轻率的言论可能危及会谈。",col:["jeopardize the future","jeopardize safety"]},
{w:"legitimate",p:"/lɪˈdʒɪtɪmət/",pos:"a.",cn:"合法的；合理的",ex:"They have a legitimate claim to the land.",excn:"他们对这块土地有合法的所有权主张。",col:["a legitimate concern","legitimate business"]},
{w:"leverage",p:"/ˈliːvərɪdʒ/",pos:"n./v.",cn:"影响力；利用",ex:"The union used its leverage to win better pay.",excn:"工会利用自身影响力争取到了更好的薪酬。",col:["use leverage","leverage resources"]},
{w:"liable",p:"/ˈlaɪəbl/",pos:"a.",cn:"有责任的；易于…的",ex:"Drivers are liable for any damage they cause.",excn:"司机对其造成的任何损害负有责任。",col:["be liable for","be liable to do"]},
{w:"linger",p:"/ˈlɪŋɡə/",pos:"v.",cn:"逗留；持续",ex:"The smell lingered in the room for days.",excn:"那股气味在房间里持续了好几天。",col:["linger over","linger on"]},
{w:"magnitude",p:"/ˈmæɡnɪtjuːd/",pos:"n.",cn:"巨大；重要性；量级",ex:"Few people grasp the magnitude of the problem.",excn:"很少有人理解这个问题的严重程度。",col:["the magnitude of","of this magnitude"]},
{w:"manifest",p:"/ˈmænɪfest/",pos:"v./a.",cn:"显示，表明；明显的",ex:"The symptoms manifest themselves in early childhood.",excn:"这些症状在幼儿期就会显现出来。",col:["manifest itself","be manifest in"]},
{w:"mediate",p:"/ˈmiːdieɪt/",pos:"v.",cn:"调解，斡旋",ex:"The UN tried to mediate between the two sides.",excn:"联合国试图在双方之间进行调解。",col:["mediate between","mediate a dispute"]},
{w:"merge",p:"/mɜːdʒ/",pos:"v.",cn:"合并；融合",ex:"The two companies merged last spring.",excn:"两家公司去年春天合并了。",col:["merge with","merge into"]},
{w:"meticulous",p:"/məˈtɪkjələs/",pos:"a.",cn:"一丝不苟的，细致的",ex:"He kept meticulous records of every experiment.",excn:"他为每次实验都做了细致的记录。",col:["meticulous attention","meticulous planning"]},
{w:"mitigate",p:"/ˈmɪtɪɡeɪt/",pos:"v.",cn:"减轻，缓和",ex:"Planting trees can mitigate the effects of flooding.",excn:"种树可以减轻洪水的影响。",col:["mitigate the risk","mitigate damage"]},
{w:"negligible",p:"/ˈneɡlɪdʒəbl/",pos:"a.",cn:"微不足道的",ex:"The difference in cost is negligible.",excn:"成本上的差别微不足道。",col:["a negligible effect","negligible amount"]},
{w:"nominal",p:"/ˈnɒmɪnl/",pos:"a.",cn:"名义上的；很小的",ex:"He is the nominal head of the department.",excn:"他是该部门名义上的负责人。",col:["nominal fee","nominal leader"]},
{w:"notorious",p:"/nəʊˈtɔːriəs/",pos:"a.",cn:"臭名昭著的",ex:"The road is notorious for accidents.",excn:"这条路因事故频发而臭名昭著。",col:["be notorious for","a notorious case"]},
{w:"obsolete",p:"/ˈɒbsəliːt/",pos:"a.",cn:"过时的，淘汰的",ex:"The software became obsolete within two years.",excn:"这款软件两年内就过时了。",col:["become obsolete","obsolete technology"]},
{w:"offset",p:"/ˈɒfset/",pos:"v./n.",cn:"抵消，弥补",ex:"Higher sales offset the rise in costs.",excn:"销量增长抵消了成本上升。",col:["offset the cost","offset by"]},
{w:"onset",p:"/ˈɒnset/",pos:"n.",cn:"开始，发作",ex:"The onset of winter brought heavy snow.",excn:"冬天的到来带来了大雪。",col:["the onset of","at the onset"]},
{w:"orthodox",p:"/ˈɔːθədɒks/",pos:"a.",cn:"正统的；传统的",ex:"She challenged the orthodox view of the market.",excn:"她挑战了关于市场的正统观点。",col:["orthodox view","orthodox method"]},
{w:"overwhelm",p:"/ˌəʊvəˈwelm/",pos:"v.",cn:"使不知所措；淹没",ex:"The staff were overwhelmed by the number of orders.",excn:"订单数量让员工们应接不暇。",col:["be overwhelmed by","overwhelm the system"]},
{w:"paradox",p:"/ˈpærədɒks/",pos:"n.",cn:"悖论；自相矛盾的事",ex:"It is a paradox that such a rich country has poor schools.",excn:"这么富裕的国家却学校条件差，真是矛盾。",col:["a curious paradox","the paradox of"]},
{w:"paramount",p:"/ˈpærəmaʊnt/",pos:"a.",cn:"最重要的，至上的",ex:"Safety is paramount in this industry.",excn:"在这个行业，安全是最重要的。",col:["be paramount to","of paramount importance"]},
{w:"plausible",p:"/ˈplɔːzəbl/",pos:"a.",cn:"似乎合理的，可信的",ex:"His explanation sounds plausible but is untrue.",excn:"他的解释听起来合理，但并不属实。",col:["a plausible explanation","plausible excuse"]},
{w:"precedent",p:"/ˈpresɪdənt/",pos:"n.",cn:"先例，前例",ex:"The case set an important legal precedent.",excn:"这个案子确立了重要的法律先例。",col:["set a precedent","without precedent"]},
{w:"profound",p:"/prəˈfaʊnd/",pos:"a.",cn:"深刻的；深远的",ex:"The war had a profound effect on the economy.",excn:"这场战争对经济产生了深远影响。",col:["a profound impact","profound change"]},
{w:"provoke",p:"/prəˈvəʊk/",pos:"v.",cn:"激起；挑动",ex:"The decision provoked widespread criticism.",excn:"这一决定激起了广泛的批评。",col:["provoke criticism","provoke sb. into"]},
{w:"qualitative",p:"/ˈkwɒlɪtətɪv/",pos:"a.",cn:"定性的；质量的",ex:"The study uses both qualitative and quantitative methods.",excn:"这项研究同时使用定性和定量方法。",col:["qualitative research","a qualitative change"]},
{w:"quota",p:"/ˈkwəʊtə/",pos:"n.",cn:"定额，配额",ex:"Each team has a strict sales quota.",excn:"每个团队都有严格的销售配额。",col:["meet the quota","import quota"]},
{w:"questionnaire",p:"/ˌkwestʃəˈneə/",pos:"n.",cn:"问卷，调查表",ex:"Please fill in the questionnaire before you leave.",excn:"离开前请填写这份问卷。",col:["fill in a questionnaire","a detailed questionnaire"]},
{w:"reconcile",p:"/ˈrekənsaɪl/",pos:"v.",cn:"调和；使和解",ex:"It is hard to reconcile these two views.",excn:"很难调和这两种观点。",col:["reconcile with","be reconciled to"]},
{w:"redundant",p:"/rɪˈdʌndənt/",pos:"a.",cn:"多余的；被裁员的",ex:"Several words in the sentence are redundant.",excn:"这个句子里有几个词是多余的。",col:["redundant information","make sb. redundant"]},
{w:"refrain",p:"/rɪˈfreɪn/",pos:"v.",cn:"避免，克制",ex:"Please refrain from smoking in this area.",excn:"请勿在本区域内吸烟。",col:["refrain from","refrain from doing"]},
{w:"refute",p:"/rɪˈfjuːt/",pos:"v.",cn:"驳斥，反驳",ex:"The evidence clearly refutes his argument.",excn:"这些证据清楚地驳倒了他的论点。",col:["refute an argument","refute the claim"]},
{w:"reinforce",p:"/ˌriːɪnˈfɔːs/",pos:"v.",cn:"加强，加固",ex:"The results reinforce earlier findings.",excn:"这些结果加强了此前的发现。",col:["reinforce the idea","reinforce a trend"]},
{w:"reluctant",p:"/rɪˈlʌktənt/",pos:"a.",cn:"不情愿的，勉强的",ex:"She was reluctant to admit her mistake.",excn:"她不愿承认自己的错误。",col:["be reluctant to do","a reluctant agreement"]},
{w:"scarce",p:"/skeəs/",pos:"a.",cn:"稀少的，缺乏的",ex:"Fresh water is scarce in the region.",excn:"该地区淡水稀缺。",col:["scarce resources","become scarce"]},
{w:"scrutiny",p:"/ˈskruːtəni/",pos:"n.",cn:"仔细审查",ex:"The plan came under close scrutiny.",excn:"这项计划受到了严密审查。",col:["under scrutiny","close scrutiny"]},
{w:"skeptical",p:"/ˈskeptɪkl/",pos:"a.",cn:"怀疑的",ex:"Many experts remain skeptical about the claim.",excn:"许多专家对这一说法仍持怀疑态度。",col:["be skeptical about","a skeptical view"]},
{w:"sophisticated",p:"/səˈfɪstɪkeɪtɪd/",pos:"a.",cn:"复杂精密的；老练的",ex:"The lab uses highly sophisticated equipment.",excn:"实验室使用高度精密的设备。",col:["sophisticated technology","a sophisticated approach"]},
{w:"spectrum",p:"/ˈspektrəm/",pos:"n.",cn:"范围，幅度；光谱",ex:"The debate covers a wide spectrum of opinion.",excn:"这场辩论涵盖了广泛的观点。",col:["a broad spectrum","the whole spectrum"]},
{w:"subsequent",p:"/ˈsʌbsɪkwənt/",pos:"a.",cn:"随后的，后来的",ex:"Subsequent events proved him right.",excn:"随后发生的事情证明他是对的。",col:["subsequent to","in subsequent years"]},
{w:"tangible",p:"/ˈtændʒəbl/",pos:"a.",cn:"有形的；切实的",ex:"The talks produced no tangible results.",excn:"会谈没有产生切实的成果。",col:["tangible benefits","tangible evidence"]},
{w:"tedious",p:"/ˈtiːdiəs/",pos:"a.",cn:"乏味的，冗长的",ex:"Copying the data by hand is a tedious job.",excn:"手工抄录数据是件乏味的工作。",col:["a tedious task","tedious details"]},
{w:"tentative",p:"/ˈtentətɪv/",pos:"a.",cn:"暂定的；试探性的",ex:"We have reached a tentative agreement.",excn:"我们达成了初步协议。",col:["a tentative agreement","tentative conclusion"]},
{w:"terminate",p:"/ˈtɜːmɪneɪt/",pos:"v.",cn:"终止，结束",ex:"The contract was terminated without notice.",excn:"合同未经通知便被终止。",col:["terminate a contract","terminate employment"]},
{w:"thrive",p:"/θraɪv/",pos:"v.",cn:"兴旺，繁荣；茁壮成长",ex:"Small businesses thrive in this environment.",excn:"小企业在这种环境中蓬勃发展。",col:["thrive on","a thriving economy"]},
{w:"transparent",p:"/trænsˈpærənt/",pos:"a.",cn:"透明的；显而易见的",ex:"The process should be open and transparent.",excn:"这个过程应当公开透明。",col:["a transparent process","transparent pricing"]},
{w:"trigger",p:"/ˈtrɪɡə/",pos:"v./n.",cn:"引发；触发器；扳机",ex:"The report triggered a heated debate.",excn:"这份报告引发了激烈的争论。",col:["trigger a reaction","pull the trigger"]},
{w:"ultimate",p:"/ˈʌltɪmət/",pos:"a.",cn:"最终的；根本的",ex:"Our ultimate goal is to reduce poverty.",excn:"我们的最终目标是减少贫困。",col:["the ultimate goal","ultimate responsibility"]},
{w:"undergo",p:"/ˌʌndəˈɡəʊ/",pos:"v.",cn:"经历，经受",ex:"The building will undergo major repairs.",excn:"这栋建筑将进行大修。",col:["undergo training","undergo a change"]},
{w:"undermine",p:"/ˌʌndəˈmaɪn/",pos:"v.",cn:"削弱，损害",ex:"Constant criticism can undermine confidence.",excn:"不断的批评会削弱信心。",col:["undermine confidence","undermine authority"]},
{w:"undertake",p:"/ˌʌndəˈteɪk/",pos:"v.",cn:"承担；着手做；承诺",ex:"The firm undertook a major research project.",excn:"这家公司承担了一项重大研究项目。",col:["undertake a task","undertake to do"]},
{w:"utilize",p:"/ˈjuːtəlaɪz/",pos:"v.",cn:"利用，使用",ex:"We should utilize every available resource.",excn:"我们应当利用一切可用资源。",col:["utilize resources","fully utilize"]},
{w:"vague",p:"/veɪɡ/",pos:"a.",cn:"模糊的，含糊的",ex:"He gave only a vague description of the man.",excn:"他只对那个人作了模糊的描述。",col:["a vague idea","vague about"]},
{w:"versatile",p:"/ˈvɜːsətaɪl/",pos:"a.",cn:"多才多艺的；多用途的",ex:"This is a versatile tool for the kitchen.",excn:"这是一件厨房里的多用途工具。",col:["a versatile player","versatile material"]},
{w:"viable",p:"/ˈvaɪəbl/",pos:"a.",cn:"可行的；能存活的",ex:"The plan is not economically viable.",excn:"这个方案在经济上不可行。",col:["economically viable","a viable option"]},
{w:"vulnerable",p:"/ˈvʌlnərəbl/",pos:"a.",cn:"脆弱的，易受伤的",ex:"Older people are more vulnerable to the disease.",excn:"老年人更容易患这种病。",col:["be vulnerable to","vulnerable groups"]},
{w:"warrant",p:"/ˈwɒrənt/",pos:"v./n.",cn:"使有必要；授权令",ex:"The situation warrants immediate action.",excn:"这种情况需要立即采取行动。",col:["warrant attention","search warrant"]},
{w:"whereas",p:"/ˌweərˈæz/",pos:"conj.",cn:"然而，尽管",ex:"He prefers tea, whereas his wife drinks coffee.",excn:"他喜欢喝茶，而他妻子喝咖啡。",col:["whereas clause","whereas in fact"]},
{w:"withstand",p:"/wɪðˈstænd/",pos:"v.",cn:"承受，抵挡",ex:"The bridge can withstand strong winds.",excn:"这座桥能承受强风。",col:["withstand pressure","withstand the test"]},
{w:"yearn",p:"/jɜːn/",pos:"v.",cn:"渴望，向往",ex:"She yearned for a quieter life.",excn:"她渴望过更安静的生活。",col:["yearn for","yearn to do"]},
{w:"assess",p:"/əˈses/",pos:"v.",cn:"评估，评定",ex:"Teachers assess students' progress every term.",excn:"老师每学期评估学生的进步。",col:["assess the impact","assess risk"]},
{w:"constrain",p:"/kənˈstreɪn/",pos:"v.",cn:"限制，约束",ex:"Lack of money constrained their choices.",excn:"资金不足限制了他们的选择。",col:["be constrained by","constrain growth"]},
{w:"prevail",p:"/prɪˈveɪl/",pos:"v.",cn:"盛行；获胜",ex:"Calm finally prevailed after hours of argument.",excn:"经过几个小时的争论，平静终于占了上风。",col:["prevail over","prevailing view"]},
{w:"render",p:"/ˈrendə/",pos:"v.",cn:"使成为；给予；翻译",ex:"The accident rendered him unable to work.",excn:"这场事故使他无法工作。",col:["render sth. useless","render assistance"]},
{w:"resemble",p:"/rɪˈzembl/",pos:"v.",cn:"像，与…相似",ex:"She closely resembles her mother.",excn:"她长得很像她母亲。",col:["resemble sb.","closely resemble"]},
{w:"retain",p:"/rɪˈteɪn/",pos:"v.",cn:"保留；保持；留住",ex:"The soil retains moisture well.",excn:"这种土壤保水性很好。",col:["retain control","retain information"]},
{w:"reveal",p:"/rɪˈviːl/",pos:"v.",cn:"揭示，透露",ex:"The survey revealed a surprising trend.",excn:"调查揭示了一个令人惊讶的趋势。",col:["reveal that","reveal the truth"]},
{w:"revenue",p:"/ˈrevənjuː/",pos:"n.",cn:"收入，收益；税收",ex:"Advertising accounts for most of their revenue.",excn:"广告占他们收入的大部分。",col:["tax revenue","generate revenue"]},
{w:"rigorous",p:"/ˈrɪɡərəs/",pos:"a.",cn:"严格的；严密的",ex:"The theory has not been through rigorous testing.",excn:"这个理论还没有经过严格的检验。",col:["rigorous testing","rigorous standards"]},
{w:"simulate",p:"/ˈsɪmjuleɪt/",pos:"v.",cn:"模拟；假装",ex:"The software simulates real flying conditions.",excn:"这款软件模拟真实的飞行条件。",col:["simulate conditions","simulate a situation"]},
{w:"speculate",p:"/ˈspekjuleɪt/",pos:"v.",cn:"推测；投机",ex:"Reporters speculated about the reason for his exit.",excn:"记者们猜测他离职的原因。",col:["speculate about","speculate on"]},
{w:"stimulus",p:"/ˈstɪmjələs/",pos:"n.",cn:"刺激；促进因素",ex:"Tax cuts acted as a stimulus to growth.",excn:"减税对增长起到了刺激作用。",col:["economic stimulus","a stimulus to"]},
{w:"subordinate",p:"/səˈbɔːdɪnət/",pos:"a./n.",cn:"次要的；下属",ex:"Personal interests are subordinate to the group's goals.",excn:"个人利益服从于集体目标。",col:["subordinate to","a direct subordinate"]},
{w:"subtle",p:"/ˈsʌtl/",pos:"a.",cn:"微妙的；细微的",ex:"There is a subtle difference between the two words.",excn:"这两个词之间有细微的差别。",col:["a subtle change","subtle difference"]},
{w:"sufficient",p:"/səˈfɪʃnt/",pos:"a.",cn:"足够的，充分的",ex:"The evidence is not sufficient to convict him.",excn:"证据不足以给他定罪。",col:["sufficient for","sufficient evidence"]},
{w:"superficial",p:"/ˌsuːpəˈfɪʃl/",pos:"a.",cn:"表面的；肤浅的",ex:"His knowledge of the subject is superficial.",excn:"他对这个学科的了解很肤浅。",col:["superficial damage","a superficial view"]},
{w:"suppress",p:"/səˈpres/",pos:"v.",cn:"压制；抑制；隐瞒",ex:"She could not suppress a smile.",excn:"她忍不住笑了。",col:["suppress emotions","suppress information"]},
{w:"sustain",p:"/səˈsteɪn/",pos:"v.",cn:"维持；支撑；遭受",ex:"The economy cannot sustain such rapid growth.",excn:"经济无法维持如此快速的增长。",col:["sustain growth","sustain an injury"]},
{w:"transmit",p:"/trænzˈmɪt/",pos:"v.",cn:"传送；传播；传染",ex:"The disease is transmitted through the air.",excn:"这种疾病通过空气传播。",col:["transmit data","transmit disease"]},
{w:"vigorous",p:"/ˈvɪɡərəs/",pos:"a.",cn:"有力的；精力充沛的",ex:"The proposal met with vigorous opposition.",excn:"这项提议遭到了强烈反对。",col:["vigorous exercise","a vigorous debate"]},
{w:"accord",p:"/əˈkɔːd/",pos:"n./v.",cn:"一致；给予",ex:"His account does not accord with the facts.",excn:"他的说法与事实不符。",col:["in accord with","accord sb. sth."]},
{w:"aggregate",p:"/ˈæɡrɪɡət/",pos:"n./a.",cn:"总计；总数的",ex:"The aggregate cost exceeded one million yuan.",excn:"总成本超过了一百万元。",col:["in the aggregate","aggregate demand"]},
{w:"alleviate",p:"/əˈliːvieɪt/",pos:"v.",cn:"减轻，缓解",ex:"The medicine helped alleviate the pain.",excn:"这种药有助于缓解疼痛。",col:["alleviate poverty","alleviate pressure"]},
{w:"allocate",p:"/ˈæləkeɪt/",pos:"v.",cn:"分配，拨给",ex:"The school allocated more funds to research.",excn:"学校为研究拨了更多资金。",col:["allocate resources","allocate funds to"]},
{w:"autonomy",p:"/ɔːˈtɒnəmi/",pos:"n.",cn:"自治；自主权",ex:"Teachers were given greater autonomy in the classroom.",excn:"教师在课堂上获得了更大的自主权。",col:["local autonomy","personal autonomy"]},
{w:"coincide",p:"/ˌkəʊɪnˈsaɪd/",pos:"v.",cn:"同时发生；一致",ex:"His visit coincided with the anniversary.",excn:"他的访问恰逢周年纪念。",col:["coincide with","interests coincide"]},
{w:"collaborate",p:"/kəˈlæbəreɪt/",pos:"v.",cn:"合作，协作",ex:"The two universities collaborated on the study.",excn:"两所大学在这项研究上进行了合作。",col:["collaborate with","collaborate on"]},
{w:"compatible",p:"/kəmˈpætəbl/",pos:"a.",cn:"兼容的；合得来的",ex:"This software is not compatible with older systems.",excn:"这款软件与旧系统不兼容。",col:["be compatible with","compatible goals"]},
{w:"comprehensive",p:"/ˌkɒmprɪˈhensɪv/",pos:"a.",cn:"全面的，综合的",ex:"The report gives a comprehensive overview.",excn:"这份报告给出了全面的概述。",col:["comprehensive review","a comprehensive plan"]},
{w:"compromise",p:"/ˈkɒmprəmaɪz/",pos:"n./v.",cn:"妥协；折中方案",ex:"Both sides had to make a compromise.",excn:"双方都不得不做出妥协。",col:["reach a compromise","compromise on"]},
{w:"contradict",p:"/ˌkɒntrəˈdɪkt/",pos:"v.",cn:"反驳；与…矛盾",ex:"The two reports contradict each other.",excn:"这两份报告相互矛盾。",col:["contradict each other","contradict a claim"]},
{w:"criterion",p:"/kraɪˈtɪəriən/",pos:"n.",cn:"标准，准则",ex:"Price is not the only criterion for choice.",excn:"价格不是选择的唯一标准。",col:["meet the criteria","a key criterion"]},
{w:"depict",p:"/dɪˈpɪkt/",pos:"v.",cn:"描绘，描述",ex:"The novel depicts life in a small town.",excn:"这部小说描绘了小镇生活。",col:["depict as","vividly depict"]},
{w:"discrepancy",p:"/dɪsˈkrepənsi/",pos:"n.",cn:"差异，不一致",ex:"There is a discrepancy between the two accounts.",excn:"两种说法之间存在出入。",col:["a discrepancy between","account for the discrepancy"]},
{w:"distort",p:"/dɪˈstɔːt/",pos:"v.",cn:"歪曲；使变形",ex:"The media distorted what he actually said.",excn:"媒体歪曲了他实际说的话。",col:["distort the facts","distorted image"]},
{w:"eligible",p:"/ˈelɪdʒəbl/",pos:"a.",cn:"有资格的，合格的",ex:"Only residents are eligible to vote.",excn:"只有居民才有投票资格。",col:["be eligible for","eligible to vote"]},
{w:"evoke",p:"/ɪˈvəʊk/",pos:"v.",cn:"唤起，引起（记忆、情感）",ex:"The song evoked memories of childhood.",excn:"这首歌唤起了童年的回忆。",col:["evoke memories","evoke a response"]},
{w:"explicit",p:"/ɪkˈsplɪsɪt/",pos:"a.",cn:"明确的，清楚的",ex:"The instructions were explicit and easy to follow.",excn:"说明明确易懂。",col:["explicit instructions","be explicit about"]},
{w:"fundamental",p:"/ˌfʌndəˈmentl/",pos:"a./n.",cn:"根本的；基本原理",ex:"There is a fundamental difference between the two.",excn:"两者之间有根本性的差别。",col:["fundamental change","be fundamental to"]},
{w:"incorporate",p:"/ɪnˈkɔːpəreɪt/",pos:"v.",cn:"包含；把…并入",ex:"The design incorporates several new features.",excn:"这个设计包含了几项新功能。",col:["incorporate into","incorporate features"]},
{w:"integrate",p:"/ˈɪntɪɡreɪt/",pos:"v.",cn:"整合；融入",ex:"New arrivals need time to integrate into the community.",excn:"新来的人需要时间融入社区。",col:["integrate into","integrate with"]},
{w:"intervene",p:"/ˌɪntəˈviːn/",pos:"v.",cn:"干预，介入",ex:"The government intervened to stabilize prices.",excn:"政府介入以稳定物价。",col:["intervene in","intervene to do"]},
{w:"momentum",p:"/məˈmentəm/",pos:"n.",cn:"动力；势头",ex:"The campaign is gaining momentum.",excn:"这场运动正获得越来越大的势头。",col:["gain momentum","lose momentum"]},
{w:"prospect",p:"/ˈprɒspekt/",pos:"n.",cn:"前景；可能性",ex:"The prospect of a long wait discouraged them.",excn:"漫长的等待前景让他们泄气。",col:["the prospect of","job prospects"]},
{w:"refine",p:"/rɪˈfaɪn/",pos:"v.",cn:"改进；提炼",ex:"They refined the method after the first trial.",excn:"第一次试验后他们改进了方法。",col:["refine a method","refine the design"]},
{w:"restrain",p:"/rɪˈstreɪn/",pos:"v.",cn:"抑制，克制",ex:"He could hardly restrain his anger.",excn:"他几乎抑制不住愤怒。",col:["restrain oneself","restrain from"]},
{w:"specify",p:"/ˈspesɪfaɪ/",pos:"v.",cn:"具体说明，明确规定",ex:"The contract does not specify a deadline.",excn:"合同没有明确规定截止日期。",col:["specify that","as specified"]},
{w:"trait",p:"/treɪt/",pos:"n.",cn:"特征，特点",ex:"Patience is a useful trait in this job.",excn:"耐心是这份工作中很有用的特质。",col:["a personality trait","genetic trait"]},
];

/* ==== data/core.js ==== */
// 四六级核心必考词：从两本高频词书中挑出最高频的部分，再补充专属词条


const PICK4 = [
  "abandon", "absorb", "abundant", "access", "accomplish", "accurate", "acquire", "adapt",
  "adequate", "adjust", "balance", "barrier", "benefit", "budget", "capacity", "challenge",
  "claim", "commit", "compete", "complex", "concentrate", "conclude", "conduct", "confirm",
  "conflict", "consequence", "decline", "define", "demonstrate", "deny", "determine", "device",
  "distinguish", "distribute", "diverse", "domestic", "dominate", "efficient", "eliminate",
  "emphasize", "enable", "encounter", "enhance", "ensure", "essential", "feature", "focus",
  "forecast", "function", "generate", "guarantee", "handle", "identify", "ignore", "illustrate",
  "indicate", "individual", "inevitable", "influence", "initial", "maintain", "major", "measure",
  "modify", "negative", "obtain", "occur", "operate", "participate", "perceive", "potential",
  "predict", "preserve", "recognize", "recommend", "reduce", "reflect", "secure", "significant",
  "specific", "strategy", "transform", "unique", "vital"
];

const PICK6 = [
  "abolish", "abrupt", "absurd", "acute", "ambiguous", "arbitrary", "coherent", "commodity",
  "compel", "consensus", "deficit", "deliberate", "deteriorate", "disclose", "drastic",
  "elaborate", "empirical", "feasible", "formulate", "fundamental", "hypothesis", "immense",
  "implicit", "incentive", "indispensable", "inhibit", "legitimate", "magnitude", "manifest",
  "mitigate", "nominal", "notion", "obsolete", "offset", "paradox", "plausible", "precedent",
  "profound", "provoke", "refute", "reinforce", "reluctant", "scarce", "scrutiny", "subsequent",
  "subtle", "sufficient", "superficial", "suppress", "sustain", "tangible", "tedious",
  "tentative", "transparent", "ultimate", "undermine", "undertake", "vague", "viable",
  "vulnerable", "withstand"
];

const EXTRA = [
{w:"accompany",p:"/əˈkʌmpəni/",pos:"v.",cn:"陪伴；伴随；为…伴奏",ex:"He was accompanied by two colleagues.",excn:"他由两位同事陪同。",col:["be accompanied by","accompany sb. to"]},
{w:"acknowledge",p:"/əkˈnɒlɪdʒ/",pos:"v.",cn:"承认；确认收到；致谢",ex:"She acknowledged that the mistake was hers.",excn:"她承认这个错误是她造成的。",col:["acknowledge that","be widely acknowledged"]},
{w:"anticipate",p:"/ænˈtɪsɪpeɪt/",pos:"v.",cn:"预期，预料；提前处理",ex:"We anticipate a rise in demand next year.",excn:"我们预计明年需求会上升。",col:["anticipate that","anticipate problems"]},
{w:"apparent",p:"/əˈpærənt/",pos:"a.",cn:"显然的；表面上的",ex:"It soon became apparent that he was lying.",excn:"很快就明显看出他在撒谎。",col:["it is apparent that","for no apparent reason"]},
{w:"approach",p:"/əˈprəʊtʃ/",pos:"n./v.",cn:"方法；接近，靠近",ex:"They tried a different approach to the problem.",excn:"他们尝试用另一种方法解决这个问题。",col:["an approach to","approach a problem"]},
{w:"attribute",p:"/əˈtrɪbjuːt/",pos:"v./n.",cn:"把…归因于；属性",ex:"She attributes her success to hard work.",excn:"她把自己的成功归因于努力。",col:["attribute A to B","a key attribute"]},
{w:"behalf",p:"/bɪˈhɑːf/",pos:"n.",cn:"代表，为了…的利益",ex:"He spoke on behalf of the whole team.",excn:"他代表整个团队发言。",col:["on behalf of","in behalf of"]},
{w:"clarify",p:"/ˈklærəfaɪ/",pos:"v.",cn:"澄清，阐明",ex:"Could you clarify what you mean by that?",excn:"你能说明一下那是什么意思吗？",col:["clarify the situation","clarify a point"]},
{w:"collapse",p:"/kəˈlæps/",pos:"v./n.",cn:"倒塌；崩溃；昏倒",ex:"The old bridge collapsed under the weight.",excn:"那座旧桥在重压下倒塌了。",col:["collapse into","economic collapse"]},
{w:"competence",p:"/ˈkɒmpɪtəns/",pos:"n.",cn:"能力，胜任",ex:"No one doubts her professional competence.",excn:"没人怀疑她的专业能力。",col:["professional competence","a sense of competence"]},
{w:"comprise",p:"/kəmˈpraɪz/",pos:"v.",cn:"由…组成；构成",ex:"The committee comprises ten members.",excn:"委员会由十名成员组成。",col:["be comprised of","comprise the majority"]},
{w:"conform",p:"/kənˈfɔːm/",pos:"v.",cn:"遵守；符合；一致",ex:"All products must conform to safety standards.",excn:"所有产品都必须符合安全标准。",col:["conform to","conform with"]},
{w:"constitute",p:"/ˈkɒnstɪtjuːt/",pos:"v.",cn:"构成；组成；设立",ex:"Women constitute half of the workforce.",excn:"女性构成了劳动力的一半。",col:["constitute a threat","be constituted of"]},
{w:"contemporary",p:"/kənˈtemprəri/",pos:"a./n.",cn:"当代的；同时代的人",ex:"The gallery shows contemporary Chinese art.",excn:"这家美术馆展出中国当代艺术。",col:["contemporary art","a contemporary of"]},
{w:"context",p:"/ˈkɒntekst/",pos:"n.",cn:"背景，环境；上下文",ex:"The word has a different meaning in this context.",excn:"这个词在这个语境中意思不同。",col:["in the context of","historical context"]},
{w:"convert",p:"/kənˈvɜːt/",pos:"v.",cn:"转换；改变；使转变信仰",ex:"The barn was converted into a studio.",excn:"这个谷仓被改造成了工作室。",col:["convert into","convert to"]},
{w:"crucial",p:"/ˈkruːʃl/",pos:"a.",cn:"至关重要的，关键的",ex:"The next few weeks will be crucial.",excn:"接下来几周将至关重要。",col:["crucial to","play a crucial role"]},
{w:"curriculum",p:"/kəˈrɪkjələm/",pos:"n.",cn:"课程，全部课程",ex:"The school added coding to the curriculum.",excn:"学校把编程加入了课程。",col:["the school curriculum","curriculum design"]},
{w:"dilemma",p:"/dɪˈlemə/",pos:"n.",cn:"困境，两难",ex:"She faced the dilemma of work or family.",excn:"她面临工作还是家庭的两难。",col:["face a dilemma","a moral dilemma"]},
{w:"dimension",p:"/daɪˈmenʃn/",pos:"n.",cn:"方面；维度；尺寸",ex:"The problem has an economic dimension.",excn:"这个问题有经济层面。",col:["a new dimension","three dimensions"]},
{w:"discard",p:"/dɪsˈkɑːd/",pos:"v.",cn:"丢弃，抛弃",ex:"Do not discard the packaging immediately.",excn:"不要马上丢弃包装。",col:["discard waste","discard an idea"]},
{w:"discipline",p:"/ˈdɪsəplɪn/",pos:"n./v.",cn:"纪律；学科；训练",ex:"Learning a language requires discipline.",excn:"学一门语言需要自律。",col:["self-discipline","academic discipline"]},
{w:"embrace",p:"/ɪmˈbreɪs/",pos:"v.",cn:"拥抱；欣然接受；包含",ex:"The company embraced the new technology.",excn:"公司欣然接受了这项新技术。",col:["embrace change","embrace an opportunity"]},
{w:"encompass",p:"/ɪnˈkʌmpəs/",pos:"v.",cn:"包含，涵盖",ex:"The course encompasses both theory and practice.",excn:"这门课程既包括理论也包括实践。",col:["encompass a range of","be encompassed by"]},
{w:"enterprise",p:"/ˈentəpraɪz/",pos:"n.",cn:"企业；事业；进取心",ex:"Small enterprises create most new jobs.",excn:"小企业创造了大部分新就业岗位。",col:["private enterprise","a spirit of enterprise"]},
{w:"foster",p:"/ˈfɒstə/",pos:"v.",cn:"培养，促进；收养",ex:"Good teachers foster curiosity in students.",excn:"好老师培养学生的好奇心。",col:["foster creativity","foster a child"]},
{w:"framework",p:"/ˈfreɪmwɜːk/",pos:"n.",cn:"框架；结构；体系",ex:"The report sets out a framework for reform.",excn:"这份报告提出了改革框架。",col:["a legal framework","within the framework of"]},
{w:"fulfill",p:"/fʊlˈfɪl/",pos:"v.",cn:"履行；实现；满足",ex:"He finally fulfilled his childhood dream.",excn:"他终于实现了童年的梦想。",col:["fulfill a promise","fulfill the requirements"]},
{w:"genetic",p:"/dʒəˈnetɪk/",pos:"a.",cn:"基因的，遗传的",ex:"The disease has a strong genetic component.",excn:"这种病有明显的遗传因素。",col:["genetic engineering","genetic factors"]},
{w:"heritage",p:"/ˈherɪtɪdʒ/",pos:"n.",cn:"遗产；传统",ex:"The town is proud of its cultural heritage.",excn:"这座小镇为它的文化遗产感到自豪。",col:["cultural heritage","a national heritage"]},
{w:"implement",p:"/ˈɪmplɪment/",pos:"v./n.",cn:"实施，执行；工具",ex:"The new rules will be implemented next month.",excn:"新规定将于下个月开始实施。",col:["implement a policy","implement changes"]},
{w:"implication",p:"/ˌɪmplɪˈkeɪʃn/",pos:"n.",cn:"影响，含义；暗示",ex:"The findings have serious implications for public health.",excn:"这些发现对公共健康有严重影响。",col:["have implications for","by implication"]},
{w:"initiative",p:"/ɪˈnɪʃətɪv/",pos:"n.",cn:"主动性；倡议；主动权",ex:"She took the initiative to solve the problem.",excn:"她主动着手解决这个问题。",col:["take the initiative","on one's own initiative"]},
{w:"innovation",p:"/ˌɪnəˈveɪʃn/",pos:"n.",cn:"创新，革新；新事物",ex:"Innovation drives long-term growth.",excn:"创新推动长期增长。",col:["technological innovation","a culture of innovation"]},
{w:"instinct",p:"/ˈɪnstɪŋkt/",pos:"n.",cn:"本能，直觉",ex:"Birds build nests by instinct.",excn:"鸟类凭本能筑巢。",col:["by instinct","trust one's instincts"]},
{w:"intellectual",p:"/ˌɪntəˈlektʃuəl/",pos:"a./n.",cn:"智力的；知识分子",ex:"The debate was an intellectual challenge.",excn:"这场辩论是一场智力挑战。",col:["intellectual property","an intellectual"]},
{w:"interpret",p:"/ɪnˈtɜːprɪt/",pos:"v.",cn:"解释；口译；理解",ex:"The results can be interpreted in two ways.",excn:"这些结果可以有两种解读。",col:["interpret as","interpret for sb."]},
{w:"interval",p:"/ˈɪntəvl/",pos:"n.",cn:"间隔，间歇；幕间休息",ex:"Buses run at intervals of ten minutes.",excn:"公交车每十分钟一班。",col:["at intervals","a short interval"]}
];

function collect(list, names) {
  const out = [];
  for (const name of names) {
    const hit = list.find((x) => x.w === name);
    if (hit) out.push(hit);
  }
  return out;
}

function merge() {
  const seen = new Set();
  const out = [];
  for (const w of [...collect(cet4_high, PICK4), ...collect(cet6_high, PICK6), ...EXTRA]) {
    if (seen.has(w.w)) continue;
    seen.add(w.w);
    out.push(w);
  }
  out.sort((a, b) => a.w.localeCompare(b.w));
  return out;
}

const cet_core = merge();

/* ==== data/index.js ==== */
const BOOK_LIST = [
  { id: "cet4_high", name: "四级高频词", words: cet4_high },
  { id: "cet6_high", name: "六级高频词", words: cet6_high },
  { id: "cet_core", name: "四六级核心必考", words: cet_core }
];

const BOOKS = BOOK_LIST.reduce((acc, b) => { acc[b.id] = b; return acc; }, {});

function getBook(id) {
  return BOOKS[id] || BOOK_LIST[0];
}

function getBookWords(id) {
  return getBook(id).words;
}

function findWord(id, w) {
  return getBook(id).words.find((x) => x.w === w) || null;
}

/* ==== state.js ==== */
const STORAGE_VERSION = 1;
const DAILY_MIN = 1;
const DAILY_MAX = 200;

function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}

function todayKey(now) {
  return dateKey(now || new Date());
}

function addDays(key, n) {
  const [y, m, d] = key.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + n);
  return dateKey(dt);
}

function daysBetween(fromKey, toKey) {
  const [y1, m1, d1] = fromKey.split("-").map(Number);
  const [y2, m2, d2] = toKey.split("-").map(Number);
  const a = new Date(y1, m1 - 1, d1).getTime();
  const b = new Date(y2, m2 - 1, d2).getTime();
  return Math.round((b - a) / 86400000);
}

function entryKey(bookId, word) {
  return bookId + "::" + word;
}

function defaultState(nowIso) {
  return {
    version: STORAGE_VERSION,
    savedAt: nowIso || new Date().toISOString(),
    settings: { currentBook: "cet4_high", dailyNew: 20 },
    books: {},
    wrongBook: [],
    starred: [],
    todayPlan: null,
    history: { sessions: 0, reviews: 0, learned: 0 }
  };
}

const BOOK_IDS = ["cet4_high", "cet6_high", "cet_core"];

function ensureShape(input) {
  const base = defaultState();
  if (!input || typeof input !== "object") return base;
  const s = { ...base, ...input };
  s.version = STORAGE_VERSION;
  s.settings = { ...base.settings, ...(input.settings || {}) };
  if (!BOOK_IDS.includes(s.settings.currentBook)) s.settings.currentBook = "cet4_high";
  s.settings.dailyNew = clampDaily(s.settings.dailyNew);
  s.books = (input.books && typeof input.books === "object") ? input.books : {};
  for (const id of Object.keys(s.books)) {
    if (!s.books[id] || typeof s.books[id] !== "object") s.books[id] = {};
  }
  s.wrongBook = Array.isArray(input.wrongBook) ? input.wrongBook : [];
  s.starred = Array.isArray(input.starred) ? input.starred : [];
  s.history = { ...base.history, ...(input.history || {}) };
  s.todayPlan = normalizePlan(input.todayPlan);
  return s;
}

function normalizePlan(p) {
  if (!p || typeof p !== "object" || !p.date) return null;
  return {
    date: String(p.date),
    book: String(p.book || "cet4_high"),
    reviewIds: Array.isArray(p.reviewIds) ? p.reviewIds : [],
    newIds: Array.isArray(p.newIds) ? p.newIds : [],
    done: Array.isArray(p.done) ? p.done : []
  };
}

function clampDaily(n) {
  const v = Math.round(Number(n));
  if (!Number.isFinite(v)) return 20;
  if (v < DAILY_MIN) return DAILY_MIN;
  if (v > DAILY_MAX) return DAILY_MAX;
  return v;
}

function setDailyNew(state, n) {
  state.settings.dailyNew = clampDaily(n);
  return state;
}

function setCurrentBook(state, bookId) {
  if (!BOOK_IDS.includes(bookId)) return state;
  state.settings.currentBook = bookId;
  return state;
}

function bookProgress(state, bookId) {
  if (!state.books[bookId]) state.books[bookId] = {};
  return state.books[bookId];
}

function getProgress(state, bookId, word) {
  const bp = state.books[bookId];
  return (bp && bp[word]) || null;
}

function resetBook(state, bookId) {
  delete state.books[bookId];
  const prefix = bookId + "::";
  state.wrongBook = state.wrongBook.filter((k) => !k.startsWith(prefix));
  state.starred = state.starred.filter((k) => !k.startsWith(prefix));
  if (state.todayPlan && state.todayPlan.book === bookId) state.todayPlan = null;
  return state;
}

function clearAllRecords(state) {
  state.books = {};
  state.wrongBook = [];
  state.starred = [];
  state.todayPlan = null;
  state.history = { sessions: 0, reviews: 0, learned: 0 };
  return state;
}

function toggleStar(state, bookId, word) {
  const key = entryKey(bookId, word);
  const i = state.starred.indexOf(key);
  if (i >= 0) state.starred.splice(i, 1);
  else state.starred.push(key);
  return i < 0;
}

function isStarred(state, bookId, word) {
  return state.starred.includes(entryKey(bookId, word));
}

function addWrong(state, bookId, word) {
  const key = entryKey(bookId, word);
  if (!state.wrongBook.includes(key)) state.wrongBook.push(key);
}

function removeWrong(state, bookId, word) {
  const key = entryKey(bookId, word);
  const i = state.wrongBook.indexOf(key);
  if (i >= 0) state.wrongBook.splice(i, 1);
}

function splitKey(key) {
  const i = key.indexOf("::");
  return { book: key.slice(0, i), word: key.slice(i + 2) };
}

const S = { STORAGE_VERSION, DAILY_MIN, DAILY_MAX, dateKey, todayKey, addDays, daysBetween, entryKey, defaultState, ensureShape, clampDaily, setDailyNew, setCurrentBook, bookProgress, getProgress, resetBook, clearAllRecords, toggleStar, isStarred, addWrong, removeWrong, splitKey };

/* ==== srs.js ==== */
const MAX_INTERVAL = 60;
const MASTERED_INTERVAL = 21;
const STAGES = 3;

const FEEDBACK = {
  know: { label: "认识", key: "3" },
  fuzzy: { label: "模糊", key: "2" },
  no: { label: "不认识", key: "1" }
};

function blankProgress(todayStr, nowIso) {
  return {
    stage: 1,
    interval: 0,
    dueAt: todayStr,
    wrongCount: 0,
    lastSeenAt: nowIso || "",
    recentMs: 0,
    learnedAt: todayStr,
    completedOn: ""
  };
}

function stageName(stage) {
  if (stage === 1) return "第一轮 · 理解";
  if (stage === 2) return "第二轮 · 回忆中文";
  return "第三轮 · 回忆拼写";
}

/**
 * 一次反馈后的新记忆状态。
 * know: 晋级到下一轮；间隔变为 新词 1 天 / 已有间隔翻倍（上限 60 天）
 * fuzzy: 留在本轮；间隔压到 1 天
 * no: 打回第一轮；间隔归零
 */
function applyFeedback(prev, kind, todayStr, nowIso, recentMs) {
  const base = prev ? { ...prev } : blankProgress(todayStr, nowIso);
  const next = { ...base };
  next.lastSeenAt = nowIso || base.lastSeenAt;
  if (typeof recentMs === "number" && recentMs >= 0) next.recentMs = recentMs;

  if (kind === "know") {
    if (next.stage < STAGES) {
      next.stage = next.stage + 1;
      next.dueAt = todayStr;
      next.interval = Math.max(next.interval, 0);
    } else {
      const grown = next.interval > 0 ? next.interval * 2 : 1;
      next.interval = Math.min(grown, MAX_INTERVAL);
      next.dueAt = addDays(todayStr, next.interval);
      next.completedOn = todayStr;
    }
  } else if (kind === "fuzzy") {
    next.interval = 1;
    next.dueAt = addDays(todayStr, 1);
    next.stage = Math.min(Math.max(next.stage, 1), STAGES);
  } else if (kind === "no") {
    next.stage = 1;
    next.interval = 0;
    next.dueAt = todayStr;
    next.wrongCount = (next.wrongCount || 0) + 1;
  } else {
    throw new Error("unknown feedback: " + kind);
  }
  return next;
}

function isMastered(progress) {
  return !!progress && progress.interval >= MASTERED_INTERVAL;
}

function isDue(progress, todayStr) {
  if (!progress) return false;
  if (!progress.dueAt) return true;
  return progress.dueAt <= todayStr;
}

function nextStageOf(progress) {
  return progress ? Math.min(Math.max(progress.stage || 1, 1), STAGES) : 1;
}

/* ==== plan.js ==== */
const BATCH_SIZE = 20;

function buildTodayPlan(state, today, bookId) {
  const book = getBook(bookId);
  const prog = state.books[bookId] || {};
  const reviewIds = [];
  const newIds = [];

  for (const w of book.words) {
    const pr = prog[w.w];
    if (pr && isDue(pr, today) && pr.completedOn !== today) reviewIds.push(w.w);
  }
  reviewIds.sort((a, b) => String(prog[a].dueAt || "").localeCompare(String(prog[b].dueAt || "")));

  for (const w of book.words) {
    if (newIds.length >= state.settings.dailyNew) break;
    if (!prog[w.w]) newIds.push(w.w);
  }

  const plan = { date: today, book: bookId, reviewIds, newIds, done: [] };
  state.todayPlan = plan;
  return plan;
}

/** 当天任务一旦生成就固定下来，切换词书不会重排当天的任务 */
function ensureTodayPlan(state, today, bookId) {
  const p = state.todayPlan;
  if (p && p.date === today) return p;
  return buildTodayPlan(state, today, bookId);
}

function extendPlan(state, n) {
  const plan = state.todayPlan;
  if (!plan) return null;
  const book = getBook(plan.book);
  const prog = state.books[plan.book] || {};
  const used = new Set([...plan.newIds, ...plan.reviewIds]);
  let added = 0;
  for (const w of book.words) {
    if (added >= n) break;
    if (prog[w.w] || used.has(w.w)) continue;
    plan.newIds.push(w.w);
    added += 1;
  }
  return plan;
}

function planStats(state) {
  const p = state.todayPlan;
  if (!p) return { total: 0, newTotal: 0, reviewTotal: 0, done: 0, remaining: 0, remainingReview: 0, percent: 0 };
  const total = p.newIds.length + p.reviewIds.length;
  const doneSet = new Set(p.done);
  const done = p.done.length;
  return {
    total,
    newTotal: p.newIds.length,
    reviewTotal: p.reviewIds.length,
    done,
    remaining: Math.max(0, total - done),
    remainingReview: p.reviewIds.filter((w) => !doneSet.has(w)).length,
    percent: total ? Math.round((done / total) * 100) : 0
  };
}

function buildBatch(state, limit) {
  const plan = state.todayPlan;
  if (!plan) return [];
  const lim = limit || BATCH_SIZE;
  const prog = state.books[plan.book] || {};
  const doneSet = new Set(plan.done);
  const items = [];

  for (const w of plan.reviewIds) {
    if (items.length >= lim) break;
    if (doneSet.has(w)) continue;
    items.push({ w, kind: "review", stage: nextStageOf(prog[w]) });
  }
  for (const w of plan.newIds) {
    if (items.length >= lim) break;
    if (doneSet.has(w)) continue;
    items.push({ w, kind: "new", stage: 1 });
  }
  return items;
}

function markDone(state, word) {
  const plan = state.todayPlan;
  if (!plan) return;
  if (!plan.done.includes(word)) plan.done.push(word);
}

function isPlanFinished(state) {
  const s = planStats(state);
  return s.total > 0 && s.done >= s.total;
}

function bookSummary(state, bookId) {
  const book = getBook(bookId);
  const prog = state.books[bookId] || {};
  let learned = 0;
  let mastered = 0;
  for (const w of book.words) {
    const pr = prog[w.w];
    if (!pr) continue;
    learned += 1;
    if ((pr.interval || 0) >= 21) mastered += 1;
  }
  return {
    id: book.id,
    name: book.name,
    total: book.words.length,
    learned,
    mastered,
    percent: book.words.length ? Math.round((learned / book.words.length) * 100) : 0
  };
}

const P = { BATCH_SIZE, buildTodayPlan, ensureTodayPlan, extendPlan, planStats, buildBatch, markDone, isPlanFinished, bookSummary };

/* ==== session.js ==== */
/**
 * 一轮会话的队列。
 * 复习词不重头来，按上次停留的轮次进场；新词一律从第一轮开始。
 */
function createSession(options) {
  const items = options.items || [];
  const getProgress = options.getProgress;
  const setProgress = options.setProgress;
  const today = options.today;

  const session = {
    queue: items.map((it) => ({ w: it.w, kind: it.kind, stage: it.stage })),
    total: items.length,
    completed: [],
    log: { know: 0, fuzzy: 0, no: 0 },
    cardShownAt: 0,
    lastAnswer: null,
    mode: options.mode || "plan"
  };

  session.current = function () {
    return session.queue.length ? session.queue[0] : null;
  };

  session.remaining = function () {
    return session.queue.length;
  };

  session.markShown = function (nowMs) {
    session.cardShownAt = nowMs || Date.now();
  };

  session.answer = function (kind, nowDate) {
    const now = nowDate || new Date();
    const cur = session.queue.shift();
    if (!cur) return null;

    const prevStage = cur.stage;
    const prev = getProgress(cur.w);
    const elapsed = session.cardShownAt ? Math.max(0, now.getTime() - session.cardShownAt) : 0;
    const next = applyFeedback(prev, kind, today, now.toISOString(), elapsed);
    setProgress(cur.w, next);

    if (!session.log[kind]) session.log[kind] = 0;
    session.log[kind] += 1;

    let completedNow = false;
    if (kind === "know") {
      if (prevStage >= 3) {
        session.completed.push(cur.w);
        completedNow = true;
      } else {
        session.queue.push({ w: cur.w, kind: cur.kind, stage: prevStage + 1 });
      }
    } else if (kind === "fuzzy") {
      session.queue.push({ w: cur.w, kind: cur.kind, stage: cur.stage });
    } else {
      session.queue.push({ w: cur.w, kind: cur.kind, stage: 1 });
    }

    session.lastAnswer = { w: cur.w, kind, completedNow, stage: next.stage };
    return session.lastAnswer;
  };

  session.finished = function () {
    return session.queue.length === 0;
  };

  session.accuracy = function () {
    const total = session.log.know + session.log.fuzzy + session.log.no;
    return total ? Math.round((session.log.know / total) * 100) : 0;
  };

  /** 作答前拍一张快照，手滑了可以整体退回 */
  session.snapshot = function () {
    return {
      queue: session.queue.map((x) => ({ w: x.w, kind: x.kind, stage: x.stage })),
      completed: session.completed.slice(),
      log: { ...session.log },
      cardShownAt: session.cardShownAt
    };
  };

  session.restore = function (snap) {
    if (!snap) return false;
    session.queue = snap.queue.map((x) => ({ w: x.w, kind: x.kind, stage: x.stage }));
    session.completed = snap.completed.slice();
    session.log = { ...snap.log };
    session.cardShownAt = snap.cardShownAt || 0;
    session.lastAnswer = null;
    return true;
  };

  return session;
}

/** 复习词的进场轮次：读进度，没有进度就从第一轮 */
function stageOf(progress) {
  return nextStageOf(progress);
}

/* ==== dictate.js ==== */
/**
 * 单词默写：看中文释义，把英文拼出来。
 * 拼错的词记一次错，并排到队尾再问一遍（只补问一次，避免死循环）。
 * 纯逻辑，不碰 DOM，方便直接测。
 */

function normalizeSpelling(s) {
  return String(s == null ? "" : s)
    .trim()
    .toLowerCase()
    .replace(/[\s\-'’]/g, "");
}

function createDictation(items) {
  const queue = (items || []).map((it) => ({ w: it.w, retry: false }));
  const total = queue.length;

  const d = {
    queue,
    total,
    completed: [],
    log: { correct: 0, wrong: 0 },
    last: null
  };

  d.current = function () {
    return queue.length ? queue[0] : null;
  };

  d.remaining = function () {
    return queue.length;
  };

  /** 只判对错，不推进；结果记在 d.last，等界面决定什么时候 commit */
  d.check = function (text) {
    const cur = queue[0];
    if (!cur) return null;
    const got = normalizeSpelling(text);
    const correct = got.length > 0 && got === normalizeSpelling(cur.w);
    d.last = { w: cur.w, correct: correct, input: String(text == null ? "" : text) };
    return { w: cur.w, correct: correct, expected: cur.w };
  };

  /** 直接放弃这一张：按拼错处理 */
  d.giveUp = function () {
    const cur = queue[0];
    if (!cur) return null;
    d.last = { w: cur.w, correct: false, input: "" };
    return { w: cur.w, correct: false, expected: cur.w };
  };

  /** 推进到下一张；返回是否整组结束 */
  d.commit = function () {
    if (!d.last) return null;
    const cur = queue.shift();
    if (!cur) { d.last = null; return null; }
    if (d.last.correct) {
      d.log.correct += 1;
      d.completed.push(cur.w);
    } else {
      d.log.wrong += 1;
      if (!cur.retry) queue.push({ w: cur.w, retry: true });
    }
    d.last = null;
    return { w: cur.w, done: queue.length === 0 };
  };

  /** 判对错并立刻推进（拼对时用） */
  d.submit = function (text) {
    const r = d.check(text);
    if (!r) return null;
    const c = d.commit();
    return { w: r.w, correct: r.correct, expected: r.expected, done: c ? c.done : true };
  };

  d.finished = function () {
    return queue.length === 0;
  };

  d.result = function () {
    return {
      total: total,
      correct: d.log.correct,
      wrong: d.log.wrong,
      asked: d.log.correct + d.log.wrong
    };
  };

  return d;
}

/* ==== timer.js ==== */
/**
 * 学习卡的 20 秒倒计时：到点自动跳过，避免一直卡在一张卡上。
 * 只有“要想一想”的卡才计时（第二轮、第三轮）；第一轮是阅读卡，不计时；
 * 已经翻面看答案的卡也不再催。计时逻辑与 DOM 无关，可注入时钟直接测。
 */

const CARD_SECONDS = 20;
const TIMEOUT_FEEDBACK = "fuzzy";

function createCardTimer(options) {
  const opts = options || {};
  const seconds = Number(opts.seconds || CARD_SECONDS);
  const clock = opts.now || function () { return Date.now(); };
  let deadline = 0;
  let running = false;

  return {
    seconds: seconds,
    start: function () {
      deadline = clock() + seconds * 1000;
      running = true;
      return deadline;
    },
    stop: function () {
      running = false;
    },
    reset: function () {
      running = false;
      deadline = 0;
    },
    isRunning: function () {
      return running;
    },
    remainingMs: function () {
      if (!running) return 0;
      return Math.max(0, deadline - clock());
    },
    remainingSeconds: function () {
      if (!running) return seconds;
      return Math.max(0, Math.ceil((deadline - clock()) / 1000));
    },
    expired: function () {
      return running && deadline - clock() <= 0;
    },
    /** 剩余比例，用于画进度条 */
    percent: function () {
      if (!running) return 100;
      return Math.round((Math.max(0, deadline - clock()) / (seconds * 1000)) * 100);
    }
  };
}

/** 这一张要不要计时：第一轮不计时，已翻面不计时 */
function shouldTimeCard(stage, flipped) {
  return Number(stage) >= 2 && !flipped;
}

/* ==== list.js ==== */
/**
 * 错词本 / 收藏 列表的查询与选择：纯函数，方便直接测。
 * 中文释义也能搜（原来只按整段重新渲染，输入法拼写会被打断）。
 */

function normalizeQuery(q) {
  return String(q == null ? "" : q).trim().toLowerCase();
}

function matchRow(row, q) {
  const key = normalizeQuery(q);
  if (!key) return true;
  const w = String(row.w == null ? "" : row.w).toLowerCase();
  const cn = String(row.cn == null ? "" : row.cn).toLowerCase();
  return w.indexOf(key) >= 0 || cn.indexOf(key) >= 0;
}

function filterRows(rows, query) {
  const q = normalizeQuery(query);
  return rows.filter((r) => matchRow(r, q));
}

function sortRows(rows, sort) {
  const list = rows.slice();
  if (sort === "count") {
    list.sort((a, b) => (b.wrongCount || 0) - (a.wrongCount || 0) || a.w.localeCompare(b.w));
  } else if (sort === "recent") {
    list.sort((a, b) => String(b.recent || "").localeCompare(String(a.recent || "")) || a.w.localeCompare(b.w));
  } else {
    list.sort((a, b) => a.w.localeCompare(b.w));
  }
  return list;
}

function allSelected(selected, keys) {
  if (!keys || !keys.length) return false;
  return keys.every((k) => selected.has(k));
}

/** 全选 / 取消全选：只作用在当前筛选出来的这些词上 */
function toggleSelectAll(selected, keys) {
  const on = allSelected(selected, keys);
  if (on) {
    for (const k of keys) selected.delete(k);
  } else {
    for (const k of keys) selected.add(k);
  }
  return !on;
}

/* ==== render.js ==== */
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hhmm(d) {
  if (!d) return "";
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}

function statusText(store) {
  if (!store.online) return "未连接本地服务";
  if (store.saveError) return "保存失败";
  return store.lastSavedAt ? "已保存 " + hhmm(store.lastSavedAt) : "已连接";
}

/* ================= 首页 ================= */
function renderHome(ctx) {
  const { state, plan, stats, summary, book, store, today } = ctx;
  const finished = stats.total > 0 && stats.done >= stats.total;
  const pct = stats.percent;
  const remaining = stats.remaining;
  const reviewLeft = stats.remainingReview;

  const ring = 'background:conic-gradient(#2563eb 0 ' + pct + '%,#eef0f2 0)';

  let title;
  if (stats.total === 0) title = "这本书的新词已经学完了";
  else if (finished) title = "今天的任务完成了";
  else title = "还剩 " + remaining + " 个词，先复习再学新词";

  const mainBtn = stats.total === 0 || finished
    ? '<button class="btn solid" data-act="extend-plan">再多背 10 个</button>'
    : '<button class="btn solid" data-act="start-study">开始学习</button>';
  const subBtn = finished || stats.total === 0
    ? '<button class="btn" data-act="open-wrong">去错词本</button>'
    : '<button class="btn" data-act="show-detail">看任务明细</button>';

  const dateStr = today.slice(5).replace("-", "月") + "日";

  const doneSet = new Set((plan && plan.done) || []);
  const newDone = ((plan && plan.newIds) || []).filter((w) => doneSet.has(w)).length;
  const revGoal = stats.reviewTotal || 0;
  const revDone = ((plan && plan.reviewIds) || []).filter((w) => doneSet.has(w)).length;
  const ratio = (a, b) => (b > 0 ? Math.min(100, Math.round((a / b) * 100)) : 0);

  return `
<div class="page">
  <div class="topbar">
    <div class="left">
      <h1>${esc(book.name)}</h1>
      <button class="btn sm" onclick="location.hash='library'">切换</button>
    </div>
    <span class="muted">${dateStr} · ${esc(statusText(store))}</span>
  </div>

  <div class="task${finished ? " done" : ""}">
    <div class="ring" style="${ring}"><div class="in"><b>${pct}%</b><span>已完成</span></div></div>
    <div class="task-main">
      <div class="kicker">今天的任务</div>
      <h2>${esc(title)}</h2>
      <div class="statcards">
        <div class="stat">
          <span class="si"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/></svg></span>
          <div class="sv"><b>${stats.newTotal}</b><span>个</span></div>
          <div class="sl">今日新词</div>
          <div class="sbar"><i style="width:${ratio(newDone, stats.newTotal)}%"></i></div>
        </div>
        <div class="stat">
          <span class="si"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg></span>
          <div class="sv"><b>${reviewLeft}</b><span>个</span></div>
          <div class="sl">待复习</div>
          <div class="sbar"><i style="width:${ratio(revDone, revGoal)}%"></i></div>
        </div>
        <div class="stat">
          <span class="si"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></span>
          <div class="sv"><b>${stats.done}</b><span>个</span></div>
          <div class="sl">已完成</div>
          <div class="sbar"><i style="width:${ratio(stats.done, stats.total)}%"></i></div>
        </div>
      </div>
    </div>
    <div class="task-act">${mainBtn}${subBtn}</div>
  </div>

  <div class="sec-title">当前词书进度</div>
  <div class="card">
    <div class="bar-row">
      <div class="bar"><i style="width:${summary.percent}%"></i></div>
      <span>已学 ${summary.learned} / ${summary.total} · 已掌握 ${summary.mastered}</span>
    </div>
  </div>

  <div class="sec-title">继续</div>
  <div class="entries">
    <a class="entry" href="#wrong">
      <div class="t"><b>错词本</b><span>${ctx.wrongCount ? "共 " + ctx.wrongCount + " 个词" : "还没有错词"}</span></div>
      <span class="n">${ctx.wrongCount}</span>
    </a>
    <a class="entry" href="#fav">
      <div class="t"><b>收藏</b><span>${ctx.starCount ? "共 " + ctx.starCount + " 个词" : "还没收藏单词"}</span></div>
      <span class="n">${ctx.starCount}</span>
    </a>
  </div>

  <div class="databar">
    <span class="p">${esc(store.dataPath || "未连接数据文件")}</span>
    <span class="sp"></span>
    <button class="btn sm" data-act="export-backup">导出备份</button>
    <button class="btn sm" data-act="pick-restore">从文件恢复</button>
  </div>
</div>`;
}

/* ================= 学习会话 ================= */
function renderStudyCard(ctx) {
  const { word, stage, flipped } = ctx;
  if (!word) return '<div class="qcard"><div class="hint">这一组已经结束</div></div>';

  const letters = word.w.split("").map((c) => "<b>" + esc(c) + "</b>").join("");
  const cols = (word.col || []).map((c) => "<b>" + esc(c) + "</b>").join("");

  if (stage === 1) {
    return `<div class="qcard">
      <div class="hint">先理解这个词怎么用</div>
      <div class="word">${esc(word.w)}</div>
      <div class="ph">${esc(word.p)}</div>
      <div class="cn"><em>${esc(word.pos)}</em>${esc(word.cn)}</div>
      <div class="ex">${esc(word.ex)}<span>${esc(word.excn)}</span></div>
      <div class="cols">${cols}</div>
    </div>`;
  }

  if (stage === 2) {
    if (!flipped) {
      return `<div class="qcard">
        <div class="hint">这个单词是什么意思？想好了再翻面</div>
        <div class="word">${esc(word.w)}</div>
        <div class="ph">${esc(word.p)}</div>
        <div class="flip-row"><button class="btn solid" data-act="flip">看答案</button></div>
      </div>`;
    }
    return `<div class="qcard">
      <div class="word" style="font-size:30px">${esc(word.w)}</div>
      <div class="cn" style="margin-top:18px"><em>${esc(word.pos)}</em>${esc(word.cn)}</div>
      <div class="ex">${esc(word.ex)}<span>${esc(word.excn)}</span></div>
    </div>`;
  }

  if (!flipped) {
    return `<div class="qcard">
      <div class="hint">这个意思，英文怎么拼？</div>
      <div class="cn big">${esc(word.cn)}</div>
      <div class="ph" style="margin-top:12px">${esc(word.pos)}</div>
      <div class="flip-row"><button class="btn solid" data-act="flip">看答案</button></div>
    </div>`;
  }
  return `<div class="qcard">
    <div class="word" style="font-size:34px">${esc(word.w)}</div>
    <div class="ph">${esc(word.p)}</div>
    <div class="letters">${letters}</div>
    <div class="cn" style="margin-top:16px"><em>${esc(word.pos)}</em>${esc(word.cn)}</div>
  </div>`;
}

function renderStudy(ctx) {
  const { session, stage, progressText, pct, flipped, word, starred, timed, seconds, canUndo } = ctx;
  const disabled = stage !== 1 && !flipped ? " dim" : "";
  const star = `<div class="cardstar${starred ? " on" : ""}" data-act="star-current" title="收藏这个单词">${starred ? "★" : "☆"}</div>`;
  const back = `<button class="btn b0${canUndo ? "" : " dim"}" data-act="undo"${canUndo ? "" : " disabled"}>上一个</button>`;
  const secs = seconds || 20;
  const timerRow = timed
    ? `<div class="r2">
        <span class="timer" id="studyTimer">${secs}</span>
        <span class="timerlabel">秒后自动跳过</span>
        <div class="tbar"><i id="timerFill" style="width:100%"></i></div>
      </div>`
    : `<div class="r2"><span class="timerlabel">阅读卡 · 不计时</span></div>`;
  return `
<div class="page">
  <div class="study-top">
    <div class="r1">
      <span class="stage ${stage === 2 ? "s2" : stage === 3 ? "s3" : ""}">${esc(stageName(stage))}</span>
      <span class="meta">${esc(progressText)}</span>
      <button class="btn sm" data-act="exit-study">退出</button>
    </div>
    ${timerRow}
    <div class="lbar"><i style="width:${pct}%"></i></div>
  </div>
  <div class="qwrap">${star}${renderStudyCard({ word, stage, flipped })}</div>
  <div class="fb">
    ${back}
    <button class="btn b1${disabled}" data-act="fb-no">不认识</button>
    <button class="btn b2${disabled}" data-act="fb-fuzzy">模糊</button>
    <button class="btn b3${disabled}" data-act="fb-know">认识</button>
  </div>
  <div class="kbd">空格 翻面 / 确认 · <kbd>1</kbd> 不认识 · <kbd>2</kbd> 模糊 · <kbd>3</kbd> 认识 · <kbd>←</kbd> 上一个</div>
</div>`;
}

/* ================= 结算 ================= */
function renderSummary(ctx) {
  const { session, seconds, isSpecial, canUndo } = ctx;
  const words = session.completed.length;
  const total = session.log.know + session.log.fuzzy + session.log.no;
  const acc = total ? Math.round((session.log.know / total) * 100) + "%" : "—";
  const avg = words ? Math.round(seconds / words) + " 秒" : "—";
  const mm = Math.floor(seconds / 60);
  const ss = seconds % 60;
  const warn = session.log.no;

  return `
<div class="page">
  <div class="topbar">
    <div class="left"><h1>这一组背完了</h1></div>
    <span class="muted">用时 ${mm} 分 ${ss} 秒</span>
  </div>

  <div class="card">
    <div class="sum-grid">
      <div class="cell"><b>${words}</b><span>完成词数</span></div>
      <div class="cell"><b>${isSpecial ? 0 : words}</b><span>新学</span></div>
      <div class="cell"><b>${isSpecial ? words : 0}</b><span>复习</span></div>
      <div class="cell"><b>${acc}</b><span>正确率</span></div>
      <div class="cell"><b>${warn}</b><span>新增错词</span></div>
      <div class="cell"><b>${avg}</b><span>平均每个词</span></div>
    </div>
    ${warn > 0 ? `<div class="warnline"><span>这一组有 ${warn} 个词记错了，建议去错词本加练一次。</span></div>` : ""}
  </div>

  <div class="row" style="margin-top:16px">
    ${canUndo ? '<button class="btn" data-act="undo">上一个（撤销最后一张）</button>' : ""}
    <button class="btn solid" data-act="again">再来一组</button>
    <button class="btn" data-act="open-wrong">去错词本看看</button>
    <button class="btn" data-act="go-home">回首页</button>
  </div>
</div>`;
}

/* ================= 词书与计划 ================= */
function renderLibrary(ctx) {
  const { state, books } = ctx;
  const booksHtml = books.map((b) => {
    const on = b.id === state.settings.currentBook;
    return `<div class="book${on ? " on" : ""}" data-act="switch-book" data-book="${esc(b.id)}">
      <div class="h"><b>${esc(b.name)}</b><span class="tag${on ? " on" : ""}">${on ? "使用中" : "切换"}</span></div>
      <div class="n">${b.total} 词 · 已学 ${b.learned}</div>
      <div class="bar"><i style="width:${b.percent}%"></i></div>
      <div class="foot"><span>掌握 ${b.mastered}</span><span>进度 ${b.percent}%</span></div>
    </div>`;
  }).join("");

  const n = state.settings.dailyNew;
  const chip = (v) => `<div class="c${n === v ? " on" : ""}" data-act="set-daily" data-n="${v}">${v}</div>`;

  return `
<div class="page">
  <div class="topbar">
    <div class="left"><h1>词书与计划</h1></div>
    <span class="muted">切换词书不影响另一本的进度</span>
  </div>

  <div class="books">${booksHtml}</div>

  <div class="sec-title">每日学习计划</div>
  <div class="card">
    <div class="setting">
      <div>
        <b style="font-size:14px">每天新学多少个词</b>
        <div class="hintline">按这个数量自动把词库切成每日任务，复习词另算</div>
      </div>
      <div class="chips">
        ${chip(20)}${chip(50)}${chip(100)}
        <input type="text" inputmode="numeric" placeholder="自定义" id="dailyInput" value="${n === 20 || n === 50 || n === 100 ? "" : n}" data-act="daily-input">
      </div>
    </div>
    <div class="hintline">修改后从明天算起，今天的任务不变。</div>
  </div>

  <div class="sec-title">危险操作</div>
  <div class="card dash">
    <div class="setting">
      <div>
        <b style="font-size:14px">重置进度 / 清空记忆记录</b>
        <div class="hintline">重置后这些词的复习间隔全部归零，需要输入「重置」两个字才执行，且无法撤销</div>
      </div>
      <div class="row">
        <button class="btn danger" data-act="reset-book">重置当前词书</button>
        <button class="btn danger" data-act="clear-all">清空全部记录</button>
      </div>
    </div>
  </div>
</div>`;
}

/* ================= 错词本 / 收藏 ================= */
function renderListBody(ctx) {
  const { rows, kind, selected } = ctx;
  if (!rows.length) {
    return `<div class="empty"><b>${kind === "wrong" ? "还没有错词，说明你背得挺稳" : "还没收藏单词"}</b>${kind === "wrong" ? "答错或标为「不认识」的词会自动出现在这里" : "学习时点单词右边的星星就能存下来"}</div>`;
  }
  return `<div class="list">${rows.map((r) => `
        <div class="item">
          <div class="chk${selected.has(r.key) ? " on" : ""}" data-act="toggle-sel" data-key="${esc(r.key)}"></div>
          <div class="w"><b>${esc(r.w)}</b><span>${esc(r.p)}</span></div>
          <div class="cn">${esc(r.cn)}</div>
          <div class="st">${r.wrongCount ? "错 " + r.wrongCount + " 次" : esc(r.stageText)}</div>
          <div class="star${r.star ? " on" : ""}" data-act="toggle-star" data-key="${esc(r.key)}">${r.star ? "★" : "☆"}</div>
          <button class="btn sm" data-act="dictate-one" data-key="${esc(r.key)}">默写</button>
        </div>`).join("")}</div>`;
}

function renderList(ctx) {
  const { rows, kind, query, sort, selected } = ctx;
  const title = kind === "wrong" ? "错词本" : "收藏";

  const sorts = sort === "wrong"
    ? [["count", "错误次数"], ["recent", "最近"], ["alpha", "字母"]]
    : [["alpha", "字母"], ["recent", "最近"]];

  const sortHtml = sorts.map(([k, label]) =>
    `<span class="s${sort === k ? " on" : ""}" data-act="set-sort" data-sort="${k}">${label}</span>`
  ).join("");

  const n = selected.size;
  const selbarId = kind === "wrong" ? "selWrong" : "selFav";
  const allOn = rows.length > 0 && rows.every((r) => selected.has(r.key));

  return `
<div class="page">
  <div class="topbar">
    <div class="left"><h1>${title}</h1><span class="muted" id="listCount">${rows.length} 个词</span></div>
  </div>

  <div class="listbar">
    <input type="text" placeholder="搜单词或中文释义" id="searchInput" value="${esc(query)}" data-act="search">
    <div class="sorts">${sortHtml}</div>
    <button class="btn sm" id="selAllBtn" data-act="select-all">${allOn ? "取消全选" : "全选"}</button>
  </div>

  <div id="listArea">${renderListBody({ rows, kind, selected })}</div>

  <div class="selbar${n ? " on" : ""}" id="${selbarId}">
    <span>已选 ${n} 个</span>
    <button class="btn sm" data-act="dictate-selected">默写所选</button>
    <button class="btn sm" data-act="study-selected">背所选</button>
    <button class="btn sm" data-act="clear-sel">取消</button>
  </div>
</div>`;
}

/* ================= 单词默写 ================= */
function renderDictateDone(ctx) {
  const { dict, back } = ctx;
  const r = dict.result();
  const asked = r.correct + r.wrong;
  const acc = asked ? Math.round((r.correct / asked) * 100) + "%" : "—";
  return `
<div class="page">
  <div class="topbar">
    <div class="left"><h1>这一组默写完了</h1></div>
    <span class="muted">共 ${r.total} 个词</span>
  </div>
  <div class="card">
    <div class="sum-grid">
      <div class="cell"><b>${r.total}</b><span>词数</span></div>
      <div class="cell"><b>${r.correct}</b><span>拼对</span></div>
      <div class="cell"><b>${r.wrong}</b><span>拼错</span></div>
      <div class="cell"><b>${acc}</b><span>正确率</span></div>
    </div>
  </div>
  <div class="row" style="margin-top:16px">
    <button class="btn solid" data-act="dict-again">再默一遍</button>
    <button class="btn" data-act="dict-exit">回${esc(back || "列表")}</button>
  </div>
</div>`;
}

function renderDictate(ctx) {
  const { dict, phase, word, back } = ctx;
  const cur = dict.current();
  if (!cur) return renderDictateDone({ dict, back });

  const pct = dict.total ? Math.round((dict.completed.length / dict.total) * 100) : 0;
  const idx = Math.min(dict.completed.length + 1, dict.total);

  const head = `
  <div class="study-top">
    <div class="r1">
      <span class="stage">单词默写</span>
      <span class="meta">第 ${idx} / ${dict.total} 个 · 拼对 ${dict.log.correct} · 拼错 ${dict.log.wrong}</span>
      <button class="btn sm" data-act="dict-exit">退出</button>
    </div>
    <div class="lbar"><i style="width:${pct}%"></i></div>
  </div>`;

  const body = phase === "reveal"
    ? `<div class="qcard">
        <div class="hint">正确拼写是</div>
        <div class="word">${esc(word.w)}</div>
        <div class="ph">${esc(word.p)}</div>
        <div class="cn"><em>${esc(word.pos)}</em>${esc(word.cn)}</div>
        <div class="ex">${esc(word.ex)}<span>${esc(word.excn)}</span></div>
        <div class="dictacts"><button class="btn solid" data-act="dict-next">下一个</button></div>
      </div>`
    : `<div class="qcard">
        <div class="hint">看中文，把英文拼出来</div>
        <div class="cn big">${esc(word.cn)}</div>
        <div class="ph" style="margin-top:12px">${esc(word.pos)}</div>
        <input class="dictin" id="dictInput" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="在这里输入英文，回车提交">
        <div class="dictacts">
          <button class="btn solid" data-act="dict-submit">提交</button>
          <button class="btn" data-act="dict-giveup">不会，看答案</button>
        </div>
      </div>`;

  return `
<div class="page">
  ${head}
  <div class="qwrap">${body}</div>
  <div class="kbd">回车 提交 / 下一个 · Esc 退出</div>
</div>`;
}

/* ================= 弹窗 ================= */
function renderConfirmModal(ctx) {
  const { title, text, word, okText } = ctx;
  return `<div class="mask" data-act="modal-mask">
    <div class="modal">
      <h3>${esc(title)}</h3>
      <p>${esc(text)}</p>
      <input type="text" id="confirmInput" placeholder="输入「${esc(word)}」确认" data-act="modal-input">
      <div class="acts">
        <button class="btn" data-act="modal-cancel">取消</button>
        <button class="btn solid" data-act="modal-ok">${esc(okText || "确认")}</button>
      </div>
    </div>
  </div>`;
}

const R = { esc, statusText, renderHome, renderStudyCard, renderStudy, renderSummary, renderLibrary, renderListBody, renderList, renderDictateDone, renderDictate, renderConfirmModal };

/* ==== store.js ==== */
const LOCAL_KEY = "bd_state_v1";

const store = {
  online: false,
  dataPath: "",
  lastSavedAt: null,
  saveError: null,
  onChange: null,

  _setSaved() {
    this.lastSavedAt = new Date();
    this.saveError = null;
    if (this.onChange) this.onChange();
  },

  async info() {
    try {
      const r = await fetch("/api/info", { cache: "no-store" });
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      this.online = true;
      this.dataPath = j.dataPath || "";
      return j;
    } catch (e) {
      this.online = false;
      this.dataPath = "";
      return null;
    }
  },

  async load() {
    try {
      const r = await fetch("/api/state", { cache: "no-store" });
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      this.online = true;
      if (j.corrupt) return { state: null, corrupt: true, backup: j.backup };
      if (!j.exists) return { state: null };
      return { state: j.data };
    } catch (e) {
      this.online = false;
      let raw = null;
      try { raw = localStorage.getItem(LOCAL_KEY); } catch (_) { raw = null; }
      if (!raw) return { state: null, offline: true };
      try { return { state: JSON.parse(raw), offline: true }; }
      catch (_) { return { state: null, offline: true }; }
    }
  },

  async save(state) {
    const text = JSON.stringify(state);
    if (!this.online) {
      try { localStorage.setItem(LOCAL_KEY, text); } catch (_) { }
      return { ok: false, error: "未连接本地数据服务" };
    }
    try {
      const r = await fetch("/api/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: text
      });
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || "save failed");
      this._setSaved();
      try { localStorage.setItem(LOCAL_KEY, text); } catch (_) { }
      return { ok: true };
    } catch (e) {
      this.saveError = e.message;
      try { localStorage.setItem(LOCAL_KEY, text); } catch (_) { }
      if (this.onChange) this.onChange();
      return { ok: false, error: e.message };
    }
  }
};

/* ==== app.js ==== */
const $ = (id) => document.getElementById(id);

const app = {
  state: null,
  today: "",
  view: "home",
  session: null,
  special: false,
  flipped: false,
  startedAt: 0,
  summary: null,
  selected: new Set(),
  rowKeys: [],
  query: "",
  wrongSort: "count",
  favSort: "alpha",
  modal: null,
  bannerKind: null,
  dict: null,
  dictItems: [],
  dictBook: {},
  dictPhase: "ask",
  dictBack: "wrong",
  undo: null
};

/* ================= 启动 ================= */
async function boot() {
  store.onChange = () => { updateStatus(); };
  const info = await store.info();

  if (!info) {
    showBanner("未连接本地数据服务，这次的学习记录只会暂存在浏览器里。请用「启动背单词.cmd」打开。", "err");
    $("sidePath").textContent = "未连接";
  } else {
    $("sidePath").textContent = store.dataPath;
  }

  const res = await store.load();
  if (res.corrupt) {
    showBanner("数据文件损坏，已改名留档：" + (res.backup || "（未知路径）") + "。请用「从文件恢复」导回备份。", "err");
  } else if (res.offline && info) {
    showBanner("读取数据失败，暂时使用浏览器里的副本。", "warn");
  }

  app.state = S.ensureShape(res.state);
  app.today = S.todayKey();
  P.ensureTodayPlan(app.state, app.today, app.state.settings.currentBook);

  route();

  // 第一次用（还没有数据文件）就先落一次盘，让 data.json 立刻存在，方便用户找到和备份
  if (info && !res.corrupt && !res.state) saveNow();

  heartbeat();
}

function heartbeat() {
  setInterval(() => { fetch("/api/ping", { cache: "no-store" }).catch(() => { }); }, 5000);
}

function updateStatus() {
  const t = R.statusText(store);
  const el = $("sideSaved");
  if (el) el.textContent = t;
  if (store.saveError && app.bannerKind !== "save") {
    showBanner("保存失败（" + store.saveError + "），数据已暂存，请点重试。", "warn", "重试", () => {
      store.saveError = null;
      saveNow().then(() => hideBanner());
    });
  }
}

let bannerTimer = null;
function showBanner(text, kind, btnText, onClick) {
  const el = $("banner");
  $("bannerText").textContent = text;
  el.className = "banner" + (kind === "warn" ? " warn" : "");
  el.hidden = false;
  const btn = $("bannerBtn");
  if (btnText) {
    btn.hidden = false;
    btn.textContent = btnText;
    btn.onclick = onClick;
  } else {
    btn.hidden = true;
    btn.onclick = null;
  }
  app.bannerKind = kind === "warn" ? "save" : "err";
}
function hideBanner() {
  $("banner").hidden = true;
  app.bannerKind = null;
}

/* ================= 保存 ================= */
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saveNow(); }, 300);
}

async function saveNow() {
  if (!app.state) return { ok: true };
  app.state.savedAt = new Date().toISOString();
  const r = await store.save(app.state);
  updateStatus();
  if (r.ok) hideBanner();
  return r;
}

window.addEventListener("beforeunload", () => {
  if (!app.state) return;
  try {
    navigator.sendBeacon("/api/state", new Blob([JSON.stringify(app.state)], { type: "application/json" }));
  } catch (_) { /* ignore */ }
});

/* ================= 路由 ================= */
function route() {
  const raw = (location.hash || "#home").slice(1);
  const known = ["home", "study", "summary", "library", "wrong", "fav", "dictate"];
  const view = known.includes(raw) ? raw : "home";

  document.body.classList.toggle("focus", view === "study" || view === "dictate");
  if (view !== "study") stopCardTimer();

  if (view === "study" && !app.session) {
    startPlanSession();
    return;
  }
  if (view === "dictate" && !app.dict) {
    location.hash = app.dictBack || "wrong";
    return;
  }
  app.view = view;
  document.querySelectorAll(".nav a").forEach((a) => {
    a.classList.toggle("on", a.dataset.nav === view);
  });
  render();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);

/* ================= 渲染分发 ================= */
function render() {
  switch (app.view) {
    case "study": return renderStudyView();
    case "dictate": return renderDictateView();
    case "summary": return renderSummaryView();
    case "library": return renderLibraryView();
    case "wrong": return renderListView("wrong");
    case "fav": return renderListView("fav");
    default: return renderHomeView();
  }
}

function renderHomeView() {
  const state = app.state;
  const plan = app.state.todayPlan;
  const bookId = plan ? plan.book : state.settings.currentBook;
  const summary = P.bookSummary(state, bookId);
  $("main").innerHTML = R.renderHome({
    state,
    plan,
    stats: P.planStats(state),
    summary,
    book: getBook(bookId),
    store,
    today: app.today,
    wrongCount: state.wrongBook.length,
    starCount: state.starred.length
  });
}

function renderLibraryView() {
  const books = BOOK_LIST.map((b) => P.bookSummary(app.state, b.id));
  $("main").innerHTML = R.renderLibrary({ state: app.state, books });
}

function renderListView(kind) {
  const rows = buildRows(kind);
  app.rowKeys = rows.map((r) => r.key);
  $("main").innerHTML = R.renderList({
    rows,
    kind,
    query: app.query,
    sort: kind === "wrong" ? app.wrongSort : app.favSort,
    selected: app.selected
  });
}

/** 只刷新列表区：输入框节点保持不动，中文输入法的拼写过程才不会被整页重渲染打断 */
function refreshListArea() {
  const kind = app.view;
  if (kind !== "wrong" && kind !== "fav") return;
  const rows = buildRows(kind);
  app.rowKeys = rows.map((r) => r.key);
  const area = $("listArea");
  if (area) area.innerHTML = R.renderListBody({ rows, kind, selected: app.selected });
  const cnt = $("listCount");
  if (cnt) cnt.textContent = rows.length + " 个词";
  const allBtn = $("selAllBtn");
  if (allBtn) allBtn.textContent = allSelected(app.selected, app.rowKeys) ? "取消全选" : "全选";
}

function updateSelbar() {
  const bar = document.querySelector(".selbar");
  if (!bar) return;
  const n = app.selected.size;
  bar.classList.toggle("on", n > 0);
  const span = bar.querySelector("span");
  if (span) span.textContent = "已选 " + n + " 个";
}

/** 全选后原地更新勾选状态，不整页重渲染，列表滚动位置不跳 */
function selectAllVisible() {
  const on = toggleSelectAll(app.selected, app.rowKeys);
  document.querySelectorAll(".item .chk").forEach((c) => {
    c.classList.toggle("on", app.selected.has(c.dataset.key));
  });
  const btn = $("selAllBtn");
  if (btn) btn.textContent = on ? "取消全选" : "全选";
  updateSelbar();
}

function buildRows(kind) {
  const keys = kind === "wrong" ? app.state.wrongBook : app.state.starred;
  let rows = keys.map((key) => {
    const { book, word } = S.splitKey(key);
    const data = findWord(book, word);
    if (!data) return null;
    const pr = S.getProgress(app.state, book, word);
    return {
      key,
      book,
      w: data.w,
      p: data.p,
      cn: data.cn,
      wrongCount: pr ? pr.wrongCount || 0 : 0,
      stageText: !pr ? "未学" : isMastered(pr) ? "已掌握" : "复习中",
      recent: pr ? pr.lastSeenAt || "" : "",
      star: kind === "fav" ? true : S.isStarred(app.state, book, word)
    };
  }).filter(Boolean);

  const q = app.query.trim().toLowerCase();
  const filtered = filterRows(rows, q);
  return sortRows(filtered, kind === "wrong" ? app.wrongSort : app.favSort);
}

/* ================= 学习会话 ================= */
function startPlanSession(itemsOverride) {
  const plan = app.state.todayPlan;
  if (!plan) { location.hash = "home"; return; }

  const items = itemsOverride || P.buildBatch(app.state);
  if (!items.length) {
    toast("今天的任务已经完成了");
    app.session = null;
    location.hash = "home";
    return;
  }

  const bookId = plan.book;
  app.session = createSession({
    items,
    today: app.today,
    mode: "plan",
    getProgress: (w) => S.getProgress(app.state, bookId, w),
    setProgress: (w, v) => {
      if (!app.state.books[bookId]) app.state.books[bookId] = {};
      app.state.books[bookId][w] = v;
    }
  });
  app.special = false;
  app.flipped = false;
  app.undo = null;
  app.startedAt = Date.now();
  app.view = "study";
  app.session.markShown(Date.now());
  document.body.classList.add("focus");
  renderStudyView();
}

function openStudyItems(items) {
  if (!items.length) { toast("没有可背的词"); return; }
  app.session = createSession({
    items,
    today: app.today,
    mode: "special",
    getProgress: (w) => {
      const bookId = app.state.settings.currentBook;
      return S.getProgress(app.state, bookId, w);
    },
    setProgress: (w, v) => {
      const bookId = app.state.settings.currentBook;
      if (!app.state.books[bookId]) app.state.books[bookId] = {};
      app.state.books[bookId][w] = v;
    }
  });
  app.special = true;
  app.flipped = false;
  app.undo = null;
  app.startedAt = Date.now();
  app.view = "study";
  app.session.markShown(Date.now());
  document.body.classList.add("focus");
  location.hash = "study";
  renderStudyView();
}

function renderStudyView() {
  const s = app.session;
  if (!s) { location.hash = "home"; return; }
  if (s.finished()) { finishSession(); return; }

  const cur = s.current();
  const bookId = app.special ? app.state.settings.currentBook : app.state.todayPlan.book;
  const word = findWord(bookId, cur.w);
  const done = s.completed.length;

  $("main").innerHTML = R.renderStudy({
    session: s,
    word,
    stage: cur.stage,
    flipped: app.flipped,
    starred: S.isStarred(app.state, bookId, cur.w),
    progressText: "已完成 " + done + " / " + s.total + " 个",
    pct: Math.round((done / s.total) * 100),
    timed: shouldTimeCard(cur.stage, app.flipped),
    seconds: CARD_SECONDS,
    canUndo: !!app.undo
  });

  startCardTimer();
}

/* ================= 20 秒倒计时 ================= */
const cardTimer = createCardTimer({ seconds: CARD_SECONDS });
let cardTickId = null;

function startCardTimer() {
  stopCardTimer();
  const cur = app.session && app.session.current();
  if (app.view !== "study" || !cur) return;
  if (!shouldTimeCard(cur.stage, app.flipped)) return;
  cardTimer.start();
  paintTimer();
  cardTickId = setInterval(cardTick, 250);
}

function stopCardTimer() {
  if (cardTickId) { clearInterval(cardTickId); cardTickId = null; }
  cardTimer.stop();
}

function paintTimer() {
  const el = $("studyTimer");
  if (!el) return;
  const left = cardTimer.remainingSeconds();
  el.textContent = String(left);
  el.classList.toggle("warn", left <= 5);
  const fill = $("timerFill");
  if (fill) fill.style.width = cardTimer.percent() + "%";
}

function cardTick() {
  if (document.hidden) return; // 切走窗口不计时，回来接着算
  paintTimer();
  if (!cardTimer.expired()) return;
  stopCardTimer();
  onCardTimeout();
}

function onCardTimeout() {
  const s = app.session;
  if (!s || app.view !== "study") return;
  const cur = s.current();
  if (!cur) return;
  toast(CARD_SECONDS + " 秒到，这个先记「模糊」，稍后会再出现");
  answer("fuzzy", true);
}

function flipCard() {
  const cur = app.session && app.session.current();
  if (!cur || cur.stage === 1) return;
  app.flipped = true;
  renderStudyView();
}

function answer(kind, force) {
  const s = app.session;
  if (!s) return;
  const cur = s.current();
  if (!cur) return;
  // 正常路径要求先翻面再作答；倒计时到点是程序代答，用 force 放行
  if (cur.stage !== 1 && !app.flipped && !force) return;

  // 先拍快照，供「上一个」撤销
  const bookIdBefore = app.special ? app.state.settings.currentBook : app.state.todayPlan.book;
  const wordKey = S.entryKey(bookIdBefore, cur.w);
  const prevProgress = S.getProgress(app.state, bookIdBefore, cur.w);
  app.undo = {
    session: s,
    bookId: bookIdBefore,
    word: cur.w,
    key: wordKey,
    snapshot: s.snapshot(),
    progress: prevProgress ? { ...prevProgress } : null,
    wasWrong: app.state.wrongBook.includes(wordKey),
    wasDone: !!(app.state.todayPlan && app.state.todayPlan.done.includes(cur.w))
  };

  const r = s.answer(kind, new Date());
  if (!r) { app.undo = null; return; }

  const bookId = app.special ? app.state.settings.currentBook : app.state.todayPlan.book;
  if (kind === "no") S.addWrong(app.state, bookId, r.w);
  if (r.completedNow && !app.special) P.markDone(app.state, r.w);

  app.flipped = false;
  save();

  if (s.finished()) finishSession();
  else {
    s.markShown(Date.now());
    renderStudyView();
  }
}

function finishSession() {
  const s = app.session;
  if (!s) { location.hash = "home"; return; }
  stopCardTimer();
  const seconds = Math.max(1, Math.round((Date.now() - app.startedAt) / 1000));
  app.summary = { seconds, special: app.special, session: s };
  app.state.history.sessions = (app.state.history.sessions || 0) + 1;
  save();
  app.view = "summary";
  location.hash = "summary";
  renderSummaryView();
}

function renderSummaryView() {
  if (!app.summary) { location.hash = "home"; return; }
  $("main").innerHTML = R.renderSummary({
    session: app.summary.session,
    seconds: app.summary.seconds,
    isSpecial: app.summary.special,
    canUndo: !!app.undo
  });
}

/* ================= 上一个（撤销上一张） ================= */
function undoLast() {
  const u = app.undo;
  if (!u || !app.session || u.session !== app.session) {
    toast("没有可以返回的上一步");
    return;
  }

  app.session.restore(u.snapshot);

  if (u.progress) {
    if (!app.state.books[u.bookId]) app.state.books[u.bookId] = {};
    app.state.books[u.bookId][u.word] = u.progress;
  } else if (app.state.books[u.bookId]) {
    delete app.state.books[u.bookId][u.word];
  }

  const wi = app.state.wrongBook.indexOf(u.key);
  if (!u.wasWrong && wi >= 0) app.state.wrongBook.splice(wi, 1);
  if (u.wasWrong && wi < 0) app.state.wrongBook.push(u.key);

  if (app.state.todayPlan) {
    const done = app.state.todayPlan.done;
    const di = done.indexOf(u.word);
    if (!u.wasDone && di >= 0) done.splice(di, 1);
    if (u.wasDone && di < 0) done.push(u.word);
  }

  app.undo = null;
  app.flipped = false;
  app.summary = null;
  save();

  document.body.classList.add("focus");
  app.view = "study";
  if (location.hash !== "#study") location.hash = "study";
  renderStudyView();
  toast("已返回上一个：" + u.word);
}

/* ================= 单词默写 ================= */
function startDictation(items, back) {
  const list = (items || []).filter((x) => x && x.w);
  if (!list.length) { toast("没有可默写的词"); return; }

  app.dictItems = list.map((x) => ({ w: x.w, book: x.book }));
  app.dictBook = {};
  app.dictItems.forEach((x) => { app.dictBook[x.w] = x.book; });
  app.dict = createDictation(app.dictItems);
  app.dictPhase = "ask";
  app.dictBack = back || (app.view === "fav" ? "fav" : "wrong");
  app.selected.clear();
  app.view = "dictate";
  document.body.classList.add("focus");
  if (location.hash !== "#dictate") location.hash = "dictate";
  renderDictateView();
}

function renderDictateView() {
  const d = app.dict;
  if (!d) { location.hash = app.dictBack || "wrong"; return; }
  const cur = d.current();
  const word = cur ? findWord(app.dictBook[cur.w] || app.state.settings.currentBook, cur.w) : null;
  $("main").innerHTML = R.renderDictate({
    dict: d,
    phase: app.dictPhase,
    word,
    back: app.dictBack === "fav" ? "收藏" : "错词本"
  });
  const inp = $("dictInput");
  if (inp) inp.focus();
}

function dictRecordWrong(word) {
  const book = app.dictBook[word];
  if (book) S.addWrong(app.state, book, word);
  save();
}

function dictSubmit() {
  const d = app.dict;
  if (!d) return;
  if (app.dictPhase === "reveal") { dictNext(); return; }

  const inp = $("dictInput");
  const r = d.check(inp ? inp.value : "");
  if (!r) return;

  if (r.correct) {
    d.commit();
    app.dictPhase = "ask";
    toast("✓ 拼对了：" + r.expected);
    renderDictateView();
  } else {
    // 判错但不推进，先把正确拼写亮出来，等她点「下一个」
    app.dictPhase = "reveal";
    dictRecordWrong(r.w);
    renderDictateView();
  }
}

function dictNext() {
  const d = app.dict;
  if (!d) return;
  d.commit();
  app.dictPhase = "ask";
  renderDictateView();
}

function dictGiveUp() {
  const d = app.dict;
  if (!d) return;
  const r = d.giveUp();
  if (!r) return;
  app.dictPhase = "reveal";
  dictRecordWrong(r.w);
  renderDictateView();
}

function exitDictation() {
  app.dict = null;
  app.dictPhase = "ask";
  document.body.classList.remove("focus");
  location.hash = app.dictBack || "wrong";
}

/* ================= 交互动作 ================= */
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-act]");
  if (!target) return;
  const act = target.dataset.act;
  if (!act) return;

  switch (act) {
    case "start-study":
      app.session = null;
      location.hash = "study";
      route();
      break;

    case "exit-study":
      app.session = null;
      app.flipped = false;
      app.undo = null;
      stopCardTimer();
      document.body.classList.remove("focus");
      location.hash = "home";
      break;

    case "flip": flipCard(); break;
    case "undo": undoLast(); break;
    case "fb-no": answer("no"); break;
    case "fb-fuzzy": answer("fuzzy"); break;
    case "fb-know": answer("know"); break;

    case "star-current": {
      const cur = app.session && app.session.current();
      if (!cur) return;
      const bookId = app.special ? app.state.settings.currentBook : app.state.todayPlan.book;
      const on = S.toggleStar(app.state, bookId, cur.w);
      save();
      renderStudyView();
      toast(on ? "已收藏「" + cur.w + "」" : "已取消收藏「" + cur.w + "」");
      break;
    }

    case "again":
      app.session = null;
      location.hash = "study";
      break;

    case "go-home":
      app.summary = null;
      location.hash = "home";
      break;

    case "open-wrong": location.hash = "wrong"; break;

    case "switch-book": {
      const id = target.dataset.book;
      if (!id || id === app.state.settings.currentBook) return;
      askConfirm({
        title: "切换到「" + getBook(id).name + "」？",
        text: "两本书的进度互不影响。今天已经生成的任务仍按原词书走完，明天起按新词书安排。",
        okText: "切换",
        onOk: () => {
          S.setCurrentBook(app.state, id);
          P.ensureTodayPlan(app.state, app.today, id);
          save();
          render();
          toast("已切换到" + getBook(id).name);
        }
      });
      break;
    }

    case "set-daily": {
      const n = Number(target.dataset.n);
      S.setDailyNew(app.state, n);
      save();
      render();
      toast("明天的每日新词数改为 " + app.state.settings.dailyNew + " 个");
      break;
    }

    case "reset-book": {
      const bookId = app.state.settings.currentBook;
      askConfirm({
        title: "重置「" + getBook(bookId).name + "」？",
        text: "这本书的进度、错词、收藏都会被清空，无法撤销。其他两本不受影响。",
        needWord: "重置",
        okText: "重置",
        danger: true,
        onOk: () => {
          S.resetBook(app.state, bookId);
          app.session = null;
          P.ensureTodayPlan(app.state, app.today, bookId);
          save();
          render();
          toast("已重置，这本书从零开始");
        }
      });
      break;
    }

    case "clear-all": {
      askConfirm({
        title: "清空全部记忆记录？",
        text: "三本词书的进度、错词本、收藏和今天的任务都会清空，无法撤销。",
        needWord: "重置",
        okText: "全部清空",
        danger: true,
        onOk: () => {
          S.clearAllRecords(app.state);
          app.session = null;
          P.ensureTodayPlan(app.state, app.today, app.state.settings.currentBook);
          save();
          render();
          toast("已清空全部记录");
        }
      });
      break;
    }

    case "toggle-sel": {
      const key = target.dataset.key;
      const on = !app.selected.has(key);
      if (on) app.selected.add(key);
      else app.selected.delete(key);
      target.classList.toggle("on", on);
      updateSelbar();
      break;
    }

    case "clear-sel": {
      app.selected.clear();
      document.querySelectorAll(".item .chk").forEach((c) => c.classList.remove("on"));
      const allBtn = $("selAllBtn");
      if (allBtn) allBtn.textContent = "全选";
      updateSelbar();
      break;
    }

    case "select-all":
      selectAllVisible();
      break;

    case "toggle-star": {
      const key = target.dataset.key;
      const { book, word } = S.splitKey(key);
      S.toggleStar(app.state, book, word);
      save();
      render();
      break;
    }

    case "study-one": {
      const key = target.dataset.key;
      const { book, word } = S.splitKey(key);
      const pr = S.getProgress(app.state, book, word);
      const prevBook = app.state.settings.currentBook;
      if (book !== prevBook) {
        S.setCurrentBook(app.state, book);
        save();
      }
      openStudyItems([{ w: word, kind: "special", stage: nextStageOf(pr) }]);
      break;
    }

    case "dictate-one": {
      const { book, word } = S.splitKey(target.dataset.key);
      startDictation([{ w: word, book }], app.view);
      break;
    }

    case "dictate-selected": {
      const items = [...app.selected].map((key) => {
        const { book, word } = S.splitKey(key);
        return { w: word, book };
      }).filter((x) => x.w);
      if (!items.length) { toast("先勾选要默写的词"); return; }
      startDictation(items, app.view);
      break;
    }

    case "dict-submit": dictSubmit(); break;
    case "dict-giveup": dictGiveUp(); break;
    case "dict-next": dictNext(); break;
    case "dict-exit": exitDictation(); break;

    case "dict-again": {
      startDictation(app.dictItems.slice(), app.dictBack);
      break;
    }

    case "study-selected": {
      const items = [...app.selected].map((key) => {
        const { book, word } = S.splitKey(key);
        if (book !== app.state.settings.currentBook) S.setCurrentBook(app.state, book);
        const pr = S.getProgress(app.state, book, word);
        return { w: word, kind: "special", stage: nextStageOf(pr) };
      }).filter((x) => x.w);
      app.selected.clear();
      openStudyItems(items);
      break;
    }

    case "set-sort": {
      const sort = target.dataset.sort;
      if (app.view === "wrong") app.wrongSort = sort;
      else app.favSort = sort;
      render();
      break;
    }

    case "extend-plan": {
      const added = P.extendPlan(app.state, 10);
      if (!added) { toast("今天没有任务可以追加"); return; }
      save();
      render();
      toast("已追加 10 个新词");
      break;
    }

    case "show-detail": {
      const st = P.planStats(app.state);
      toast("共 " + st.total + " 个词：" + st.reviewTotal + " 个复习 + " + st.newTotal + " 个新词");
      break;
    }

    case "export-backup": exportBackup(); break;
    case "pick-restore": pickRestore(); break;

    case "modal-cancel":
    case "modal-mask":
      if (act === "modal-mask" && e.target !== target) break;
      app.modal = null;
      renderModal();
      break;

    case "modal-ok": confirmModal(); break;
  }
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.act === "search") {
    app.query = t.value;
    // 输入法还在拼（拼音未上屏）时先不刷新，等 compositionend 再过滤，否则中文候选会被打断
    if (!e.isComposing) refreshListArea();
    return;
  }
  if (t.dataset.act === "daily-input") {
    const v = String(t.value).replace(/[^\d]/g, "");
    t.value = v;
  }
});

document.addEventListener("compositionend", (e) => {
  const t = e.target;
  if (t && t.dataset && t.dataset.act === "search") {
    app.query = t.value;
    refreshListArea();
  }
});

document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.act === "daily-input") {
    const n = Number(t.value || 20);
    S.setDailyNew(app.state, n);
    save();
    render();
    toast("明天的每日新词数改为 " + app.state.settings.dailyNew + " 个");
  }
});

document.addEventListener("keydown", (e) => {
  if (app.modal) {
    if (e.key === "Enter") { e.preventDefault(); confirmModal(); }
    if (e.key === "Escape") { app.modal = null; renderModal(); }
    return;
  }
  if (app.view === "dictate") {
    if (e.key === "Enter") { e.preventDefault(); dictSubmit(); return; }
    if (e.key === "Escape") { e.preventDefault(); exitDictation(); }
    return;
  }
  if (app.view === "summary") {
    if (e.key === "ArrowLeft") { e.preventDefault(); undoLast(); }
    return;
  }
  if (app.view !== "study" || !app.session) return;
  const tag = (document.activeElement && document.activeElement.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  const cur = app.session.current();
  if (!cur) return;

  if (e.code === "Space") {
    e.preventDefault();
    if (cur.stage !== 1 && !app.flipped) flipCard();
    else answer("know");
    return;
  }
  if (e.key === "1") { e.preventDefault(); answer("no"); }
  if (e.key === "2") { e.preventDefault(); answer("fuzzy"); }
  if (e.key === "3") { e.preventDefault(); answer("know"); }
  if (e.key === "ArrowLeft") { e.preventDefault(); undoLast(); }
});

/* ================= 弹窗 ================= */
function askConfirm(opts) {
  app.modal = { ...opts, value: "" };
  renderModal();
}

function renderModal() {
  const old = $("modalRoot");
  if (old) old.remove();
  if (!app.modal) return;
  const wrap = document.createElement("div");
  wrap.id = "modalRoot";
  wrap.innerHTML = R.renderConfirmModal({
    title: app.modal.title,
    text: app.modal.text,
    word: app.modal.needWord || "",
    okText: app.modal.okText
  });
  document.body.appendChild(wrap);
  const input = $("confirmInput");
  if (input) {
    if (!app.modal.needWord) input.style.display = "none";
    setTimeout(() => { if (app.modal && app.modal.needWord) input.focus(); }, 30);
    input.addEventListener("input", () => { app.modal.value = input.value; });
  }
}

function confirmModal() {
  const m = app.modal;
  if (!m) return;
  if (m.needWord) {
    const val = ($("confirmInput") && $("confirmInput").value || "").trim();
    if (val !== m.needWord) {
      toast("输入不正确，已取消", true);
      app.modal = null;
      renderModal();
      return;
    }
  }
  app.modal = null;
  renderModal();
  if (m.onOk) m.onOk();
}

/* ================= 备份与恢复 ================= */
async function exportBackup() {
  try {
    const r = await fetch("/api/state", { cache: "no-store" });
    const j = await r.json();
    if (!j.exists) { toast("还没有可备份的数据"); return; }
    const text = JSON.stringify(j.data, null, 2);
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "背单词数据_" + app.today + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    toast("已导出备份文件");
  } catch (e) {
    toast("导出失败：" + e.message, true);
  }
}

function pickRestore() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,application/json";
  input.onchange = () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      let parsed;
      try {
        parsed = JSON.parse(String(reader.result));
      } catch (e) {
        toast("这个文件不是合法的 JSON", true);
        return;
      }
      if (!parsed || typeof parsed !== "object" || !parsed.settings) {
        toast("这份文件看起来不是背单词的数据", true);
        return;
      }
      askConfirm({
        title: "用这份备份覆盖当前数据？",
        text: "当前进度会被这份文件替换，建议先导出一次备份。",
        okText: "覆盖",
        onOk: async () => {
          app.state = S.ensureShape(parsed);
          P.ensureTodayPlan(app.state, app.today, app.state.settings.currentBook);
          const r = await saveNow();
          if (!r.ok) { toast("恢复后保存失败：" + r.error, true); return; }
          app.session = null;
          location.hash = "home";
          route();
          toast("已恢复，共 " + (app.state.wrongBook.length) + " 个错词记录");
        }
      });
    };
    reader.readAsText(file, "utf-8");
  };
  input.click();
}

/* ================= 提示 ================= */
let toastTimer = null;
function toast(msg, isErr) {
  const el = $("toast");
  el.textContent = msg;
  el.className = "toast on" + (isErr ? " err" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = "toast"; }, 2400);
}

boot();
})();
