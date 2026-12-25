window.QB_MATH = window.QB_MATH || {};
/* 数学分析 · 填空题：61 题（由旧版工科数分刷题 App 转换） */
window.QB_MATH.fill = [
  {
    "q": "$\\lim\\limits_{n\\to\\infty}\\sqrt[n]{2\\sin^{2}n+\\cos^{2}n}=$ ______",
    "a": [
      "1",
      "$1$"
    ],
    "e": "因为 $1\\le 2\\sin^2 n+\\cos^2 n\\le 2$，即 $1\\le$ 被开方数 $\\le 2$。\n对三边同取 $n$ 次算术根：$1\\le\\sqrt[n]{2\\sin^2n+\\cos^2n}\\le\\sqrt[n]{2}$。\n而 $\\lim\\limits_{n\\to\\infty}\\sqrt[n]{2}=1$，由夹逼准则得原极限为 $1$。\n易错提示：见到 $n$ 次根号先找上下界，再夹逼。\n【来源】2025A 第1题 · 数列极限"
  },
  {
    "q": "函数 $f(x)=\\lim\\limits_{n\\to\\infty}\\dfrac{1+x}{1+x^{2n}}$ 的间断点是 ______，其类型为 ______。",
    "a": [
      "x=1,第一类",
      "x=1，第一类",
      "1,第一类",
      "x=1 跳跃",
      "x=1,跳跃",
      "x=1;第一类",
      "x=1第一类",
      "$x=1$；第一类间断点（跳跃间断点）"
    ],
    "e": "按 $|x|$ 与 $1$ 的大小讨论 $x^{2n}$ 的极限：当 $|x|<1$ 时 $x^{2n}\\to0$，$f(x)=1+x$；当 $|x|>1$ 时 $x^{2n}\\to+\\infty$，$f(x)=0$。\n当 $x=1$ 时 $f(1)=\\dfrac{2}{2}=1$；当 $x=-1$ 时 $f(-1)=0$。\n故 $f(x)=\\begin{cases}1+x,&|x|<1\\\\ 0,&|x|>1\\\\ 1,&x=1\\\\ 0,&x=-1\\end{cases}$。\n$x=-1$ 处左极限 $0$、右极限 $0$、函数值 $0$，连续；$x=1$ 处左极限 $\\lim\\limits_{x\\to1^-}(1+x)=2$，右极限 $0$，左右极限都存在但不相等，为第一类间断点中的跳跃间断点。\n易错提示：分段函数型的“极限函数”要先写成分段表达式，再逐点查左右极限。\n【来源】2025A 第2题 · 连续与间断"
  },
  {
    "q": "设 $\\begin{cases}x=t^{2}-1,\\\\ y=t^{3}-t,\\end{cases}$ 则 $\\dfrac{d^{2}y}{dx^{2}}=$ ______。",
    "a": [
      "(3t^2+1)/(4t^3)",
      "(3t²+1)/(4t³)",
      "3t^2+1/(4t^3)",
      "(3t^2+1)/4t^3",
      "$\\dfrac{3t^{2}+1}{4t^{3}}$"
    ],
    "e": "$\\dfrac{dx}{dt}=2t,\\quad\\dfrac{dy}{dt}=3t^2-1$。\n$\\dfrac{dy}{dx}=\\dfrac{3t^2-1}{2t}$。\n$\\dfrac{d^2y}{dx^2}=\\dfrac{\\dfrac{d}{dt}\\left(\\dfrac{3t^2-1}{2t}\\right)}{\\dfrac{dx}{dt}}=\\dfrac{\\dfrac{6t\\cdot2t-(3t^2-1)\\cdot2}{4t^2}}{2t}=\\dfrac{6t^2+2}{8t^3}=\\dfrac{3t^2+1}{4t^3}$。\n易错提示：二阶导数是“对 $t$ 求导后再除以 $x'(t)$”，别忘了再除一次。\n【来源】2025A 第3题 · 参数方程求导"
  },
  {
    "q": "设 $y=\\arctan x$，则 $y^{(2025)}(0)=$ ______。",
    "a": [
      "2024!",
      "2024！",
      "$2024!$"
    ],
    "e": "$y'=\\dfrac{1}{1+x^2}$，即 $(1+x^2)y'=1$。\n两边求 $n$ 阶导并用莱布尼茨公式，令 $x=0$ 得递推式 $y^{(n+2)}(0)=-n(n+1)y^{(n)}(0)$（$n\\ge0$）。\n由 $y(0)=0,\\ y'(0)=1$ 得：偶数阶导数为 $0$；奇数阶 $y^{(2k+1)}(0)=(-1)^k(2k)!$。\n$2025=2\\times1012+1$，故 $y^{(2025)}(0)=(-1)^{1012}\\cdot2024!=2024!$。\n易错提示：记住结论：$(\\arctan x)^{(2k)}(0)=0$，$(\\arctan x)^{(2k+1)}(0)=(-1)^k(2k)!$。\n【来源】2025A 第4题 · 高阶导数"
  },
  {
    "q": "反常积分 $\\int_{1}^{+\\infty}\\dfrac{\\ln x}{x^{2}}\\,dx=$ ______。",
    "a": [
      "1",
      "$1$"
    ],
    "e": "分部积分：$\\int\\dfrac{\\ln x}{x^2}dx=-\\dfrac{\\ln x}{x}-\\dfrac1x+C$。\n故原式 $=\\left[-\\dfrac{\\ln x}{x}-\\dfrac1x\\right]_{1}^{+\\infty}=0-(0-1)=1$。\n易错提示：$\\int x^{-2}\\ln x\\,dx$ 用“对数做 $u$、幂函数做 $dv$”。\n【来源】2025A 第5题 · 反常积分"
  },
  {
    "q": "曲线 $r=3\\cos\\theta$ 与 $r=1+\\cos\\theta$ 所围图形的公共部分的面积为 ______。",
    "a": [
      "5π/4",
      "5pi/4",
      "5\\pi/4",
      "$\\dfrac{5\\pi}{4}$"
    ],
    "e": "由 $3\\cos\\theta=1+\\cos\\theta$ 得 $\\cos\\theta=\\dfrac12$，交点极角 $\\theta=\\pm\\dfrac{\\pi}{3}$。\n当 $|\\theta|\\le\\dfrac\\pi3$ 时 $1+\\cos\\theta\\le3\\cos\\theta$，边界取心形线；当 $\\dfrac\\pi3\\le|\\theta|\\le\\dfrac\\pi2$ 时边界取圆 $r=3\\cos\\theta$。\n$S=2\\left[\\dfrac12\\int_0^{\\pi/3}(1+\\cos\\theta)^2d\\theta+\\dfrac12\\int_{\\pi/3}^{\\pi/2}9\\cos^2\\theta\\,d\\theta\\right]$。\n$\\int_0^{\\pi/3}(1+\\cos\\theta)^2d\\theta=\\dfrac\\pi2+\\sqrt3+\\dfrac{\\sqrt3}{8}$，$\\int_{\\pi/3}^{\\pi/2}9\\cos^2\\theta\\,d\\theta=\\dfrac{3\\pi}{4}-\\dfrac{9\\sqrt3}{8}$。\n代入得 $S=2\\cdot\\dfrac{5\\pi}{8}=\\dfrac{5\\pi}{4}$。\n易错提示：极坐标求面积先画图判“谁在内、谁在外”，分段求再相加。\n【来源】2025A 第6题 · 定积分应用"
  },
  {
    "q": "曲线 $y=\\int_0^x\\sqrt{\\sin t}\\,dt\\ (0\\le x\\le\\pi)$ 的弧长为 ______。",
    "a": [
      "4",
      "$4$"
    ],
    "e": "$y'=\\sqrt{\\sin x}$，$ds=\\sqrt{1+\\sin x}\\,dx$。\n$1+\\sin x=\\left(\\sin\\dfrac x2+\\cos\\dfrac x2\\right)^2$，在 $[0,\\pi]$ 上 $\\sin\\dfrac x2+\\cos\\dfrac x2\\ge0$。\n$L=\\int_0^{\\pi}\\left(\\sin\\dfrac x2+\\cos\\dfrac x2\\right)dx=\\left[-2\\cos\\dfrac x2+2\\sin\\dfrac x2\\right]_0^{\\pi}=2-(-2)=4$。\n易错提示：$1\\pm\\sin x$ 型积分一律先化成完全平方。\n【来源】2025A 第7题 · 定积分应用"
  },
  {
    "q": "$\\lim\\limits_{n\\to\\infty}\\sqrt[n]{\\sin^{2}n+2\\cos^{2}n}=$ ______",
    "a": [
      "1",
      "$1$"
    ],
    "e": "被开方数满足 $1\\le\\sin^2n+2\\cos^2n\\le2$。\n同取 $n$ 次根：$1\\le$ 原式 $\\le\\sqrt[n]{2}\\to1$，由夹逼准则得 $1$。\n易错提示：与 A 卷同型，先夹逼再开方。\n【来源】2025B 第1题 · 数列极限"
  },
  {
    "q": "函数 $f(x)=\\lim\\limits_{n\\to\\infty}\\dfrac{nx}{1+nx^{2}}$ 的间断点是 ______，其类型为 ______。",
    "a": [
      "x=0,第二类",
      "x=0，第二类",
      "0,第二类",
      "x=0 无穷",
      "x=0,无穷",
      "$x=0$；第二类间断点（无穷间断点）"
    ],
    "e": "当 $x=0$ 时 $f(0)=0$；当 $x\\ne0$ 时 $\\dfrac{nx}{1+nx^2}=\\dfrac{x}{1/n+x^2}\\to\\dfrac1x$，即 $f(x)=\\dfrac1x\\ (x\\ne0)$。\n$\\lim\\limits_{x\\to0}f(x)=\\infty$，故 $x=0$ 是第二类间断点（无穷间断点）。\n易错提示：分子分母同除 $n$ 看极限函数，再讨论 $x=0$。\n【来源】2025B 第2题 · 连续与间断"
  },
  {
    "q": "设 $x=1+t^{3},\\ y=e^{2t}$，则 $\\dfrac{d^{2}y}{dx^{2}}=$ ______。",
    "a": [
      "4e^(2t)(t-1)/(9t^5)",
      "4e^{2t}(t-1)/(9t^5)",
      "4e^2t(t-1)/(9t^5)",
      "$\\dfrac{4e^{2t}(t-1)}{9t^{5}}$"
    ],
    "e": "$\\dfrac{dx}{dt}=3t^2,\\ \\dfrac{dy}{dt}=2e^{2t}$，故 $\\dfrac{dy}{dx}=\\dfrac{2e^{2t}}{3t^2}$。\n$\\dfrac{d}{dt}\\left(\\dfrac{2e^{2t}}{3t^2}\\right)=\\dfrac23\\cdot\\dfrac{2e^{2t}t^2-2te^{2t}}{t^4}=\\dfrac{4e^{2t}(t-1)}{3t^3}$。\n再除以 $\\dfrac{dx}{dt}=3t^2$：$\\dfrac{d^2y}{dx^2}=\\dfrac{4e^{2t}(t-1)}{9t^5}$。\n易错提示：商法则求导后千万别忘了再除一次 $x'(t)$。\n【来源】2025B 第3题 · 参数方程求导"
  },
  {
    "q": "设 $y=\\arctan x$，则 $y^{(2026)}(0)=$ ______。",
    "a": [
      "0",
      "$0$"
    ],
    "e": "$y=\\arctan x$ 是奇函数，其偶数阶导数仍是奇函数，在 $x=0$ 处取值为 $0$。\n（也可由递推式 $y^{(n+2)}(0)=-n(n+1)y^{(n)}(0)$ 与 $y(0)=0$ 得所有偶数阶导数为 $0$。）\n易错提示：奇函数的偶数阶导数在 0 点为 0。\n【来源】2025B 第4题 · 高阶导数"
  },
  {
    "q": "反常积分 $\\int_{0}^{+\\infty}\\dfrac{x\\ln x}{(1+x^{2})^{2}}\\,dx=$ ______。",
    "a": [
      "0",
      "$0$"
    ],
    "e": "令 $x=\\dfrac1t$，则 $dx=-\\dfrac{dt}{t^2}$，$x:0\\to+\\infty$ 对应 $t:+\\infty\\to0$。\n代入化简后原积分 $=-\\int_0^{+\\infty}\\dfrac{t\\ln t}{(1+t^2)^2}dt$，即 $I=-I$。\n故 $I=0$。\n易错提示：被积函数“形似”平移不变，用 $x=1/t$ 反演，可看出积分为自身的相反数。\n【来源】2025B 第5题 · 反常积分"
  },
  {
    "q": "曲线 $y=\\ln x$ 与两直线 $y=e+1-x$ 及 $y=0$ 所围平面图形的面积为 ______。",
    "a": [
      "3/2",
      "1.5",
      "$\\dfrac32$"
    ],
    "e": "$y=\\ln x$ 与 $y=0$ 交于 $(1,0)$；$y=\\ln x$ 与 $y=e+1-x$ 交于 $(e,1)$；$y=e+1-x$ 与 $y=0$ 交于 $(e+1,0)$。\n图形由 $y=\\ln x\\ (1\\le x\\le e)$、直线段 $(e,1)\\to(e+1,0)$ 与 $x$ 轴围成。\n$S=\\int_1^e\\ln x\\,dx+\\dfrac12\\cdot1\\cdot1=1+\\dfrac12=\\dfrac32$。\n易错提示：先求三条曲线的交点，把图形拆成“曲边梯形 + 三角形”。\n【来源】2025B 第6题 · 定积分应用"
  },
  {
    "q": "曲线 $y=\\sqrt{x}$ 及 $y=x^{2}$ 所围平面图形绕 $y$ 轴旋转所得旋转体的体积为 ______。",
    "a": [
      "3π/10",
      "3pi/10",
      "3\\pi/10",
      "$\\dfrac{3\\pi}{10}$"
    ],
    "e": "两曲线交于 $(0,0),(1,1)$，在 $0<x<1$ 上 $\\sqrt x>x^2$。\n柱壳法：$V=2\\pi\\int_0^1x\\left(\\sqrt x-x^2\\right)dx=2\\pi\\left[\\dfrac25x^{5/2}-\\dfrac14x^4\\right]_0^1$。\n$=2\\pi\\left(\\dfrac25-\\dfrac14\\right)=2\\pi\\cdot\\dfrac{3}{20}=\\dfrac{3\\pi}{10}$。\n易错提示：绕 $y$ 轴且以 $y=f(x)$ 给出时，柱壳法（$2\\pi x f(x)$）通常最快。\n【来源】2025B 第7题 · 定积分应用"
  },
  {
    "q": "$\\lim\\limits_{x\\to0^{+}}\\dfrac{x-\\arctan x}{(1-\\cos x)\\sin x}=$ ______",
    "a": [
      "2/3",
      "$\\dfrac23$"
    ],
    "e": "$x-\\arctan x=\\dfrac{x^3}{3}+o(x^3)$；$(1-\\cos x)\\sin x\\sim\\dfrac{x^2}{2}\\cdot x=\\dfrac{x^3}{2}$。\n故原式 $=\\dfrac{1/3}{1/2}=\\dfrac23$。\n易错提示：$x-\\arctan x\\sim\\dfrac{x^3}{3}$ 是常用的等价无穷小。\n【来源】2024A 第1题 · 函数极限"
  },
  {
    "q": "设 $f(x)=\\begin{cases}\\displaystyle\\int_{0}^{x}\\dfrac{\\sin t}{t}dt,&x\\ge0\\\\ Ax+B,&x<0\\end{cases}$ 在 $x=0$ 处可导，则 $(A,B)=$ ______",
    "a": [
      "(1,0)",
      "A=1,B=0",
      "1,0",
      "$(1,\\,0)$"
    ],
    "e": "可导必连续：$f(0)=0$，右极限 $0$，左极限 $B$，故 $B=0$。\n右导数 $f'_+(0)=\\lim\\limits_{x\\to0^+}\\dfrac{\\int_0^x\\frac{\\sin t}{t}dt}{x}=\\lim\\limits_{x\\to0^+}\\dfrac{\\sin x}{x}=1$。\n左导数 $f'_-(0)=A$。可导要求左右导数相等，故 $A=1$。\n易错提示：分段点可导：先连续定 $B$，再用左右导数相等定 $A$。\n【来源】2024A 第2题 · 连续与可导"
  },
  {
    "q": "设 $a,b>0$，两条曲线 $x^{2}-y^{2}=a^{2}$ 与 $xy=b$ 在交点处的切线夹角是 ______。",
    "a": [
      "π/2",
      "pi/2",
      "90°",
      "垂直",
      "$\\dfrac\\pi2$（两切线垂直）"
    ],
    "e": "对 $x^2-y^2=a^2$ 隐函数求导：$2x-2yy'=0$，得 $y'_1=\\dfrac xy$。\n对 $xy=b$ 求导：$y+xy'=0$，得 $y'_2=-\\dfrac yx$。\n$y'_1y'_2=-1$，故两切线垂直，夹角为 $\\dfrac\\pi2$。\n易错提示：两斜率乘积为 $-1$ ⇒ 夹角 $90^\\circ$。\n【来源】2024A 第3题 · 导数与切线"
  },
  {
    "q": "曲线 $\\begin{cases}x=e^{t}\\cos t\\\\ y=e^{t}\\sin t\\end{cases}$ 的弧长微分是 ______。",
    "a": [
      "√2e^tdt",
      "sqrt2 e^t dt",
      "√2 e^t dt",
      "2^(1/2)e^tdt",
      "$ds=\\sqrt2\\,e^{t}dt$"
    ],
    "e": "$x'=e^t(\\cos t-\\sin t)$，$y'=e^t(\\sin t+\\cos t)$。\n$(x')^2+(y')^2=e^{2t}\\left[(\\cos t-\\sin t)^2+(\\sin t+\\cos t)^2\\right]=2e^{2t}$。\n故 $ds=\\sqrt{2}e^tdt$。\n易错提示：化简 $(x')^2+(y')^2$ 时先展开再合并平方项。\n【来源】2024A 第4题 · 定积分应用"
  },
  {
    "q": "函数 $f(x)=e^{\\sin x}$ 在 $x=0$ 处带 Peano 型余项的二阶 Taylor 展开式是 ______。",
    "a": [
      "1+x+x^2/2+o(x^2)",
      "1+x+1/2x^2+o(x^2)",
      "$e^{\\sin x}=1+x+\\dfrac{x^{2}}{2}+o(x^{2})$"
    ],
    "e": "$e^{u}=1+u+\\dfrac{u^2}{2}+o(u^2)$，取 $u=\\sin x=x+o(x^2)$。\n$e^{\\sin x}=1+\\left(x-\\dfrac{x^3}{6}+\\cdots\\right)+\\dfrac12\\left(x+\\cdots\\right)^2+o(x^2)=1+x+\\dfrac{x^2}{2}+o(x^2)$。\n易错提示：复合展开：先展开外层，再代入内层到所需阶数。\n【来源】2024A 第5题 · 泰勒公式"
  },
  {
    "q": "曲线 $y=\\sin x\\ (0\\le x\\le\\pi)$ 绕 $x$ 轴旋转一周所得旋转体的体积是 ______。",
    "a": [
      "π^2/2",
      "pi^2/2",
      "π²/2",
      "$\\dfrac{\\pi^{2}}{2}$"
    ],
    "e": "$V=\\pi\\int_0^{\\pi}\\sin^2x\\,dx=\\pi\\cdot\\dfrac\\pi2=\\dfrac{\\pi^2}{2}$。\n易错提示：$\\int_0^{\\pi}\\sin^2x\\,dx=\\dfrac\\pi2$ 属于必背积分。\n【来源】2024A 第6题 · 定积分应用"
  },
  {
    "q": "设 $P_n(x)$ 是 $n$ 次多项式，积分 $\\int_{0}^{+\\infty}P_n(x)e^{ax}dx$ 收敛，则 $a$ 的范围是 ______。",
    "a": [
      "a<0",
      "a<0",
      "$a<0$"
    ],
    "e": "当 $a\\ge0$ 时 $P_n(x)e^{ax}$ 不趋于 $0$，积分发散。\n当 $a<0$ 时，$\\int_0^{+\\infty}x^ke^{ax}dx=\\dfrac{k!}{(-a)^{k+1}}$ 均收敛，故多项式乘 $e^{ax}$ 的积分收敛。\n所以 $a<0$。\n易错提示：指数衰减（$a<0$）能压住任意多项式增长。\n【来源】2024A 第7题 · 反常积分"
  },
  {
    "q": "$\\lim\\limits_{x\\to+\\infty}x\\left(e^{\\frac1x}-1\\right)=$ ______",
    "a": [
      "1",
      "$1$"
    ],
    "e": "令 $t=\\dfrac1x\\to0^+$，则 $x\\left(e^{1/x}-1\\right)=\\dfrac{e^t-1}{t}\\to1$。\n易错提示：$e^t-1\\sim t$，换成 $t=1/x$ 一目了然。\n【来源】2024B 第1题 · 函数极限"
  },
  {
    "q": "设 $f(x)=\\begin{cases}x^{\\alpha}\\ln x,&x>0\\\\ 0,&x=0\\end{cases}$ 在 $x=0$ 处右可导，则 $\\alpha$ 的范围是 ______。",
    "a": [
      "α>1",
      "a>1",
      "alpha>1",
      "$\\alpha>1$"
    ],
    "e": "右导数 $f'_+(0)=\\lim\\limits_{x\\to0^+}\\dfrac{x^{\\alpha}\\ln x-0}{x}=\\lim\\limits_{x\\to0^+}x^{\\alpha-1}\\ln x$。\n当 $\\alpha-1>0$ 即 $\\alpha>1$ 时，$x^{\\alpha-1}\\ln x\\to0$，右导数存在（为 0）。\n当 $\\alpha\\le1$ 时该极限为无穷，右导数不存在。故 $\\alpha>1$。\n易错提示：$x^p\\ln x\\to0\\ (x\\to0^+)$ 对一切 $p>0$ 成立，用在这里得到 $\\alpha-1>0$。\n【来源】2024B 第2题 · 导数定义"
  },
  {
    "q": "设 $a>0$，极坐标下的两条曲线 $\\rho=a(1+\\cos\\theta)$ 和 $\\rho=a(1-\\cos\\theta)$ 在交点处的切线夹角是 ______。",
    "a": [
      "π/2",
      "pi/2",
      "90°",
      "垂直",
      "$\\dfrac\\pi2$（互相垂直）"
    ],
    "e": "由 $1+\\cos\\theta=1-\\cos\\theta$ 得 $\\cos\\theta=0$，$\\theta=\\pm\\dfrac\\pi2$，交点处 $\\rho=a$。\n对 $\\rho=a(1+\\cos\\theta)$：$\\dfrac{dy}{dx}=\\dfrac{\\rho'\\sin\\theta+\\rho\\cos\\theta}{\\rho'\\cos\\theta-\\rho\\sin\\theta}$，在 $\\theta=\\dfrac\\pi2$ 处 $\\rho'=-a$，得斜率 $1$。\n对 $\\rho=a(1-\\cos\\theta)$：在 $\\theta=\\dfrac\\pi2$ 处 $\\rho'=a$，得斜率 $-1$。\n两斜率乘积为 $-1$，故夹角为 $\\dfrac\\pi2$。\n易错提示：极坐标切线斜率公式 $\\dfrac{\\rho'\\sin\\theta+\\rho\\cos\\theta}{\\rho'\\cos\\theta-\\rho\\sin\\theta}$ 要背熟。\n【来源】2024B 第3题 · 导数与切线"
  },
  {
    "q": "曲线 $\\arctan\\dfrac yx=\\ln\\sqrt{x^{2}+y^{2}}$ 的弧长微分是 ______。",
    "a": [
      "√2(xdy-ydx)/√(x^2+y^2)",
      "√2√(x^2+y^2)dθ",
      "$ds=\\dfrac{\\sqrt2\\,(x\\,dy-y\\,dx)}{\\sqrt{x^{2}+y^{2}}}=\\sqrt2\\sqrt{x^{2}+y^{2}}\\,d\\theta$"
    ],
    "e": "令 $x=r\\cos\\theta,\\ y=r\\sin\\theta$，则 $\\arctan\\dfrac yx=\\theta$，$\\ln\\sqrt{x^2+y^2}=\\ln r$，方程化为 $\\theta=\\ln r$，即 $r=e^{\\theta}$（对数螺线）。\n$ds=\\sqrt{r^2+(r')^2}\\,d\\theta=\\sqrt{e^{2\\theta}+e^{2\\theta}}\\,d\\theta=\\sqrt2e^{\\theta}d\\theta=\\sqrt2 r\\,d\\theta$。\n又 $d\\theta=\\dfrac{xdy-ydx}{x^2+y^2}$，故 $ds=\\dfrac{\\sqrt2(xdy-ydx)}{\\sqrt{x^2+y^2}}$。\n易错提示：先把方程的几何含义翻译出来（角度 = 对数半径 ⇒ 对数螺线），再套极坐标弧长公式。\n【来源】2024B 第4题 · 定积分应用"
  },
  {
    "q": "函数 $f(x)=\\ln(\\cos x)$ 在 $x=0$ 处带 Peano 型余项的二阶 Taylor 展开式是 ______。",
    "a": [
      "-x^2/2+o(x^2)",
      "-1/2x^2+o(x^2)",
      "$\\ln(\\cos x)=-\\dfrac{x^{2}}{2}+o(x^{2})$"
    ],
    "e": "$\\cos x=1-\\dfrac{x^2}{2}+o(x^2)$，$\\ln(1+u)=u+o(u)$。\n$\\ln(\\cos x)=\\ln\\left[1+\\left(-\\dfrac{x^2}{2}+o(x^2)\\right)\\right]=-\\dfrac{x^2}{2}+o(x^2)$。\n易错提示：$\\ln(1+u)$ 只能展开到 $u$ 的一阶，因为 $u$ 本身已是 $x^2$ 阶。\n【来源】2024B 第5题 · 泰勒公式"
  },
  {
    "q": "曲线 $y=\\cos x\\ \\left(0\\le x\\le\\dfrac\\pi2\\right)$ 绕 $y$ 轴旋转一周所得旋转体的体积是 ______。",
    "a": [
      "π^2-2π",
      "pi^2-2pi",
      "π²-2π",
      "$\\pi^{2}-2\\pi$"
    ],
    "e": "柱壳法：$V=2\\pi\\int_0^{\\pi/2}x\\cos x\\,dx$。\n$\\int x\\cos x\\,dx=x\\sin x+\\cos x$，故 $V=2\\pi\\left[x\\sin x+\\cos x\\right]_0^{\\pi/2}=2\\pi\\left(\\dfrac\\pi2-1\\right)=\\pi^2-2\\pi$。\n易错提示：绕 $y$ 轴、函数以 $y=f(x)$ 给出，用柱壳法 $2\\pi\\int x f(x)dx$。\n【来源】2024B 第6题 · 定积分应用"
  },
  {
    "q": "若积分 $\\int_{0}^{1}\\dfrac{1}{x^{a}\\ln x}\\,dx$ 收敛，则 $a$ 的范围是 ______。",
    "a": [
      "不存在",
      "无解",
      "空集",
      "∅",
      "没有",
      "不存在这样的 $a$（空集 $\\varnothing$）"
    ],
    "e": "看 $x\\to1^-$：$\\ln x\\sim x-1$，故被积函数 $\\sim\\dfrac{1}{x-1}\\to-\\infty$，而 $\\int\\dfrac{dx}{x-1}$ 在 $x=1$ 处发散。\n因此无论 $a$ 取何值，积分都在 $x=1$ 处发散（与 $a$ 无关）。\n故不存在使积分收敛的 $a$，答案为 $\\varnothing$。\n易错提示：端点 $x=1$ 是 $\\ln x$ 的零点，是真正的“奇点”，$x^a$ 在 $x=1$ 附近毫无作用。\n【来源】2024B 第7题 · 反常积分"
  },
  {
    "q": "$\\lim\\limits_{x\\to a}f(x)=A$ 的 $\\varepsilon-\\delta$ 定义是 ______。",
    "a": [
      "∀ε>0,∃δ>0,0<|x-a|<δ,|f(x)-A|<ε",
      "$\\forall\\varepsilon>0,\\ \\exists\\delta>0$，当 $0<|x-a|<\\delta$ 时，有 $|f(x)-A|<\\varepsilon$"
    ],
    "e": "标准叙述：$\\forall\\varepsilon>0$，$\\exists\\delta>0$，使得当 $0<|x-a|<\\delta$ 时，恒有 $|f(x)-A|<\\varepsilon$。\n要点：$\\varepsilon$ 任意、$\\delta$ 依赖于 $\\varepsilon$；$0<|x-a|$ 表示去心邻域。\n易错提示：写定义时四个要素不要漏：任意 $\\varepsilon$、存在 $\\delta$、去心邻域、$|f(x)-A|<\\varepsilon$。\n【来源】2023A 第1题 · 极限定义"
  },
  {
    "q": "设 $y=\\cos^{2}x$，则 $d^{(2023)}y=$ ______。",
    "a": [
      "2^2022sin2xdx^2023",
      "2^{2022}sin2x dx^2023",
      "$2^{2022}\\sin 2x\\,dx^{2023}$"
    ],
    "e": "$y=\\dfrac{1+\\cos2x}{2}$，故 $y^{(n)}=\\dfrac12\\cdot2^{n}\\cos\\left(2x+\\dfrac{n\\pi}{2}\\right)\\ (n\\ge1)$。\n取 $n=2023$：$y^{(2023)}=2^{2022}\\cos\\left(2x+\\dfrac{2023\\pi}{2}\\right)=2^{2022}\\sin2x$。\n故 $d^{(2023)}y=2^{2022}\\sin2x\\,dx^{2023}$。\n易错提示：先降幂 $\\cos^2x=\\dfrac{1+\\cos2x}{2}$，再用 $(\\cos ax)^{(n)}=a^n\\cos\\left(ax+\\dfrac{n\\pi}{2}\\right)$。\n【来源】2023A 第2题 · 高阶导数"
  },
  {
    "q": "求曲线 $r=2(1+\\cos\\theta)$ 在 $\\theta=\\dfrac\\pi6$ 处的切线方程 ______。",
    "a": [
      "x+y=(5+3√3)/2",
      "y=-x+(5+3√3)/2",
      "$x+y=\\dfrac{5+3\\sqrt3}{2}$（即 $y=-x+\\dfrac{5+3\\sqrt3}{2}$）"
    ],
    "e": "切点：$r=2+\\sqrt3$，$x=r\\cos\\theta=\\sqrt3+\\dfrac32$，$y=r\\sin\\theta=1+\\dfrac{\\sqrt3}{2}$。\n$r'=-2\\sin\\theta$，极坐标斜率 $\\dfrac{dy}{dx}=\\dfrac{r'\\sin\\theta+r\\cos\\theta}{r'\\cos\\theta-r\\sin\\theta}=\\dfrac{\\cos\\theta+\\cos2\\theta}{-\\sin\\theta(1+2\\cos\\theta)}$，代入 $\\theta=\\dfrac\\pi6$ 得斜率 $-1$。\n切线：$y-\\left(1+\\dfrac{\\sqrt3}{2}\\right)=-\\left(x-\\sqrt3-\\dfrac32\\right)$，整理得 $x+y=\\dfrac{5+3\\sqrt3}{2}$。\n易错提示：极坐标切线：先算切点，再用 $\\dfrac{\\rho'\\sin\\theta+\\rho\\cos\\theta}{\\rho'\\cos\\theta-\\rho\\sin\\theta}$。\n【来源】2023A 第3题 · 导数与切线"
  },
  {
    "q": "已知 $f(x)=\\int_{0}^{1}t^{x}\\ln t\\,dt,\\ x>0$，则 $f(x)$ 的表达式为 ______。",
    "a": [
      "-1/(x+1)^2",
      "$f(x)=-\\dfrac{1}{(x+1)^{2}}$"
    ],
    "e": "$\\int_0^1t^xdt=\\dfrac{1}{x+1}$，且 $\\dfrac{\\partial}{\\partial x}t^x=t^x\\ln t$。\n积分与求导可交换：$f(x)=\\dfrac{d}{dx}\\left(\\dfrac{1}{x+1}\\right)=-\\dfrac{1}{(x+1)^2}$。\n易错提示：“积分号下求导”：$t^x\\ln t$ 正是 $t^x$ 对 $x$ 的导数。\n【来源】2023A 第4题 · 含参积分"
  },
  {
    "q": "函数 $y=x+2\\sin x$ 在 $\\left[\\dfrac\\pi2,\\pi\\right]$ 上的最大值为 ______。",
    "a": [
      "2π/3+√3",
      "2pi/3+sqrt3",
      "$\\dfrac{2\\pi}{3}+\\sqrt3$"
    ],
    "e": "$y'=1+2\\cos x=0\\Rightarrow\\cos x=-\\dfrac12\\Rightarrow x=\\dfrac{2\\pi}{3}$。\n$y\\left(\\dfrac{2\\pi}{3}\\right)=\\dfrac{2\\pi}{3}+\\sqrt3$；端点 $y\\left(\\dfrac\\pi2\\right)=2+\\dfrac\\pi2$，$y(\\pi)=\\pi$。\n比较得最大值 $\\dfrac{2\\pi}{3}+\\sqrt3\\approx3.83$。\n易错提示：闭区间最值：内部驻点与两个端点都要算。\n【来源】2023A 第5题 · 最值"
  },
  {
    "q": "$\\lim\\limits_{x\\to a}f(x)=+\\infty$ 的 $\\varepsilon-X$（即 $G-\\delta$）定义是 ______。",
    "a": [
      "∀G>0,∃δ>0,0<|x-a|<δ,f(x)>G",
      "∀ε>0,∃X>0,0<|x-a|<X,f(x)>ε",
      "$\\forall G>0,\\ \\exists\\delta>0$，当 $0<|x-a|<\\delta$ 时，有 $f(x)>G$（官方答案用 $\\varepsilon$、$X$ 记两个量：$\\forall\\varepsilon>0,\\exists X>0$，$0<|x-a|<X$ 时 $f(x)>\\varepsilon$）"
    ],
    "e": "标准写法：$\\forall G>0$，$\\exists\\delta>0$，使得当 $0<|x-a|<\\delta$ 时，$f(x)>G$。\n官方答案写作：对于 $\\forall\\varepsilon>0$，$\\exists X>0$，使得当 $0<|x-a|<X$ 时，有 $f(x)>\\varepsilon$（字母记法不同，含义相同）。\n易错提示：“极限为 $+\\infty$”只需管“下界”，所以是“任意大 $G$ ⇒ 函数值超过 $G$”。\n【来源】2023B 第1题 · 极限定义"
  },
  {
    "q": "设 $y=\\sin^{2}x$，则 $d^{(2023)}y=$ ______。",
    "a": [
      "-2^2022sin2xdx^2023",
      "-2^{2022}sin2x dx^2023",
      "$-2^{2022}\\sin2x\\,dx^{2023}$"
    ],
    "e": "$y=\\dfrac{1-\\cos2x}{2}$，$y^{(n)}=-\\dfrac12\\cdot2^n\\cos\\left(2x+\\dfrac{n\\pi}{2}\\right)$。\n$n=2023$ 时 $\\cos\\left(2x+\\dfrac{2023\\pi}{2}\\right)=\\sin2x$，故 $y^{(2023)}=-2^{2022}\\sin2x$。\n易错提示：与 A 卷同型：先降幂再套 $(\\cos ax)^{(n)}$ 公式。\n【来源】2023B 第2题 · 高阶导数"
  },
  {
    "q": "曲线 $\\begin{cases}x=\\cos^{3}t\\\\ y=\\sin^{3}t\\end{cases}$ 上对应于 $t=\\dfrac\\pi6$ 点处的法线方程是 ______。",
    "a": [
      "y=√3x-1",
      "y=sqrt3x-1",
      "$y=\\sqrt3x-1$"
    ],
    "e": "点：$x=\\left(\\dfrac{\\sqrt3}{2}\\right)^3=\\dfrac{3\\sqrt3}{8}$，$y=\\dfrac18$。\n$\\dfrac{dy}{dx}=\\dfrac{3\\sin^2t\\cos t}{-3\\cos^2t\\sin t}=-\\tan t$，在 $t=\\dfrac\\pi6$ 处切线斜率 $-\\dfrac{1}{\\sqrt3}$，法线斜率 $\\sqrt3$。\n法线：$y-\\dfrac18=\\sqrt3\\left(x-\\dfrac{3\\sqrt3}{8}\\right)$，即 $y=\\sqrt3x-1$。\n易错提示：法线斜率是切线斜率的负倒数，最后整理成 $y=kx+b$。\n【来源】2023B 第3题 · 导数与切线"
  },
  {
    "q": "无穷积分 $\\int_{2}^{+\\infty}\\dfrac{1}{x^{2}-1}\\,dx=$ ______。",
    "a": [
      "(1/2)ln3",
      "ln3/2",
      "0.5ln3",
      "$\\dfrac12\\ln3$"
    ],
    "e": "$\\dfrac{1}{x^2-1}=\\dfrac12\\left(\\dfrac{1}{x-1}-\\dfrac{1}{x+1}\\right)$，原函数 $\\dfrac12\\ln\\dfrac{x-1}{x+1}$。\n原式 $=\\dfrac12\\left[\\ln\\dfrac{x-1}{x+1}\\right]_2^{+\\infty}=\\dfrac12\\left(0-\\ln\\dfrac13\\right)=\\dfrac12\\ln3$。\n易错提示：拆成部分分式后，$x\\to\\infty$ 时对数项为 0，只剩下限代入。\n【来源】2023B 第4题 · 反常积分"
  },
  {
    "q": "函数 $y=x+2\\cos x$ 在 $\\left[0,\\dfrac\\pi2\\right]$ 上的最大值为 ______。",
    "a": [
      "π/6+√3",
      "pi/6+sqrt3",
      "$\\dfrac\\pi6+\\sqrt3$"
    ],
    "e": "$y'=1-2\\sin x=0\\Rightarrow x=\\dfrac\\pi6$。\n$y\\left(\\dfrac\\pi6\\right)=\\dfrac\\pi6+\\sqrt3\\approx2.26$；端点 $y(0)=2$，$y\\left(\\dfrac\\pi2\\right)=\\dfrac\\pi2\\approx1.57$。\n故最大值 $\\dfrac\\pi6+\\sqrt3$。\n易错提示：驻点 + 端点三处比较，别漏端点。\n【来源】2023B 第5题 · 最值"
  },
  {
    "q": "函数极限 $\\lim\\limits_{x\\to x_0}f(x)=-\\infty$ 的 $G-\\delta$ 定义是 ______。",
    "a": [
      "∀G>0,∃δ>0,0<|x-x0|<δ,f(x)<-G",
      "$\\forall G>0,\\ \\exists\\delta>0$，当 $0<|x-x_0|<\\delta$ 时，有 $f(x)<-G$"
    ],
    "e": "标准写法：$\\forall G>0$，$\\exists\\delta>0$，使得当 $0<|x-x_0|<\\delta$ 时，$f(x)<-G$。\n含义：$f(x)$ 可以任意“负”，即对任意大的正数 $G$，$f(x)$ 都能小于 $-G$。\n易错提示：负无穷只需“上界”$<-G$，与正无穷的 $>G$ 对称记忆。\n【来源】2022A 第1题 · 极限定义"
  },
  {
    "q": "设 $a>b>0$，则 $\\arctan a-\\arctan b,\\ \\dfrac{a-b}{1+a^{2}},\\ \\dfrac{a-b}{1+b^{2}}$ 的从小到大的严格不等式的顺序是 ______。",
    "a": [
      "(a-b)/(1+a^2)<arctana-arctanb<(a-b)/(1+b^2)",
      "$\\dfrac{a-b}{1+a^{2}}<\\arctan a-\\arctan b<\\dfrac{a-b}{1+b^{2}}$"
    ],
    "e": "对 $\\arctan x$ 在 $[b,a]$ 上用拉格朗日中值定理：$\\arctan a-\\arctan b=\\dfrac{a-b}{1+\\xi^2}$，$\\xi\\in(b,a)$。\n$\\dfrac{1}{1+x^2}$ 递减，故 $\\dfrac{1}{1+a^2}<\\dfrac1{1+\\xi^2}<\\dfrac1{1+b^2}$。\n两边乘 $a-b>0$ 即得所证顺序。\n易错提示：看到“两个同名函数值之差 + $\\dfrac{a-b}{1+a^2}$ 型”，立刻想到拉格朗日中值定理。\n【来源】2022A 第2题 · 中值定理"
  },
  {
    "q": "设 $y=x^{2}e^{2x}$，则 $d^{(n)}y=$ ______。",
    "a": [
      "2^(n-2)e^(2x)[4x^2+4nx+n(n-1)]dx^n",
      "$2^{n-2}e^{2x}\\left[4x^{2}+4nx+n(n-1)\\right]dx^{n}$"
    ],
    "e": "莱布尼茨公式：$(x^2e^{2x})^{(n)}=x^2\\cdot2^ne^{2x}+n\\cdot2x\\cdot2^{n-1}e^{2x}+\\dfrac{n(n-1)}{2}\\cdot2\\cdot2^{n-2}e^{2x}$。\n整理：$e^{2x}\\left[2^nx^2+n2^nx+n(n-1)2^{n-2}\\right]=2^{n-2}e^{2x}\\left[4x^2+4nx+n(n-1)\\right]$。\n故 $d^{(n)}y=2^{n-2}e^{2x}\\left[4x^2+4nx+n(n-1)\\right]dx^n$。\n易错提示：$x^2$ 只有三阶以内非零，莱布尼茨公式只剩三项。\n【来源】2022A 第3题 · 高阶导数"
  },
  {
    "q": "设 $f(x)=e^{-x^{2}}\\sin x+\\cos^{4}x+\\int_{\\frac\\pi2}^{\\pi}f(x)\\,dx$，则 $f(x)=$ ______。",
    "a": [
      "e^(-x^2)sinx+cos^4x+C",
      "$f(x)=e^{-x^{2}}\\sin x+\\cos^{4}x+\\dfrac{\\int_{\\pi/2}^{\\pi}\\left(e^{-t^{2}}\\sin t+\\cos^{4}t\\right)dt}{1-\\frac\\pi2}$"
    ],
    "e": "记常数 $C=\\int_{\\pi/2}^{\\pi}f(x)dx$，则 $f(x)=e^{-x^{2}}\\sin x+\\cos^4x+C$。\n在 $\\left[\\dfrac\\pi2,\\pi\\right]$ 上积分：$C=\\int_{\\pi/2}^{\\pi}\\left(e^{-t^2}\\sin t+\\cos^4t\\right)dt+C\\cdot\\dfrac\\pi2$。\n故 $C\\left(1-\\dfrac\\pi2\\right)=\\int_{\\pi/2}^{\\pi}\\left(e^{-t^2}\\sin t+\\cos^4t\\right)dt$，即 $C=\\dfrac{\\int_{\\pi/2}^{\\pi}\\left(e^{-t^{2}}\\sin t+\\cos^{4}t\\right)dt}{1-\\frac\\pi2}$。\n（其中 $\\int_{\\pi/2}^{\\pi}\\cos^4tdt=\\dfrac{3\\pi}{16}$，$e^{-t^2}\\sin t$ 的原函数无初等表达，故保留积分号。）\n易错提示：含“自身定积分”的方程，先把积分记为常数 $C$，再回到积分号里解 $C$。\n【来源】2022A 第4题 · 定积分"
  },
  {
    "q": "反常积分 $\\int_{-\\infty}^{0}\\dfrac{xe^{-x}}{\\left(1+e^{-x}\\right)^{2}}\\,dx=$ ______。",
    "a": [
      "-ln2",
      "-ln(2)",
      "$-\\ln2$"
    ],
    "e": "令 $u=e^{-x}$，$x=-\\ln u$，$dx=-\\dfrac{du}{u}$，$x:-\\infty\\to0$ 对应 $u:+\\infty\\to1$。\n原式 $=\\int_{1}^{+\\infty}\\dfrac{-\\ln u}{(1+u)^2}du=-\\int_1^{+\\infty}\\dfrac{\\ln u}{(1+u)^2}du$。\n$\\int_1^{+\\infty}\\dfrac{\\ln u}{(1+u)^2}du=\\left[-\\dfrac{\\ln u}{1+u}\\right]_1^{+\\infty}+\\int_1^{+\\infty}\\dfrac{du}{u(1+u)}=\\left[\\ln\\dfrac{u}{1+u}\\right]_1^{+\\infty}=\\ln2$。\n故原式 $=-\\ln2$。\n易错提示：先换元把 $e^{-x}$ 变成一个变量，再用分部积分处理 $\\ln u$。\n【来源】2022A 第5题 · 反常积分"
  },
  {
    "q": "$\\lim\\limits_{x\\to0}\\dfrac{1-\\cos x}{x\\sin x}=$ ______",
    "a": [
      "1/2",
      "0.5",
      "\\frac{1}{2}",
      "二分之一",
      "$\\dfrac12$"
    ],
    "e": "当 $x\\to0$ 时，$1-\\cos x\\sim\\dfrac{x^{2}}{2}$，$\\sin x\\sim x$。\n故分母 $x\\sin x\\sim x^{2}$，原式 $=\\dfrac{x^{2}/2}{x^{2}}=\\dfrac12$。\n易错提示：等价无穷小替换只在乘除因子中成立；本题整体是 $\\dfrac{0}{0}$ 型，分子分母都用等价无穷小最省事。\n【来源】MOCK1 第1题 · 函数极限"
  },
  {
    "q": "设 $y=x^{x}\\ (x>0)$，则 $y'|_{x=1}=$ ______",
    "a": [
      "1",
      "$1$"
    ],
    "e": "两边取对数：$\\ln y=x\\ln x$。\n对 $x$ 求导：$\\dfrac{y'}{y}=\\ln x+1$，故 $y'=x^{x}(\\ln x+1)$。\n代入 $x=1$：$y'=1^{1}(0+1)=1$。\n易错提示：幂指函数 $u^{v}$ 一律先取对数（或写成 $e^{v\\ln u}$）再求导，不要套幂函数公式。\n【来源】MOCK1 第2题 · 导数与切线"
  },
  {
    "q": "$\\int_{0}^{\\pi/2}\\sin^{2}x\\,\\mathrm{d}x=$ ______",
    "a": [
      "pi/4",
      "π/4",
      "\\pi/4",
      "0.785",
      "$\\dfrac{\\pi}{4}$"
    ],
    "e": "用半角公式 $\\sin^{2}x=\\dfrac{1-\\cos2x}{2}$。\n$\\int_{0}^{\\pi/2}\\dfrac{1-\\cos2x}{2}\\mathrm{d}x=\\dfrac12\\left[x-\\dfrac{\\sin2x}{2}\\right]_{0}^{\\pi/2}=\\dfrac12\\cdot\\dfrac{\\pi}{2}=\\dfrac{\\pi}{4}$。\n易错提示：顺带记住 $\\int_{0}^{\\pi/2}\\sin^{2}x\\,\\mathrm{d}x=\\int_{0}^{\\pi/2}\\cos^{2}x\\,\\mathrm{d}x=\\dfrac{\\pi}{4}$，考试常用。\n【来源】MOCK1 第3题 · 定积分"
  },
  {
    "q": "曲线 $y=x^{3}-3x$ 的拐点是 ______",
    "a": [
      "(0,0)",
      "0,0",
      "x=0,y=0",
      "(0，0)",
      "$(0,\\,0)$"
    ],
    "e": "$y'=3x^{2}-3$，$y''=6x$。\n$y''=0$ 得 $x=0$；$x<0$ 时 $y''<0$，$x>0$ 时 $y''>0$，凹凸性改变。\n故拐点为 $(0,0)$。\n易错提示：驻点 $x=\\pm1$ 是极值点，不是拐点；拐点要由 $y''$ 变号判定。\n【来源】MOCK1 第4题 · 凹凸性"
  },
  {
    "q": "$\\int_{1}^{+\\infty}\\dfrac{\\mathrm{d}x}{x^{2}}=$ ______",
    "a": [
      "1",
      "$1$"
    ],
    "e": "按定义：$\\lim\\limits_{b\\to+\\infty}\\int_{1}^{b}x^{-2}\\,\\mathrm{d}x=\\lim\\limits_{b\\to+\\infty}\\left[-\\dfrac1x\\right]_{1}^{b}$。\n$=\\lim\\limits_{b\\to+\\infty}\\left(1-\\dfrac1b\\right)=1$。\n易错提示：$\\int_{1}^{+\\infty}x^{-p}\\,\\mathrm{d}x$ 当 $p>1$ 收敛、$p\\le1$ 发散，这是最常用的比较基准。\n【来源】MOCK1 第5题 · 反常积分"
  },
  {
    "q": "$f(x)=\\dfrac{x}{1+x^{2}}$ 在 $[0,2]$ 上的最大值为 ______",
    "a": [
      "1/2",
      "0.5",
      "\\frac{1}{2}",
      "$\\dfrac12$"
    ],
    "e": "$f'(x)=\\dfrac{1+x^{2}-2x^{2}}{(1+x^{2})^{2}}=\\dfrac{1-x^{2}}{(1+x^{2})^{2}}$，驻点 $x=1$。\n$f(0)=0$，$f(1)=\\dfrac12$，$f(2)=\\dfrac25$。\n最大值为 $\\dfrac12$（在 $x=1$ 处取得）。\n易错提示：闭区间上求最值要比较三类点：驻点、不可导点、端点。\n【来源】MOCK1 第6题 · 最值"
  },
  {
    "q": "$\\lim\\limits_{n\\to\\infty}n\\left(\\sqrt{n^{2}+1}-n\\right)=$ ______",
    "a": [
      "1/2",
      "0.5",
      "\\frac{1}{2}",
      "$\\dfrac12$"
    ],
    "e": "有理化分子：$\\sqrt{n^{2}+1}-n=\\dfrac{1}{\\sqrt{n^{2}+1}+n}$。\n故 $n(\\sqrt{n^{2}+1}-n)=\\dfrac{n}{\\sqrt{n^{2}+1}+n}=\\dfrac{1}{\\sqrt{1+\\frac{1}{n^{2}}}+1}\\to\\dfrac12$。\n易错提示：$\\infty-\\infty$ 型带根号，先有理化；分子分母同除最高次幂后极限一目了然。\n【来源】MOCK2 第1题 · 数列极限"
  },
  {
    "q": "设 $f(x)=x|x|$，则 $f'(0)=$ ______",
    "a": [
      "0",
      "$0$"
    ],
    "e": "$f(x)=\\begin{cases}x^{2},&x\\ge0\\\\-x^{2},&x<0\\end{cases}$。\n$f'_{-}(0)=\\lim\\limits_{x\\to0^{-}}\\dfrac{-x^{2}}{x}=0$，$f'_{+}(0)=\\lim\\limits_{x\\to0^{+}}\\dfrac{x^{2}}{x}=0$。\n左右导数相等，故 $f'(0)=0$。\n易错提示：$|x|$ 在 0 处不可导，但乘上 $x$ 后变成 $x|x|$，光滑性提高了——分段求左右导数是标准做法。\n【来源】MOCK2 第2题 · 导数定义"
  },
  {
    "q": "$\\int_{-1}^{1}\\left(x^{3}\\cos x+1\\right)\\mathrm{d}x=$ ______",
    "a": [
      "2",
      "$2$"
    ],
    "e": "$x^{3}\\cos x$ 是奇函数，在对称区间 $[-1,1]$ 上积分为 0。\n故原式 $=\\int_{-1}^{1}1\\,\\mathrm{d}x=2$。\n易错提示：对称区间先看奇偶性：奇函数积分为 0，偶函数等于 2 倍半区间积分。\n【来源】MOCK2 第3题 · 定积分性质"
  },
  {
    "q": "$\\int_{0}^{1}\\dfrac{\\mathrm{d}x}{\\sqrt{x}}=$ ______",
    "a": [
      "2",
      "$2$"
    ],
    "e": "$x=0$ 是瑕点：$\\int_{\\varepsilon}^{1}x^{-1/2}\\mathrm{d}x=\\left[2\\sqrt{x}\\right]_{\\varepsilon}^{1}=2-2\\sqrt{\\varepsilon}$。\n令 $\\varepsilon\\to0^{+}$，得 $2$。\n易错提示：$\\int_{0}^{1}x^{-p}\\mathrm{d}x$ 在 $p<1$ 时收敛，这类瑕积分收敛性与无穷区间恰好相反。\n【来源】MOCK2 第4题 · 反常积分"
  },
  {
    "q": "曲线 $y=\\dfrac{x-1}{x+1}$ 的铅直渐近线为 ______，水平渐近线为 ______",
    "a": [
      "x=-1;y=1",
      "x=-1,y=1",
      "x=-1 y=1",
      "x=-1和y=1",
      "x=-1; y=1",
      "$x=-1$；$y=1$"
    ],
    "e": "$x\\to-1$ 时 $x+1\\to0$ 而分子 $\\to-2\\ne0$，故 $x=-1$ 是铅直渐近线。\n$\\lim\\limits_{x\\to\\infty}\\dfrac{x-1}{x+1}=1$，故 $y=1$ 是水平渐近线。\n易错提示：有理函数的铅直渐近线来自分母零点（且分子不同时为零），水平渐近线看 $x\\to\\infty$ 的极限。\n【来源】MOCK2 第5题 · 极限与渐近展开"
  },
  {
    "q": "设 $f(x)$ 在 $x=0$ 处连续，且 $\\lim\\limits_{x\\to0}\\dfrac{f(x)}{x}=2$，则 $f(0)=$ ______，$f'(0)=$ ______",
    "a": [
      "0;2",
      "0,2",
      "f(0)=0,f'(0)=2",
      "0 2",
      "0; 2",
      "$f(0)=0$；$f'(0)=2$"
    ],
    "e": "由 $\\dfrac{f(x)}{x}\\to2$ 知 $f(x)=x\\left[2+o(1)\\right]\\to0$，又 $f$ 在 0 连续，故 $f(0)=0$。\n于是 $f'(0)=\\lim\\limits_{x\\to0}\\dfrac{f(x)-f(0)}{x-0}=\\lim\\limits_{x\\to0}\\dfrac{f(x)}{x}=2$。\n易错提示：「连续 + 差商有极限」是导出可导的标准组合：先由连续性定出 $f(0)$，再用导数定义。\n【来源】MOCK2 第6题 · 连续与可导"
  },
  {
    "q": "$\\lim\\limits_{x\\to\\infty}\\left(1-\\dfrac{2}{x}\\right)^{x}=$ ______",
    "a": [
      "e^-2",
      "1/e^2",
      "e^(-2)",
      "e^{-2}",
      "$e^{-2}$"
    ],
    "e": "这是 $1^{\\infty}$ 型：$\\left(1-\\dfrac2x\\right)^{x}=\\left[\\left(1+\\dfrac{-2}{x}\\right)^{x/(-2)}\\right]^{-2}$。\n括号内趋于 $e$，故原式 $=e^{-2}$。\n易错提示：$1^{\\infty}$ 型也可用 $\\lim u^{v}=e^{\\lim v(u-1)}$：此处 $v(u-1)=x\\cdot\\dfrac{-2}{x}=-2$。\n【来源】MOCK3 第1题 · 函数极限"
  },
  {
    "q": "设 $\\begin{cases}x=\\ln(1+t^{2})\\\\ y=\\arctan t\\end{cases}$，则 $\\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{t=1}=$ ______",
    "a": [
      "1/2",
      "0.5",
      "\\frac{1}{2}",
      "$\\dfrac12$"
    ],
    "e": "$x'_t=\\dfrac{2t}{1+t^{2}}$，$y'_t=\\dfrac{1}{1+t^{2}}$。\n$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{y'_t}{x'_t}=\\dfrac{1}{2t}$，在 $t=1$ 处为 $\\dfrac12$。\n易错提示：参数方程求导就一句话：$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{\\mathrm{d}y/\\mathrm{d}t}{\\mathrm{d}x/\\mathrm{d}t}$。\n【来源】MOCK3 第2题 · 参数方程求导"
  },
  {
    "q": "$\\int_{-\\pi}^{\\pi}x^{2}\\sin x\\,\\mathrm{d}x=$ ______",
    "a": [
      "0",
      "$0$"
    ],
    "e": "$x^{2}$ 是偶函数、$\\sin x$ 是奇函数，故 $x^{2}\\sin x$ 是奇函数。\n奇函数在对称区间 $[-\\pi,\\pi]$ 上积分为 $0$。\n易错提示：别被 $x^{2}$ 迷惑：偶 $\\times$ 奇 $=$ 奇，结果仍为 0。\n【来源】MOCK3 第3题 · 定积分性质"
  },
  {
    "q": "$\\int_{0}^{+\\infty}\\dfrac{\\mathrm{d}x}{1+x^{2}}=$ ______",
    "a": [
      "pi/2",
      "π/2",
      "\\pi/2",
      "1.57",
      "$\\dfrac{\\pi}{2}$"
    ],
    "e": "$\\int_{0}^{b}\\dfrac{\\mathrm{d}x}{1+x^{2}}=\\arctan b-\\arctan0=\\arctan b$。\n$\\lim\\limits_{b\\to+\\infty}\\arctan b=\\dfrac{\\pi}{2}$。\n易错提示：$\\int_{0}^{+\\infty}\\dfrac{\\mathrm{d}x}{1+x^{2}}=\\dfrac{\\pi}{2}$ 是必须记住的结论，也是判敛的比较基准。\n【来源】MOCK3 第4题 · 反常积分"
  },
  {
    "q": "函数 $y=x^{3}-6x^{2}+9x$ 的极大值为 ______",
    "a": [
      "4",
      "$4$"
    ],
    "e": "$y'=3x^{2}-12x+9=3(x-1)(x-3)$，驻点 $x=1,3$。\n$y''=6x-12$：$y''(1)=-6<0$，$x=1$ 为极大值点；$y''(3)=6>0$，$x=3$ 为极小值点。\n极大值 $y(1)=1-6+9=4$。\n易错提示：「求极大值」要注意题目可能只要值不要点，但极值点与极值都要算出来才好判断哪个是极大。\n【来源】MOCK3 第5题 · 极值判定"
  },
  {
    "q": "若 $\\lim\\limits_{x\\to0}\\dfrac{\\sin3x}{kx}=1$，则 $k=$ ______",
    "a": [
      "3",
      "$3$"
    ],
    "e": "$\\lim\\limits_{x\\to0}\\dfrac{\\sin3x}{kx}=\\dfrac{3}{k}\\lim\\limits_{x\\to0}\\dfrac{\\sin3x}{3x}=\\dfrac{3}{k}$。\n由 $\\dfrac3k=1$ 得 $k=3$。\n易错提示：用 $\\sin u\\sim u$ 时务必把 $u$ 凑齐：$\\sin3x\\sim3x$，不要写成 $\\sim x$。\n【来源】MOCK3 第6题 · 极限定义"
  }
];
