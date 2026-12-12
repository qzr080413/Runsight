// 四六级核心必考词：从两本高频词书中挑出最高频的部分，再补充专属词条
import { cet4_high } from "./cet4.js";
import { cet6_high } from "./cet6.js";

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

export const cet_core = merge();