import './App.css'

const fundamentals = [
  {
    title: '握拍入门',
    description: '先学大陆式与半西方式。别一上来研究太多流派，能稳定出球比姿势漂亮重要。',
  },
  {
    title: '正手基础',
    description: '先练引拍、转髋、随挥。目标不是发力，而是把球连续送进场。',
  },
  {
    title: '双反与单反认知',
    description: '新手更建议先上双反，容错更高；单反帅，但学习曲线更陡。',
  },
  {
    title: '发球起步',
    description: '先拆成抛球、奖杯姿势、挥拍三段，别急着追求ACE。',
  },
]

const drills = [
  {
    day: 'Day 1',
    focus: '握拍 + 颠球 + 原地挥拍',
    duration: '30 分钟',
  },
  {
    day: 'Day 3',
    focus: '正手定点喂球 + 脚步小碎步',
    duration: '45 分钟',
  },
  {
    day: 'Day 5',
    focus: '反手基础 + 挥拍轨迹稳定',
    duration: '45 分钟',
  },
  {
    day: 'Day 7',
    focus: '发球动作拆解 + 简单对拉',
    duration: '60 分钟',
  },
]

const mistakes = [
  '一上来就猛发力，动作直接散掉',
  '只看手，不用腿，击球点总是乱',
  '想一步学成比赛动作，结果基础全空',
  '训练只追求酷，不追求稳定性',
]

function App() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Tennis Tutorial App</span>
          <h1>网球教程，先把基础打扎实</h1>
          <p className="hero-text">
            这是一个轻量版网球教程 Web App，适合零基础到初学者。
            先学会稳定击球、基础脚步和动作拆解，再谈速度、旋转和比赛策略。
          </p>
          <div className="hero-actions">
            <a href="#path" className="primary-btn">开始学习</a>
            <a href="#plan" className="secondary-btn">7 天训练计划</a>
          </div>
        </div>
        <div className="hero-card">
          <div className="court-line" />
          <p className="card-kicker">新手优先级</p>
          <h2>稳定 {'>'} 力量 {'>'} 花活</h2>
          <ul>
            <li>先把 10 个球打进 7 个</li>
            <li>先学移动和击球点</li>
            <li>先做可重复动作，再谈风格</li>
          </ul>
        </div>
      </section>

      <section id="path" className="section">
        <div className="section-heading">
          <span className="section-tag">学习路径</span>
          <h2>第一阶段别贪，先过这四关</h2>
        </div>
        <div className="card-grid">
          {fundamentals.map((item) => (
            <article key={item.title} className="info-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="plan" className="section section-alt">
        <div className="section-heading">
          <span className="section-tag">训练计划</span>
          <h2>7 天起步版</h2>
        </div>
        <div className="plan-list">
          {drills.map((item) => (
            <article key={item.day} className="plan-item">
              <div>
                <p className="plan-day">{item.day}</p>
                <h3>{item.focus}</h3>
              </div>
              <span className="plan-duration">{item.duration}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section tips-layout">
        <article className="tips-card">
          <span className="section-tag">常见错误</span>
          <h2>新手最容易踩的坑</h2>
          <ul className="mistake-list">
            {mistakes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="tips-card dark">
          <span className="section-tag">一句话建议</span>
          <h2>别急着像职业选手，先像个稳定的初学者</h2>
          <p>
            绝大多数人不是缺教程，而是缺一个不花哨、能坚持、能复现的入门顺序。
            这版 App 就是先把那个顺序给你立住。
          </p>
        </article>
      </section>
    </main>
  )
}

export default App
