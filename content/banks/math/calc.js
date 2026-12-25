window.QB_MATH = window.QB_MATH || {};
/* 数学分析 · 计算题：46 题（由旧版工科数分刷题 App 转换） */
window.QB_MATH.calc = [
  {
    "q": "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\tan\\dfrac{\\pi x}{2x+1}\\right)^{\\frac1x}$。",
    "a": [
      "1",
      "e^0",
      "$1$"
    ],
    "e": "记 $u=\\dfrac{\\pi x}{2x+1}=\\dfrac\\pi2-\\dfrac{\\pi}{2(2x+1)}$，于是 $\\tan u=\\cot\\dfrac{\\pi}{2(2x+1)}\\sim\\dfrac{2(2x+1)}{\\pi}=\\dfrac{4x+2}{\\pi}$。\n原式 $=\\exp\\left\\{\\dfrac1x\\ln\\tan u\\right\\}$，而 $\\dfrac1x\\ln\\dfrac{4x+2}{\\pi}=\\dfrac{\\ln(4x+2)-\\ln\\pi}{x}\\to0$。\n故原极限 $=e^{0}=1$。\n易错提示：无穷大的“底数 + 趋于 0 的指数”，先取对数，再抓主部。\n【来源】2025A 第8题 · 函数极限"
  },
  {
    "q": "求不定积分 $\\int\\sqrt{x}(\\ln x)^{2}\\,dx$。",
    "a": [
      "(2/3)x^(3/2)ln^2x-(8/9)x^(3/2)lnx+16/27x^(3/2)+C",
      "$\\dfrac23x^{3/2}\\ln^2x-\\dfrac89x^{3/2}\\ln x+\\dfrac{16}{27}x^{3/2}+C$"
    ],
    "e": "$\\int x^{1/2}\\ln^2x\\,dx=\\dfrac23x^{3/2}\\ln^2x-\\dfrac23\\int x^{3/2}\\cdot\\dfrac{2\\ln x}{x}dx=\\dfrac23x^{3/2}\\ln^2x-\\dfrac43\\int x^{1/2}\\ln x\\,dx$。\n再分部：$\\int x^{1/2}\\ln x\\,dx=\\dfrac23x^{3/2}\\ln x-\\dfrac23\\int x^{1/2}dx=\\dfrac23x^{3/2}\\ln x-\\dfrac49x^{3/2}$。\n代回得 $\\dfrac23x^{3/2}\\ln^2x-\\dfrac89x^{3/2}\\ln x+\\dfrac{16}{27}x^{3/2}+C$。\n易错提示：$\\int x^a\\ln^n x\\,dx$ 一律分部 $n$ 次，系数逐次变化，注意别丢 $C$。\n【来源】2025A 第9题 · 不定积分"
  },
  {
    "q": "求定积分 $\\int_0^{\\ln2}\\sqrt{e^{x}-1}\\,dx$。",
    "a": [
      "2-π/2",
      "2-pi/2",
      "2-\\pi/2",
      "$2-\\dfrac\\pi2$"
    ],
    "e": "令 $t=\\sqrt{e^x-1}$，则 $e^x=1+t^2$，$x=\\ln(1+t^2)$，$dx=\\dfrac{2t}{1+t^2}dt$。\n$x:0\\to\\ln2$ 对应 $t:0\\to1$。\n原式 $=\\int_0^1t\\cdot\\dfrac{2t}{1+t^2}dt=2\\int_0^1\\dfrac{t^2}{1+t^2}dt=2\\int_0^1\\left(1-\\dfrac{1}{1+t^2}\\right)dt$。\n$=2\\left[t-\\arctan t\\right]_0^1=2\\left(1-\\dfrac\\pi4\\right)=2-\\dfrac\\pi2$。\n易错提示：含 $\\sqrt{e^x-1}$ 时令整个根式为 $t$ 最省事，别硬凑 $e^x$。\n【来源】2025A 第10题 · 定积分"
  },
  {
    "q": "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\int_{0}^{x}e^{t^{2}}dt\\right)^{\\frac{1}{x^{2}}}$。",
    "a": [
      "e",
      "$e$"
    ],
    "e": "记 $L=\\left(\\int_0^xe^{t^2}dt\\right)^{1/x^2}$，取对数 $\\ln L=\\dfrac{\\ln\\int_0^xe^{t^2}dt}{x^2}$（$\\dfrac{\\infty}{\\infty}$ 型）。\n洛必达法则：$\\lim\\ln L=\\lim\\dfrac{\\dfrac{e^{x^2}}{\\int_0^xe^{t^2}dt}}{2x}=\\dfrac12\\lim\\dfrac{e^{x^2}}{x\\int_0^xe^{t^2}dt}$。\n再洛必达：$=\\lim\\limits_{x\\to+\\infty}\\dfrac{xe^{x^2}}{\\int_0^xe^{t^2}dt+xe^{x^2}}=\\lim\\dfrac{e^{x^2}+2x^2e^{x^2}}{2e^{x^2}+2x^2e^{x^2}}=1$。\n故 $\\lim\\ln L=1$，$\\lim L=e$。\n易错提示：上限为 $x$ 的变限积分做分母时，反复洛必达并抓 $e^{x^2}$ 主项。\n【来源】2025B 第8题 · 函数极限"
  },
  {
    "q": "求不定积分 $\\int\\dfrac{x+\\sin x}{1+\\cos x}\\,dx$。",
    "a": [
      "xtan(x/2)+C",
      "x tan(x/2)+C",
      "x*tan(x/2)+C",
      "$x\\tan\\dfrac x2+C$"
    ],
    "e": "利用三角恒等式：$\\dfrac{x+\\sin x}{1+\\cos x}=\\dfrac x2\\sec^2\\dfrac x2+\\tan\\dfrac x2$。\n令 $u=\\dfrac x2$，则 $dx=2du$，积分化为 $2\\int u\\sec^2u\\,du+2\\int\\tan u\\,du$。\n$\\int u\\sec^2udu=u\\tan u+\\ln|\\cos u|$，$\\int\\tan udu=-\\ln|\\cos u|$。\n相加得原积分 $=x\\tan\\dfrac x2+C$。\n易错提示：$1+\\cos x=2\\cos^2\\dfrac x2$，把分母先降幂是这类题的关键一步。\n【来源】2025B 第9题 · 不定积分"
  },
  {
    "q": "求定积分 $\\int_{0}^{2}(2x+1)\\sqrt{2x-x^{2}}\\,dx$。",
    "a": [
      "3π/2",
      "3pi/2",
      "3\\pi/2",
      "$\\dfrac{3\\pi}{2}$"
    ],
    "e": "配方：$2x-x^2=1-(x-1)^2$，令 $x-1=\\sin\\theta$，$\\theta\\in\\left[-\\dfrac\\pi2,\\dfrac\\pi2\\right]$，$dx=\\cos\\theta\\,d\\theta$。\n则 $\\sqrt{2x-x^2}=\\cos\\theta$，$2x+1=2\\sin\\theta+3$。\n原式 $=\\int_{-\\pi/2}^{\\pi/2}(2\\sin\\theta+3)\\cos^2\\theta\\,d\\theta$。\n其中 $2\\sin\\theta\\cos^2\\theta$ 为奇函数积分为 $0$，$3\\cos^2\\theta$ 为偶函数，故原式 $=6\\int_0^{\\pi/2}\\cos^2\\theta\\,d\\theta=6\\cdot\\dfrac\\pi4=\\dfrac{3\\pi}{2}$。\n易错提示：对称区间先看奇偶性，能省掉一半计算。\n【来源】2025B 第10题 · 定积分"
  },
  {
    "q": "求极限 $\\lim\\limits_{x\\to\\frac\\pi2}(\\tan x)^{2x-\\pi}$。",
    "a": [
      "1",
      "$1$"
    ],
    "e": "令 $u=x-\\dfrac\\pi2\\to0$，则 $\\tan x=-\\cot u$，$2x-\\pi=2u$。\n原式 $=(-\\cot u)^{2u}=\\left|\\cot u\\right|^{2u}=\\exp\\left\\{2u\\ln|\\cot u|\\right\\}$。\n当 $u\\to0$ 时 $|\\cot u|\\sim\\dfrac1{|u|}$，$2u\\ln\\dfrac1{|u|}\\to0$。\n故原极限 $=e^0=1$。\n易错提示：底数在 $\\dfrac\\pi2$ 附近变号，取绝对值再讨论（指数为偶数倍）。\n【来源】2024A 第8题 · 函数极限"
  },
  {
    "q": "设 $\\begin{cases}x=t^{2}+2t\\\\ y=t^{4}+4t\\end{cases}$，求 $\\dfrac{dy}{dx}$，$\\dfrac{d^{2}y}{dx^{2}}$。",
    "a": [
      "2(t^2-t+1),(2t-1)/(t+1)",
      "$\\dfrac{dy}{dx}=2(t^{2}-t+1),\\quad\\dfrac{d^{2}y}{dx^{2}}=\\dfrac{2t-1}{t+1}$"
    ],
    "e": "$\\dfrac{dx}{dt}=2t+2=2(t+1)$，$\\dfrac{dy}{dt}=4t^3+4=4(t^3+1)=4(t+1)(t^2-t+1)$。\n$\\dfrac{dy}{dx}=\\dfrac{4(t+1)(t^2-t+1)}{2(t+1)}=2(t^2-t+1)$。\n$\\dfrac{d}{dt}\\left[2(t^2-t+1)\\right]=4t-2$，故 $\\dfrac{d^2y}{dx^2}=\\dfrac{4t-2}{2(t+1)}=\\dfrac{2t-1}{t+1}$。\n易错提示：$t^3+1$ 要因式分解，否则约分约不掉。\n【来源】2024A 第9题 · 参数方程求导"
  },
  {
    "q": "求积分 $\\int_{0}^{\\pi}\\dfrac{x\\sin x}{1+\\cos^{2}x}\\,dx$。",
    "a": [
      "π^2/4",
      "pi^2/4",
      "π²/4",
      "$\\dfrac{\\pi^{2}}{4}$"
    ],
    "e": "令 $x=\\pi-t$，得 $I=\\int_0^{\\pi}\\dfrac{(\\pi-t)\\sin t}{1+\\cos^2t}dt=\\pi\\int_0^{\\pi}\\dfrac{\\sin t}{1+\\cos^2t}dt-I$。\n故 $2I=\\pi\\int_0^{\\pi}\\dfrac{\\sin x}{1+\\cos^2x}dx=\\pi\\left[-\\arctan(\\cos x)\\right]_0^{\\pi}=\\pi\\left(\\dfrac\\pi4+\\dfrac\\pi4\\right)=\\dfrac{\\pi^2}{2}$。\n所以 $I=\\dfrac{\\pi^2}{4}$。\n易错提示：$\\int_0^{\\pi}xf(\\sin x)dx=\\dfrac\\pi2\\int_0^{\\pi}f(\\sin x)dx$ 是常用结论。\n【来源】2024A 第10题 · 定积分"
  },
  {
    "q": "求极限 $\\lim\\limits_{x\\to0}\\dfrac{\\int_{0}^{x}(x-t)\\sin t\\,dt}{\\int_{0}^{x}\\ln(1+t^{2})\\,dt}$。",
    "a": [
      "1/2",
      "0.5",
      "$\\dfrac12$"
    ],
    "e": "分子 $=x\\int_0^x\\sin t\\,dt-\\int_0^xt\\sin t\\,dt$，用等价无穷小：$\\int_0^x\\sin t\\,dt\\sim\\dfrac{x^2}{2}$，$\\int_0^xt\\sin t\\,dt\\sim\\dfrac{x^3}{3}$。\n故分子 $\\sim x\\cdot\\dfrac{x^2}{2}-\\dfrac{x^3}{3}=\\dfrac{x^3}{6}$。\n分母：$\\ln(1+t^2)\\sim t^2$，$\\int_0^x t^2dt=\\dfrac{x^3}{3}$。\n故原式 $=\\dfrac{1/6}{1/3}=\\dfrac12$。\n易错提示：分子可先拆分再等价，也可直接两次洛必达（注意上下限函数求导）。\n【来源】2024B 第8题 · 函数极限"
  },
  {
    "q": "设 $f(x)$ 三阶可导且 $f''(t)\\ne0$，$\\begin{cases}x=f'(t)\\\\ y=tf'(t)-f(t)\\end{cases}$，求 $\\dfrac{dy}{dx}$，$\\dfrac{d^{2}y}{dx^{2}}$。",
    "a": [
      "t,1/f''(t)",
      "t,1/f''",
      "$\\dfrac{dy}{dx}=t,\\qquad\\dfrac{d^{2}y}{dx^{2}}=\\dfrac{1}{f''(t)}$"
    ],
    "e": "$\\dfrac{dx}{dt}=f''(t)$，$\\dfrac{dy}{dt}=f'(t)+tf''(t)-f'(t)=tf''(t)$。\n$\\dfrac{dy}{dx}=\\dfrac{tf''(t)}{f''(t)}=t$。\n$\\dfrac{d^2y}{dx^2}=\\dfrac{\\dfrac{d}{dt}(t)}{\\dfrac{dx}{dt}}=\\dfrac{1}{f''(t)}$。\n易错提示：这是“曲线 $y=tf'-f$ 与 $x=f'$”的经典结构，一阶导恰为 $t$。\n【来源】2024B 第9题 · 参数方程求导"
  },
  {
    "q": "求积分 $\\int_{0}^{\\pi}\\dfrac{dx}{2+\\cos x}$。",
    "a": [
      "π/√3",
      "π/sqrt3",
      "pi/√3",
      "$\\dfrac{\\pi}{\\sqrt3}$"
    ],
    "e": "令 $t=\\tan\\dfrac x2$，$dx=\\dfrac{2dt}{1+t^2}$，$\\cos x=\\dfrac{1-t^2}{1+t^2}$，$x:0\\to\\pi$ 对应 $t:0\\to+\\infty$。\n由 $\\cos x=\\dfrac{1-t^2}{1+t^2}$ 得 $2+\\cos x=\\dfrac{3+t^2}{1+t^2}$，故 $\\dfrac{dx}{2+\\cos x}=\\dfrac{1+t^2}{3+t^2}\\cdot\\dfrac{2dt}{1+t^2}=\\dfrac{2dt}{3+t^2}$，原式 $=\\int_0^{+\\infty}\\dfrac{2dt}{3+t^2}$。\n$=\\dfrac{2}{\\sqrt3}\\left[\\arctan\\dfrac{t}{\\sqrt3}\\right]_0^{+\\infty}=\\dfrac{2}{\\sqrt3}\\cdot\\dfrac\\pi2=\\dfrac{\\pi}{\\sqrt3}$。\n易错提示：有理三角函数积分：先看万能代换，或写成对称区间用 $x\\mapsto\\pi-x$。\n【来源】2024B 第10题 · 定积分"
  },
  {
    "q": "求极限 $\\lim\\limits_{x\\to0}\\dfrac{\\ln(1+x+x^{2})+\\ln(1-x+x^{2})}{\\sec x-\\cos x}$。",
    "a": [
      "1",
      "$1$"
    ],
    "e": "分子：$\\ln\\left[(1+x+x^2)(1-x+x^2)\\right]=\\ln(1+x^2+x^4)\\sim x^2$。\n分母：$\\sec x-\\cos x=\\dfrac{1-\\cos^2x}{\\cos x}=\\dfrac{\\sin^2x}{\\cos x}\\sim x^2$。\n故原式 $=\\lim\\dfrac{x^2}{x^2}=1$。\n易错提示：对数相加先合并，往往会出现漂亮的 $(1+x^2)^2-x^2$。\n【来源】2023A 第1题 · 函数极限"
  },
  {
    "q": "求不定积分 $\\int\\sqrt{\\dfrac{x-1}{2-x}}\\,dx,\\ 1<x<2$。",
    "a": [
      "arctan√((x-1)/(2-x))-√((x-1)(2-x))+C",
      "$\\arctan\\sqrt{\\dfrac{x-1}{2-x}}-\\sqrt{(x-1)(2-x)}+C$"
    ],
    "e": "令 $u=\\sqrt{\\dfrac{x-1}{2-x}}$，解得 $x=\\dfrac{2u^2+1}{u^2+1}$，$dx=\\dfrac{2u}{(u^2+1)^2}du$，且 $2-x=\\dfrac{1}{u^2+1}$。\n原式 $=\\int u\\cdot\\dfrac{2u}{(1+u^2)^2}du=2\\int\\dfrac{u^2}{(1+u^2)^2}du$。\n$\\int\\dfrac{u^2}{(1+u^2)^2}du=\\dfrac12\\arctan u-\\dfrac{u}{2(1+u^2)}$，故原式 $=\\arctan u-\\dfrac{u}{1+u^2}+C$。\n回代并注意 $\\dfrac{u}{1+u^2}=\\sqrt{(x-1)(2-x)}$，得 $\\arctan\\sqrt{\\dfrac{x-1}{2-x}}-\\sqrt{(x-1)(2-x)}+C$。\n易错提示：有理式根号优先“整体代换”，比三角代换更直接。\n【来源】2023A 第2题 · 不定积分"
  },
  {
    "q": "已知 $f(x)=\\int_{0}^{1}\\dfrac{x^{2}-y^{2}}{x^{2}+y^{2}}\\,dy$，求 $\\int_{0}^{1}f(x)\\,dx$。",
    "a": [
      "0",
      "$0$"
    ],
    "e": "$f(x)=\\int_0^1\\left(1-\\dfrac{2y^2}{x^2+y^2}\\right)dy=1-2\\int_0^1\\left(1-\\dfrac{x^2}{x^2+y^2}\\right)dy=-1+2x\\arctan\\dfrac1x\\ (x>0)$。\n$\\int_0^1x\\arctan\\dfrac1x\\,dx=\\left[\\dfrac{x^2}{2}\\arctan\\dfrac1x\\right]_0^1+\\dfrac12\\int_0^1\\dfrac{x^2}{1+x^2}dx=\\dfrac\\pi8+\\dfrac12\\left(1-\\dfrac\\pi4\\right)=\\dfrac12$。\n故 $\\int_0^1f(x)dx=-1+2\\cdot\\dfrac12=0$。\n易错提示：被积函数关于 $x,y$ 反对称，结果常为 0；算出 $f(x)$ 再积分更稳。\n【来源】2023A 第3题 · 定积分"
  },
  {
    "q": "求极限 $\\lim\\limits_{x\\to0^{+}}\\dfrac{1-\\sqrt{\\cos x}}{x\\left(1-\\cos\\sqrt x\\right)}$。",
    "a": [
      "1/2",
      "$\\dfrac12$"
    ],
    "e": "分母：$1-\\cos\\sqrt x\\sim\\dfrac{x}{2}$，故分母 $\\sim\\dfrac{x^2}{2}$。\n分子：$1-\\sqrt{\\cos x}=\\dfrac{1-\\cos x}{1+\\sqrt{\\cos x}}\\sim\\dfrac{x^2/2}{2}=\\dfrac{x^2}{4}$。\n故原式 $=\\dfrac{x^2/4}{x^2/2}=\\dfrac12$。\n易错提示：根号差式先有理化，再把 $1-\\cos$ 换成等价无穷小。\n【来源】2023B 第1题 · 函数极限"
  },
  {
    "q": "求不定积分 $\\int\\sqrt{1-x^{2}}\\arcsin x\\,dx$。",
    "a": [
      "(1/4)arcsin^2x+(1/2)x√(1-x^2)arcsinx-(1/4)x^2+C",
      "$\\dfrac14\\arcsin^2x+\\dfrac12x\\sqrt{1-x^2}\\arcsin x-\\dfrac14x^2+C$"
    ],
    "e": "令 $x=\\sin t,\\ t\\in\\left[-\\dfrac\\pi2,\\dfrac\\pi2\\right]$，则 $\\arcsin x=t$，$dx=\\cos t\\,dt$，$\\sqrt{1-x^2}=\\cos t$。\n原式 $=\\int t\\cos^2tdt=\\dfrac12\\int t(1+\\cos2t)dt=\\dfrac{t^2}{4}+\\dfrac14\\int t\\,d(\\sin2t)$。\n$=\\dfrac{t^2}{4}+\\dfrac14t\\sin2t+\\dfrac18\\cos2t+C$（$\\int t\\sin2t\\,dt=-\\dfrac{t\\cos2t}{2}+\\dfrac{\\sin2t}{4}$）。\n回代 $t=\\arcsin x$，$\\sin2t=2x\\sqrt{1-x^2}$，$\\cos2t=1-2x^2$，得 $\\dfrac14\\arcsin^2x+\\dfrac12x\\sqrt{1-x^2}\\arcsin x-\\dfrac14x^2+C$。\n易错提示：凡是 $\\arcsin x$ 与 $\\sqrt{1-x^2}$ 同时出现，直接 $x=\\sin t$。\n【来源】2023B 第2题 · 不定积分"
  },
  {
    "q": "计算定积分 $\\int_{0}^{1}e^{2\\sqrt{x+1}}\\,dx$。",
    "a": [
      "(√2-1/2)e^(2√2)-e^2/2",
      "$\\left(\\sqrt2-\\dfrac12\\right)e^{2\\sqrt2}-\\dfrac12e^{2}$"
    ],
    "e": "令 $t=\\sqrt{x+1}$，则 $x=t^2-1$，$dx=2t\\,dt$，$x:0\\to1$ 对应 $t:1\\to\\sqrt2$。\n原式 $=\\int_1^{\\sqrt2}e^{2t}\\cdot2t\\,dt=\\int_1^{\\sqrt2}t\\,d\\left(e^{2t}\\right)$。\n$=\\left[te^{2t}\\right]_1^{\\sqrt2}-\\int_1^{\\sqrt2}e^{2t}dt=\\sqrt2e^{2\\sqrt2}-e^2-\\dfrac12\\left(e^{2\\sqrt2}-e^2\\right)$。\n$=\\left(\\sqrt2-\\dfrac12\\right)e^{2\\sqrt2}-\\dfrac12e^2$。\n易错提示：指数上是根号，先换元把根号拿掉，再分部。\n【来源】2023B 第3题 · 定积分"
  },
  {
    "q": "求极限 $\\lim\\limits_{x\\to0}\\dfrac{\\int_{0}^{x}tf\\left(x^{2}-t^{2}\\right)dt}{\\arcsin^{4}x}$，其中 $f(x)$ 在 $x=0$ 的邻域内连续，且 $f(0)=0,\\ f'(0)=1$。",
    "a": [
      "1/4",
      "$\\dfrac14$"
    ],
    "e": "令 $u=x^2-t^2$，则 $du=-2t\\,dt$，故 $\\int_0^xtf(x^2-t^2)dt=\\dfrac12\\int_0^{x^2}f(u)du$。\n由 $f(0)=0,f'(0)=1$ 得 $f(u)=u+o(u)$，故 $\\dfrac12\\int_0^{x^2}f(u)du=\\dfrac12\\cdot\\dfrac{x^4}{2}+o(x^4)=\\dfrac{x^4}{4}+o(x^4)$。\n分母 $\\arcsin^4x\\sim x^4$，故原极限 $=\\dfrac{1/4}{1}=\\dfrac14$。\n易错提示：看到 $f(x^2-t^2)$ 与 $t\\,dt$，想到 $d(x^2-t^2)=-2t\\,dt$。\n【来源】2022A 第1题 · 函数极限"
  },
  {
    "q": "求不定积分 $\\int\\sqrt{x^{2}-1}\\,dx$。",
    "a": [
      "(x/2)√(x^2-1)-(1/2)ln|x+√(x^2-1)|+C",
      "$\\dfrac x2\\sqrt{x^{2}-1}-\\dfrac12\\ln\\left|x+\\sqrt{x^{2}-1}\\right|+C$"
    ],
    "e": "分部积分：$\\int\\sqrt{x^2-1}\\,dx=x\\sqrt{x^2-1}-\\int\\dfrac{x^2}{\\sqrt{x^2-1}}dx$。\n又 $\\dfrac{x^2}{\\sqrt{x^2-1}}=\\sqrt{x^2-1}+\\dfrac{1}{\\sqrt{x^2-1}}$，故 $I=x\\sqrt{x^2-1}-I-\\int\\dfrac{dx}{\\sqrt{x^2-1}}$。\n$\\int\\dfrac{dx}{\\sqrt{x^2-1}}=\\ln\\left|x+\\sqrt{x^2-1}\\right|$，故 $2I=x\\sqrt{x^2-1}-\\ln\\left|x+\\sqrt{x^2-1}\\right|$。\n即 $I=\\dfrac x2\\sqrt{x^2-1}-\\dfrac12\\ln\\left|x+\\sqrt{x^2-1}\\right|+C$。\n易错提示：$\\int\\sqrt{x^2\\pm a^2}dx$ 的结论要背，考场上用分部积分 30 秒可复原。\n【来源】2022A 第2题 · 不定积分"
  },
  {
    "q": "计算定积分 $\\int_{-2a}^{-a}\\dfrac{\\sqrt{x^{2}-a^{2}}}{x^{4}}\\,dx\\ (a>0)$。",
    "a": [
      "√3/(8a^2)",
      "$\\dfrac{\\sqrt3}{8a^{2}}$"
    ],
    "e": "令 $x=a\\sec\\theta$，由 $x\\in[-2a,-a]$ 取 $\\theta\\in\\left[\\dfrac{2\\pi}{3},\\pi\\right]$，此时 $\\tan\\theta\\le0$，$\\sqrt{x^2-a^2}=-a\\tan\\theta$，$dx=a\\sec\\theta\\tan\\theta\\,d\\theta$。\n被积式 $=\\dfrac{-a\\tan\\theta}{a^4\\sec^4\\theta}\\cdot a\\sec\\theta\\tan\\theta\\,d\\theta=-\\dfrac{1}{a^2}\\sin^2\\theta\\cos\\theta\\,d\\theta$。\n原式 $=-\\dfrac1{a^2}\\left[\\dfrac{\\sin^3\\theta}{3}\\right]_{2\\pi/3}^{\\pi}=\\dfrac1{a^2}\\cdot\\dfrac{(\\sqrt3/2)^3}{3}=\\dfrac{\\sqrt3}{8a^2}$。\n易错提示：负区间上开根号要格外小心符号，$\\tan\\theta\\le0$ 时 $\\sqrt{\\cdot}=-a\\tan\\theta$。\n【来源】2022A 第3题 · 定积分"
  },
  {
    "q": "计算极限 $\\lim\\limits_{n\\to\\infty}\\left(n+\\dfrac12\\right)\\ln\\left(1+\\dfrac1n\\right)$。",
    "a": [
      "1",
      "$1$"
    ],
    "e": "$\\ln\\left(1+\\dfrac1n\\right)=\\dfrac1n-\\dfrac{1}{2n^2}+o\\left(\\dfrac{1}{n^2}\\right)$。\n$\\left(n+\\dfrac12\\right)\\ln\\left(1+\\dfrac1n\\right)=\\left(n+\\dfrac12\\right)\\left(\\dfrac1n-\\dfrac{1}{2n^2}+o\\left(\\dfrac1{n^2}\\right)\\right)=1+o\\left(\\dfrac1n\\right)$。\n故极限为 $1$。\n易错提示：乘以 $n+\\dfrac12$ 就是为了让 $1/n$ 项对齐相消，展开到二阶必要。\n【来源】2021A 第2题 · 数列极限"
  },
  {
    "q": "令 $f(x)=\\arctan x$，求 $f^{(2021)}(0)$。",
    "a": [
      "2020!",
      "$2020!$"
    ],
    "e": "$f'(x)=\\dfrac{1}{1+x^2}$，即 $(1+x^2)f'(x)=1$。\n两边求 $n$ 阶导（莱布尼茨）：$(1+x^2)f^{(n+1)}+2nx f^{(n)}+n(n-1)f^{(n-1)}=0$，令 $x=0$ 得 $f^{(n+1)}(0)=-n(n-1)f^{(n-1)}(0)$。\n由 $f(0)=0,f'(0)=1$ 得：偶数阶为 0，$f^{(2k+1)}(0)=(-1)^k(2k)!$。\n$2021=2\\times1010+1$，故 $f^{(2021)}(0)=2020!$。\n易错提示：含 $\\arctan x$ 的高阶导数一律从 $(1+x^2)y'=1$ 出发递推。\n【来源】2021A 第3(1)题 · 高阶导数"
  },
  {
    "q": "计算积分 $\\int_{a}^{b}\\dfrac{dx}{\\sqrt{(x-a)(b-x)}}\\ (a<b)$。",
    "a": [
      "π",
      "pi",
      "$\\pi$"
    ],
    "e": "注意到 $\\dfrac{x-a}{b-a}+\\dfrac{b-x}{b-a}=1$，令 $\\dfrac{x-a}{b-a}=\\sin^2t,\\ t\\in\\left(0,\\dfrac\\pi2\\right)$。\n则 $x-a=(b-a)\\sin^2t$，$dx=2(b-a)\\sin t\\cos t\\,dt$，且 $\\sqrt{(x-a)(b-x)}=(b-a)\\sin t\\cos t$。\n原式 $=\\int_0^{\\pi/2}\\dfrac{2(b-a)\\sin t\\cos t}{(b-a)\\sin t\\cos t}dt=2\\cdot\\dfrac\\pi2=\\pi$。\n易错提示：分母为 $\\sqrt{(x-a)(b-x)}$ 的积分，标准答案是 $\\pi$，代换 $\\sin^2t$ 最快。\n【来源】2021A 第3(2)题 · 定积分"
  },
  {
    "q": "计算 $\\int_{0}^{\\pi/2}\\sin^{4}x\\,dx$。",
    "a": [
      "3π/16",
      "3pi/16",
      "$\\dfrac{3\\pi}{16}$"
    ],
    "e": "降幂：$\\sin^4x=\\left(\\dfrac{1-\\cos2x}{2}\\right)^2=\\dfrac{1-2\\cos2x+\\cos^22x}{4}=\\dfrac38-\\dfrac12\\cos2x+\\dfrac18\\cos4x$。\n在 $\\left[0,\\dfrac\\pi2\\right]$ 上 $\\cos2x,\\cos4x$ 的积分为 0，故原式 $=\\dfrac38\\cdot\\dfrac\\pi2=\\dfrac{3\\pi}{16}$。\n（也可用华里士公式 $\\int_0^{\\pi/2}\\sin^4x\\,dx=\\dfrac34\\cdot\\dfrac12\\cdot\\dfrac\\pi2=\\dfrac{3\\pi}{16}$。）\n易错提示：$\\int_0^{\\pi/2}\\sin^n$ 用华里士公式最快。\n【来源】2021A 第4(1)题 · 定积分"
  },
  {
    "q": "设旋轮线的参数方程为 $\\begin{cases}x=a(t-\\sin t)\\\\ y=a(1-\\cos t)\\end{cases}\\ (a>0,\\ t\\in[0,2\\pi])$，求旋轮线与 $x$ 轴所围区域的面积。",
    "a": [
      "3πa^2",
      "3πa²",
      "$3\\pi a^{2}$"
    ],
    "e": "$S=\\int_0^{2\\pi}y\\,dx=\\int_0^{2\\pi}a(1-\\cos t)\\cdot a(1-\\cos t)dt=a^2\\int_0^{2\\pi}(1-\\cos t)^2dt$。\n$=a^2\\int_0^{2\\pi}\\left(1-2\\cos t+\\cos^2t\\right)dt=a^2\\left(2\\pi-0+\\pi\\right)=3\\pi a^2$。\n易错提示：参数方程求面积：直接 $\\int y\\,x'(t)dt$，不用化成 $y(x)$。\n【来源】2021A 第4(2)题 · 定积分应用"
  },
  {
    "q": "计算 $\\lim\\limits_{x\\to+\\infty}\\dfrac1x\\int_{0}^{x}\\left(\\dfrac{t}{t+1}\\right)^{t}dt$。",
    "a": [
      "1/e",
      "$\\dfrac1e$"
    ],
    "e": "记 $g(t)=\\left(\\dfrac{t}{t+1}\\right)^t=\\left(1-\\dfrac{1}{t+1}\\right)^t$，则 $\\lim\\limits_{t\\to+\\infty}g(t)=e^{-1}$。\n对任意 $\\varepsilon>0$ 存在 $T$，当 $t>T$ 时 $|g(t)-e^{-1}|<\\varepsilon$。\n$\\dfrac1x\\int_0^xg=\\dfrac1x\\int_0^Tg+\\dfrac1x\\int_T^xg$，第一项 $\\to0$，第二项在 $e^{-1}\\pm\\varepsilon$ 之间，故极限为 $e^{-1}$。\n（也可用洛必达：$\\lim\\dfrac{\\int_0^xg}{x}=\\lim g(x)=e^{-1}$。）\n易错提示：$\\dfrac1x\\int_0^x$ 是“滑动平均”，被积函数有极限时平均值同极限（洛必达一步得）。\n【来源】2021B 第2题 · 函数极限"
  },
  {
    "q": "已知 $f(x)=x^{2}e^{5x}$，求 $f^{(n)}(x)$。",
    "a": [
      "e^(5x)[5^n x^2+2n5^(n-1)x+n(n-1)5^(n-2)]",
      "$e^{5x}\\left[5^{n}x^{2}+2n5^{n-1}x+n(n-1)5^{n-2}\\right]$"
    ],
    "e": "莱布尼茨：$(x^2e^{5x})^{(n)}=x^2\\cdot5^ne^{5x}+n\\cdot2x\\cdot5^{n-1}e^{5x}+\\dfrac{n(n-1)}{2}\\cdot2\\cdot5^{n-2}e^{5x}$。\n整理得 $f^{(n)}(x)=e^{5x}\\left[5^nx^2+2n5^{n-1}x+n(n-1)5^{n-2}\\right]$。\n易错提示：$x^2$ 求三阶以上为零，故只出现 $C_n^0,C_n^1,C_n^2$ 三项。\n【来源】2021B 第3(1)题 · 高阶导数"
  },
  {
    "q": "求不定积分 $\\int\\sqrt{1+x^{2}}\\,dx$。",
    "a": [
      "(x/2)√(1+x^2)+(1/2)ln(x+√(1+x^2))+C",
      "$\\dfrac x2\\sqrt{1+x^{2}}+\\dfrac12\\ln\\left(x+\\sqrt{1+x^{2}}\\right)+C$"
    ],
    "e": "分部积分：$I=x\\sqrt{1+x^2}-\\int\\dfrac{x^2}{\\sqrt{1+x^2}}dx$，而 $\\dfrac{x^2}{\\sqrt{1+x^2}}=\\sqrt{1+x^2}-\\dfrac1{\\sqrt{1+x^2}}$。\n故 $I=x\\sqrt{1+x^2}-I+\\int\\dfrac{dx}{\\sqrt{1+x^2}}$，$\\int\\dfrac{dx}{\\sqrt{1+x^2}}=\\ln\\left(x+\\sqrt{1+x^2}\\right)$。\n$2I=x\\sqrt{1+x^2}+\\ln\\left(x+\\sqrt{1+x^2}\\right)$，即 $I=\\dfrac x2\\sqrt{1+x^2}+\\dfrac12\\ln\\left(x+\\sqrt{1+x^2}\\right)+C$。\n易错提示：与 $\\int\\sqrt{x^2-1}dx$ 同法，区别是最后是加号。\n【来源】2021B 第3(2)题 · 不定积分"
  },
  {
    "q": "计算反常积分 $\\int_{0}^{+\\infty}e^{-x}\\sin x\\,dx$。",
    "a": [
      "1/2",
      "$\\dfrac12$"
    ],
    "e": "$\\int e^{-x}\\sin x\\,dx=-\\dfrac12e^{-x}(\\sin x+\\cos x)+C$。\n$\\int_0^{+\\infty}e^{-x}\\sin x\\,dx=\\left[-\\dfrac12e^{-x}(\\sin x+\\cos x)\\right]_0^{+\\infty}=0+\\dfrac12=\\dfrac12$。\n易错提示：两个原函数（$\\int e^{-x}\\cos x$ 也是 $\\dfrac12e^{-x}(\\sin x-\\cos x)$ 型），记错符号可用求导验证。\n【来源】2021B 第4(1)题 · 反常积分"
  },
  {
    "q": "设旋轮线的参数方程为 $\\begin{cases}x=a(t-\\sin t)\\\\ y=a(1-\\cos t)\\end{cases}\\ (a>0,\\ t\\in[0,2\\pi])$，求该旋轮线的全长。",
    "a": [
      "8a",
      "$8a$"
    ],
    "e": "$ds=\\sqrt{x'^2+y'^2}\\,dt=\\sqrt{a^2(1-\\cos t)^2+a^2\\sin^2t}\\,dt=a\\sqrt{2-2\\cos t}\\,dt=2a\\sin\\dfrac t2\\,dt$（$t\\in[0,2\\pi]$）。\n$L=\\int_0^{2\\pi}2a\\sin\\dfrac t2dt=\\left[-4a\\cos\\dfrac t2\\right]_0^{2\\pi}=4a+4a=8a$。\n易错提示：旋轮线“一拱”弧长恒为 $8a$，面积 $3\\pi a^2$，两个常数一起记。\n【来源】2021B 第4(2)题 · 定积分应用"
  },
  {
    "q": "求极限 $\\lim\\limits_{x\\to0}\\dfrac{\\tan x-x}{x^{3}}$。",
    "a": [
      "$\\dfrac13$"
    ],
    "e": "由泰勒展开 $\\tan x=x+\\dfrac{x^{3}}{3}+o(x^{3})$。\n$\\tan x-x=\\dfrac{x^{3}}{3}+o(x^{3})$。\n故原式 $=\\lim\\limits_{x\\to0}\\dfrac{x^{3}/3+o(x^{3})}{x^{3}}=\\dfrac13$。\n易错提示：若用洛必达法则要连用三次且越算越长；含 $\\tan x,\\ \\sin x,\\ \\ln(1+x)$ 的 $\\dfrac{0}{0}$ 型优先泰勒。\n【来源】MOCK1 第7题 · 函数极限"
  },
  {
    "q": "求 $\\int x\\ln x\\,\\mathrm{d}x$。",
    "a": [
      "$\\dfrac{x^{2}}{2}\\ln x-\\dfrac{x^{2}}{4}+C$"
    ],
    "e": "分部积分，取 $u=\\ln x,\\ \\mathrm{d}v=x\\,\\mathrm{d}x$，则 $\\mathrm{d}u=\\dfrac{\\mathrm{d}x}{x},\\ v=\\dfrac{x^{2}}{2}$。\n$\\int x\\ln x\\,\\mathrm{d}x=\\dfrac{x^{2}}{2}\\ln x-\\int\\dfrac{x^{2}}{2}\\cdot\\dfrac{\\mathrm{d}x}{x}=\\dfrac{x^{2}}{2}\\ln x-\\dfrac12\\int x\\,\\mathrm{d}x$。\n$=\\dfrac{x^{2}}{2}\\ln x-\\dfrac{x^{2}}{4}+C$。\n易错提示：「对数、反三角」作 $u$，「幂、指数」作 $\\mathrm{d}v$，这是分部积分选 $u$ 的基本口诀。\n【来源】MOCK1 第8题 · 不定积分"
  },
  {
    "q": "求 $\\int\\dfrac{\\mathrm{d}x}{x^{2}+2x+5}$。",
    "a": [
      "$\\dfrac12\\arctan\\dfrac{x+1}{2}+C$"
    ],
    "e": "配方：$x^{2}+2x+5=(x+1)^{2}+4$。\n令 $u=x+1$，$\\int\\dfrac{\\mathrm{d}u}{u^{2}+2^{2}}=\\dfrac12\\arctan\\dfrac{u}{2}+C$。\n回代得 $\\dfrac12\\arctan\\dfrac{x+1}{2}+C$。\n易错提示：分母判别式 $<0$ 的二次式，一律配方后化到 $\\arctan$；别忘了系数 $\\dfrac1a$。\n【来源】MOCK1 第9题 · 不定积分"
  },
  {
    "q": "设 $\\begin{cases}x=t-\\sin t\\\\ y=1-\\cos t\\end{cases}$，求 $\\dfrac{\\mathrm{d}^{2}y}{\\mathrm{d}x^{2}}$。",
    "a": [
      "$-\\dfrac{1}{4\\sin^{4}\\dfrac{t}{2}}$"
    ],
    "e": "$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{\\sin t}{1-\\cos t}=\\cot\\dfrac{t}{2}$。\n$\\dfrac{\\mathrm{d}^{2}y}{\\mathrm{d}x^{2}}=\\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\cot\\dfrac{t}{2}\\right)\\Big/\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=\\dfrac{-\\frac12\\csc^{2}\\frac{t}{2}}{1-\\cos t}$。\n用 $1-\\cos t=2\\sin^{2}\\dfrac{t}{2}$，得 $-\\dfrac{1}{4\\sin^{4}\\dfrac{t}{2}}$。\n易错提示：参数方程的二阶导不是 $\\dfrac{y''_{tt}}{x''_{tt}}$，务必再除一次 $x'_t$。\n【来源】MOCK1 第10题 · 参数方程求导"
  },
  {
    "q": "求 $\\int_{0}^{1}xe^{-x}\\,\\mathrm{d}x$。",
    "a": [
      "$1-\\dfrac{2}{e}$"
    ],
    "e": "分部积分：$\\int xe^{-x}\\mathrm{d}x=-xe^{-x}+\\int e^{-x}\\mathrm{d}x=-(x+1)e^{-x}+C$。\n代入上下限：$\\left[-(x+1)e^{-x}\\right]_{0}^{1}=-\\dfrac{2}{e}+1$。\n即 $1-\\dfrac{2}{e}$。\n易错提示：定积分分部积分时，$uv$ 项也要带上下限一起算，最后再减 $\\int v\\,\\mathrm{d}u$。\n【来源】MOCK1 第11题 · 定积分"
  },
  {
    "q": "求极限 $\\lim\\limits_{x\\to0}\\dfrac{e^{x}-1-x}{x^{2}}$。",
    "a": [
      "$\\dfrac12$"
    ],
    "e": "由 $e^{x}=1+x+\\dfrac{x^{2}}{2}+o(x^{2})$，得 $e^{x}-1-x=\\dfrac{x^{2}}{2}+o(x^{2})$。\n原式 $=\\lim\\limits_{x\\to0}\\dfrac{x^{2}/2+o(x^{2})}{x^{2}}=\\dfrac12$。\n易错提示：本题用两次洛必达也对，但泰勒一行出结果；判断「展开到几阶」的方法：分母是 $x^{2}$，分子就展到 $x^{2}$。\n【来源】MOCK2 第7题 · 泰勒公式"
  },
  {
    "q": "求 $\\int\\dfrac{2x+3}{x^{2}+3x+2}\\,\\mathrm{d}x$。",
    "a": [
      "$\\ln|x+1|+\\ln|x+2|+C$"
    ],
    "e": "分母分解：$x^{2}+3x+2=(x+1)(x+2)$。\n设 $\\dfrac{2x+3}{(x+1)(x+2)}=\\dfrac{A}{x+1}+\\dfrac{B}{x+2}$，得 $A+B=2,\\ 2A+B=3$，解得 $A=B=1$。\n故原式 $=\\int\\dfrac{\\mathrm{d}x}{x+1}+\\int\\dfrac{\\mathrm{d}x}{x+2}=\\ln|x+1|+\\ln|x+2|+C$。\n易错提示：分子恰为分母导数的两倍多一点时，也可拆成 $\\dfrac{(2x+3)}{\\cdots}$，但部分分式更稳、更通用。\n【来源】MOCK2 第8题 · 不定积分"
  },
  {
    "q": "求 $\\int_{0}^{\\pi/4}\\tan x\\,\\mathrm{d}x$。",
    "a": [
      "$\\dfrac12\\ln2$"
    ],
    "e": "$\\int\\tan x\\,\\mathrm{d}x=-\\ln|\\cos x|+C$。\n故原式 $=\\left[-\\ln\\cos x\\right]_{0}^{\\pi/4}=-\\ln\\dfrac{\\sqrt2}{2}=\\dfrac12\\ln2$。\n易错提示：$-\\ln\\dfrac{\\sqrt2}{2}=\\ln\\sqrt2=\\dfrac12\\ln2$，这种化简是给分点，别停在 $\\ln\\sqrt2$ 就收笔。\n【来源】MOCK2 第9题 · 定积分"
  },
  {
    "q": "设 $y=\\ln\\left(x+\\sqrt{1+x^{2}}\\right)$，求 $y''$。",
    "a": [
      "$-\\dfrac{x}{(1+x^{2})^{3/2}}$"
    ],
    "e": "$y'=\\dfrac{1}{x+\\sqrt{1+x^{2}}}\\left(1+\\dfrac{x}{\\sqrt{1+x^{2}}}\\right)=\\dfrac{1}{\\sqrt{1+x^{2}}}=(1+x^{2})^{-1/2}$。\n$y''=-\\dfrac12(1+x^{2})^{-3/2}\\cdot2x=-\\dfrac{x}{(1+x^{2})^{3/2}}$。\n易错提示：$\\ln(x+\\sqrt{1+x^{2}})$ 是反双曲正弦，一阶导必能化简成 $\\dfrac{1}{\\sqrt{1+x^{2}}}$；化简后二阶导才简单。\n【来源】MOCK2 第10题 · 高阶导数"
  },
  {
    "q": "求 $\\int_{0}^{\\pi/2}x\\sin x\\,\\mathrm{d}x$。",
    "a": [
      "$1$"
    ],
    "e": "分部积分：$\\int x\\sin x\\,\\mathrm{d}x=-x\\cos x+\\int\\cos x\\,\\mathrm{d}x=-x\\cos x+\\sin x+C$。\n代入上下限：$\\left[-x\\cos x+\\sin x\\right]_{0}^{\\pi/2}=1-0=1$。\n易错提示：$\\int_{0}^{\\pi/2}x f(\\sin x)\\mathrm{d}x$ 一类可考虑用 $x\\to\\dfrac{\\pi}{2}-x$ 的对称性，本题直接分部更快。\n【来源】MOCK2 第11题 · 定积分"
  },
  {
    "q": "求极限 $\\lim\\limits_{x\\to0}\\left(\\dfrac{1}{\\sin x}-\\dfrac1x\\right)$。",
    "a": [
      "$0$"
    ],
    "e": "通分：$\\dfrac{1}{\\sin x}-\\dfrac1x=\\dfrac{x-\\sin x}{x\\sin x}$。\n分子 $x-\\sin x\\sim\\dfrac{x^{3}}{6}$，分母 $x\\sin x\\sim x^{2}$。\n故原式 $=\\lim\\limits_{x\\to0}\\dfrac{x^{3}/6}{x^{2}}=\\lim\\limits_{x\\to0}\\dfrac{x}{6}=0$。\n易错提示：「$\\infty-\\infty$」型先通分化为 $\\dfrac00$；注意 $x-\\sin x$ 是 $x^{3}$ 阶而非 $x^{2}$ 阶，用错阶数会算错。\n【来源】MOCK3 第7题 · 函数极限"
  },
  {
    "q": "求 $\\int x^{2}e^{x}\\,\\mathrm{d}x$。",
    "a": [
      "$e^{x}\\left(x^{2}-2x+2\\right)+C$"
    ],
    "e": "第一次分部：$\\int x^{2}e^{x}\\mathrm{d}x=x^{2}e^{x}-2\\int xe^{x}\\mathrm{d}x$。\n第二次分部：$\\int xe^{x}\\mathrm{d}x=(x-1)e^{x}$。\n故原式 $=x^{2}e^{x}-2(x-1)e^{x}+C=e^{x}(x^{2}-2x+2)+C$。\n易错提示：「多项式×指数」逐次分部，每分一次降一阶；验证方法：把结果求导看是否还原。\n【来源】MOCK3 第8题 · 不定积分"
  },
  {
    "q": "求 $\\int\\dfrac{\\mathrm{d}x}{1+\\sqrt{x}}$。",
    "a": [
      "$2\\left(\\sqrt{x}-\\ln\\left(1+\\sqrt{x}\\right)\\right)+C$"
    ],
    "e": "令 $t=\\sqrt{x}$，则 $x=t^{2}$，$\\mathrm{d}x=2t\\,\\mathrm{d}t$。\n原式 $=\\int\\dfrac{2t}{1+t}\\mathrm{d}t=2\\int\\left(1-\\dfrac{1}{1+t}\\right)\\mathrm{d}t=2t-2\\ln(1+t)+C$。\n回代 $t=\\sqrt x$：$2\\sqrt{x}-2\\ln(1+\\sqrt{x})+C$。\n易错提示：含 $\\sqrt{x}$ 的无理函数，最直接的换元是整体代 $t=\\sqrt{x}$，一次就能化到有理函数。\n【来源】MOCK3 第9题 · 不定积分"
  },
  {
    "q": "求 $\\int_{0}^{\\ln2}\\sqrt{e^{x}-1}\\,\\mathrm{d}x$。",
    "a": [
      "$2-\\dfrac{\\pi}{2}$"
    ],
    "e": "令 $t=\\sqrt{e^{x}-1}$，则 $e^{x}=t^{2}+1$，$\\mathrm{d}x=\\dfrac{2t}{1+t^{2}}\\mathrm{d}t$。\n$x=0$ 时 $t=0$，$x=\\ln2$ 时 $t=1$，故原式 $=\\int_{0}^{1}\\dfrac{2t^{2}}{1+t^{2}}\\mathrm{d}t$。\n$=2\\int_{0}^{1}\\left(1-\\dfrac{1}{1+t^{2}}\\right)\\mathrm{d}t=2\\left[t-\\arctan t\\right]_{0}^{1}=2-\\dfrac{\\pi}{2}$。\n易错提示：换元三件事：换被积式、换 $\\mathrm{d}x$、换上下限。漏换上下限是这类题最常见的失分点。\n【来源】MOCK3 第10题 · 定积分"
  },
  {
    "q": "求曲线 $y=\\ln x$ 在点 $(1,0)$ 处的曲率与曲率半径。",
    "a": [
      "曲率 $k=\\dfrac{\\sqrt2}{4}$，曲率半径 $R=2\\sqrt2$。"
    ],
    "e": "$y'=\\dfrac1x$，$y''=-\\dfrac{1}{x^{2}}$，在 $x=1$ 处 $y'=1,\\ y''=-1$。\n$k=\\dfrac{|y''|}{\\left(1+y'^{2}\\right)^{3/2}}=\\dfrac{1}{2^{3/2}}=\\dfrac{\\sqrt2}{4}$。\n$R=\\dfrac1k=2\\sqrt2$。\n易错提示：曲率公式里分子取绝对值，分母是 $(1+y'^{2})^{3/2}$ 不是 $1+y'^{2}$——这两个错误占了本题失分的大半。\n【来源】MOCK3 第11题 · 曲率"
  }
];
