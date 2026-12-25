window.QB_MATH = window.QB_MATH || {};
/* 数学分析 · 证明题：32 题（由旧版工科数分刷题 App 转换） */
window.QB_MATH.proof = [
  {
    "q": "设 $x_1>0$，$x_{n+1}=\\dfrac{x_n(x_n^{2}+3)}{3x_n^{2}+1}$，证明数列 $\\{x_n\\}$ 收敛，并求出极限值。",
    "ref": "$\\lim\\limits_{n\\to\\infty}x_n=1$（$x_1=1$ 时数列恒为 $1$）\n记 $f(x)=\\dfrac{x(x^2+3)}{3x^2+1}$，由 $x_1>0$ 归纳得 $x_n>0$。\n关键恒等式：$f(x)-x=\\dfrac{x(x^2+3)-x(3x^2+1)}{3x^2+1}=\\dfrac{2x(1-x^2)}{3x^2+1}$。\n故当 $0<x<1$ 时 $f(x)>x$，数列单调递增且有上界 $1$；当 $x>1$ 时 $f(x)<x$，数列单调递减且有下界 $1$。\n由单调有界准则，$\\{x_n\\}$ 收敛。设 $\\lim x_n=A$，则 $A\\ge0$ 且 $A=\\dfrac{A(A^2+3)}{3A^2+1}$，即 $2A(A^2-1)=0$，得 $A=0$ 或 $A=1$。\n因 $x_1>0$ 后各项与 $1$ 同侧（$x_n>0$ 且单调有界），$A=0$ 不成立，故 $A=1$。\n易错提示：$x_{n+1}=\\dfrac{x_n(x_n^2+3)}{3x_n^2+1}$ 是 $\\tan$ 三倍角公式的离散版，不动点只有 $0,\\pm1$。\n【来源】2025A 第11题 · 数列收敛",
    "key": "先说明 $x_n>0$（归纳法）；作差 $f(x)-x=\\dfrac{2x(1-x^2)}{3x^2+1}$ 判单调；用 1 作界：$0<x<1$ 递增有上界 1，$x>1$ 递减有下界 1；由单调有界准则得收敛，再对递推式取极限解方程得 $A=1$"
  },
  {
    "q": "设函数 $f(x)$ 在 $[0,1]$ 上二阶可导，且满足 $|f''(x)|\\le1$，$f(x)$ 在区间 $(0,1)$ 内取到最大值 $\\dfrac14$。证明：$|f(0)|+|f(1)|\\le1$。",
    "ref": "证明见步骤（$|f(0)|+|f(1)|\\le1$）\n设最大值在 $c\\in(0,1)$ 取到，则 $f(c)=\\dfrac14$，且 $f'(c)=0$（费马定理）。\n在 $x=0$ 处对 $f$ 用带拉格朗日余项的泰勒公式（在 $c$ 点展开）：$f(0)=\\dfrac14+\\dfrac{f''(\\xi)}{2}c^2$，其中 $\\xi\\in(0,c)$。\n同理 $f(1)=\\dfrac14+\\dfrac{f''(\\eta)}{2}(1-c)^2$，$\\eta\\in(c,1)$。\n于是 $|f(0)|+|f(1)|\\le\\left|\\dfrac14+\\dfrac{f''(\\xi)c^2}{2}\\right|+\\left|\\dfrac14+\\dfrac{f''(\\eta)(1-c)^2}{2}\\right|\\le\\dfrac12+\\dfrac{c^2+(1-c)^2}{2}$。\n因为 $c^2+(1-c)^2\\le1$（等价于 $2c^2-2c\\le0$），故 $|f(0)|+|f(1)|\\le\\dfrac12+\\dfrac12=1$。\n易错提示：区间内取到最大值 ⇒ 该点导数为 0，把端点值用该点泰勒展开表示，是这类题的标准套路。\n【来源】2025A 第12题 · 不等式证明",
    "key": "在极值点 $c$ 处 $f'(c)=0$、$f(c)=\\dfrac14$；以 $c$ 为中心对 $x=0,1$ 两点做二阶泰勒展开；用 $|f''|\\le1$ 放缩并把 $|f(0)|+|f(1)|$ 合并；利用 $c^2+(1-c)^2\\le1$ 收尾"
  },
  {
    "q": "设 $x_1>0$，$x_{n+1}=\\dfrac{x_n(x_n^{2}+3a)}{3x_n^{2}+a}$，其中 $a>0$。证明数列 $\\{x_n\\}$ 收敛，并求出极限值。",
    "ref": "$\\lim\\limits_{n\\to\\infty}x_n=\\sqrt{a}$\n令 $f(x)=\\dfrac{x(x^2+3a)}{3x^2+a}$（$x>0$），则 $f'(x)=\\dfrac{3(x^2-a)^2}{(3x^2+a)^2}\\ge0$，$f$ 单调递增。\n解 $f(x)=x$ 得 $x=0$ 或 $x=\\sqrt a$（负根舍去），且易证 $f(\\sqrt a)=\\sqrt a$。\n当 $0<x_n<\\sqrt a$ 时：由 $f$ 递增及 $f(x)>x$（因 $f(x)-x=\\dfrac{2x(a-x^2)}{3x^2+a}>0$）得 $x_{n+1}=f(x_n)>x_n$，且 $x_{n+1}<f(\\sqrt a)=\\sqrt a$，故 $\\{x_n\\}$ 递增有上界，收敛。\n当 $x_n>\\sqrt a$ 时同理 $\\{x_n\\}$ 递减有下界 $\\sqrt a$，收敛；当 $x_n=\\sqrt a$ 时数列恒为 $\\sqrt a$。\n设极限为 $A$，对递推式取极限解得 $A=\\sqrt a$。\n易错提示：与 A 卷同族题：先证 $f$ 增、求不动点，再分“在不动点哪一侧”讨论。\n【来源】2025B 第11题 · 数列收敛",
    "key": "构造 $f(x)$ 并证明其单调递增；求出不动点 $x=\\sqrt a$；用 $f(x)-x=\\dfrac{2x(a-x^2)}{3x^2+a}$ 判单调性；单调有界准则 + 取极限得 $\\sqrt a$"
  },
  {
    "q": "证明当 $0<x\\ne1$ 时，有 $\\dfrac{x\\ln x}{x^{2}-1}<\\dfrac12$。",
    "ref": "证明见步骤\n原不等式等价于：当 $x\\in(0,1)$ 时 $2x\\ln x>x^2-1$；当 $x>1$ 时 $2x\\ln x<x^2-1$。\n令 $f(x)=x^2-1-2x\\ln x$，则 $f(1)=0$，$f'(x)=2x-2\\ln x-2$，$f''(x)=2\\left(1-\\dfrac1x\\right)$。\n当 $x>1$ 时 $f''(x)>0$，当 $0<x<1$ 时 $f''(x)<0$，故 $f'$ 在 $(0,1)$ 递减、在 $(1,+\\infty)$ 递增，而 $f'(1)=0$，所以 $f'(x)\\ge0$（仅 $x=1$ 取等）。\n于是 $f$ 在 $(0,+\\infty)$ 单调递增，且 $f(1)=0$：当 $0<x<1$ 时 $f(x)<0$，即 $x^2-1<2x\\ln x$；当 $x>1$ 时 $f(x)>0$，即 $2x\\ln x<x^2-1$。\n两种情况合起来即得原不等式。\n易错提示：分式不等式先“去分母分情况”，再构造辅助函数两次求导。\n【来源】2025B 第12题 · 不等式证明",
    "key": "把分式不等式化为 $2x\\ln x$ 与 $x^2-1$ 的比较，并分 $x<1$、$x>1$ 讨论；构造 $f(x)=x^2-1-2x\\ln x$，$f(1)=0$；求 $f''$ 判 $f'$ 单调，得 $f'(x)\\ge0$；由 $f$ 单调递增与 $f(1)=0$ 得结论"
  },
  {
    "q": "设 $f(x)$ 在闭区间 $[0,1]$ 上连续，在开区间 $(0,1)$ 内可导，$f(0)=0$，且 $|f'(x)|\\le|f(x)|,\\ \\forall x\\in[0,1]$。试证明：$f(x)\\equiv0,\\ \\forall x\\in[0,1]$。",
    "ref": "证明见步骤（$f\\equiv0$）\n记 $M_1=\\max\\limits_{[0,1/2]}|f|$。对 $x\\in[0,1/2]$：$f(x)=\\int_0^xf'(t)dt$，故 $|f(x)|\\le\\int_0^x|f(t)|dt\\le xM_1\\le\\dfrac{M_1}{2}$。\n对 $x$ 取上确界得 $M_1\\le\\dfrac{M_1}{2}$，故 $M_1=0$，即 $f\\equiv0$ 于 $[0,1/2]$。\n记 $M_2=\\max\\limits_{[1/2,1]}|f|$。因 $f\\left(\\dfrac12\\right)=0$，对 $x\\in[1/2,1]$ 有 $|f(x)|\\le\\int_{1/2}^x|f(t)|dt\\le\\left(x-\\dfrac12\\right)M_2\\le\\dfrac{M_2}{2}$，同理 $M_2=0$。\n故在 $[0,1]$ 上 $f\\equiv0$。\n易错提示：“先证一半区间为零、再推进到另一半”是这类 Gronwall 型问题的标准套路。\n【来源】2024A 第13题 · 不等式证明",
    "key": "把 $f$ 写成 $\\int_0^x f'$ 并用 $|f'|\\le|f|$ 估计；在 $[0,1/2]$ 上用最大值 $M_1$ 得 $M_1\\le M_1/2$；在 $[1/2,1]$ 上由 $f(1/2)=0$ 重复同一论证；结论 $f\\equiv0$"
  },
  {
    "q": "设 $f\\in C[a,b]$ 是凸函数，试证明：$f\\left(\\dfrac{a+b}{2}\\right)\\le\\dfrac{1}{b-a}\\int_{a}^{b}f(x)dx\\le\\dfrac{f(a)+f(b)}{2}$。",
    "ref": "证明见步骤（Hermite–Hadamard 不等式）\n右端：由凸性，对 $x\\in[a,b]$ 有 $f(x)\\le f(a)+\\dfrac{f(b)-f(a)}{b-a}(x-a)$（图像在弦下方）。\n两边在 $[a,b]$ 上积分：$\\int_a^bf(x)dx\\le (b-a)\\dfrac{f(a)+f(b)}{2}$，即得右端不等式。\n左端：由凸性 $f\\left(\\dfrac{a+b}{2}\\right)=f\\left(\\dfrac{x+(a+b-x)}{2}\\right)\\le\\dfrac{f(x)+f(a+b-x)}{2}$。\n两边在 $[a,b]$ 上积分，注意 $\\int_a^bf(a+b-x)dx=\\int_a^bf(x)dx$，得 $(b-a)f\\left(\\dfrac{a+b}{2}\\right)\\le\\int_a^bf(x)dx$。\n合并即得 $f\\left(\\dfrac{a+b}{2}\\right)\\le\\dfrac{1}{b-a}\\int_a^bf(x)dx\\le\\dfrac{f(a)+f(b)}{2}$。\n易错提示：Hermite–Hadamard：右端靠“弦”，左端靠“中点凸性 + 对称积分”。\n【来源】2024A 第14题 · 凸函数与积分不等式",
    "key": "用凸性“图像在弦下方”得右端不等式；对 $f(x)\\le$ 弦函数在 $[a,b]$ 上积分；用凸性 $f\\left(\\dfrac{a+b}{2}\\right)\\le\\dfrac{f(x)+f(a+b-x)}{2}$ 求左端；利用区间对称性积分得 $(b-a)f(\\text{中})\\le\\int f$"
  },
  {
    "q": "设 $f(x)$ 在 $(0,+\\infty)$ 上有二阶导数，又二阶导数有界，且 $\\lim\\limits_{x\\to+\\infty}f(x)$ 存在。试证明 $\\lim\\limits_{x\\to+\\infty}f'(x)=0$。",
    "ref": "证明见步骤\n设 $|f''(x)|\\le M$。若结论不成立，则存在 $\\varepsilon_0>0$ 与 $x_n\\to+\\infty$，使 $|f'(x_n)|\\ge\\varepsilon_0$。\n取 $\\delta=\\dfrac{\\varepsilon_0}{2M}$，当 $|x-x_n|<\\delta$ 时 $|f'(x)-f'(x_n)|\\le M|x-x_n|<\\dfrac{\\varepsilon_0}{2}$，故 $|f'(x)|\\ge\\dfrac{\\varepsilon_0}{2}$。\n于是在区间 $[x_n,x_n+\\delta]$ 上 $|f(x_n+\\delta)-f(x_n)|\\ge\\dfrac{\\varepsilon_0}{2}\\delta=\\dfrac{\\varepsilon_0^2}{4M}>0$。\n但由 $\\lim\\limits_{x\\to+\\infty}f(x)$ 存在（Cauchy 准则），当 $x$ 充分大时对任意 $|x-y|<\\delta$ 都有 $|f(x)-f(y)|<\\dfrac{\\varepsilon_0^2}{4M}$，矛盾。\n故 $\\lim\\limits_{x\\to+\\infty}f'(x)=0$。\n易错提示：“极限存在 + 二阶导有界 ⇒ 一阶导趋于 0”，用反证 + 局部线性估计最稳。\n【来源】2024B 第13题 · 中值定理与极限",
    "key": "设 $|f''|\\le M$，反证法假设存在 $|f'(x_n)|\\ge\\varepsilon_0$；在 $x_n$ 附近用微分中值定理推出 $|f'|\\ge\\varepsilon_0/2$；估计 $f$ 在一个小段上的增量不小于 $\\dfrac{\\varepsilon_0^2}{4M}$；与 $f$ 有极限的 Cauchy 准则矛盾"
  },
  {
    "q": "设 $f\\in C[0,1]$，试证明：$\\lim\\limits_{n\\to+\\infty}(n+1)\\int_{0}^{1}x^{n}f(x)\\,dx=f(1)$。",
    "ref": "证明见步骤\n注意 $(n+1)\\int_0^1x^ndx=1$，故 $(n+1)\\int_0^1x^nf(x)dx-f(1)=(n+1)\\int_0^1x^n\\left[f(x)-f(1)\\right]dx$。\n由连续性，对任意 $\\varepsilon>0$ 存在 $\\delta>0$，当 $1-\\delta\\le x\\le1$ 时 $|f(x)-f(1)|<\\varepsilon$。\n在 $[0,1-\\delta]$ 上 $|f(x)-f(1)|\\le2C$（$C=\\max|f|$），故该段积分绝对值 $\\le2C(n+1)\\int_0^{1-\\delta}x^ndx=2C(1-\\delta)^{n+1}$，且 $x^{n+1}$ 项满足 $2C(1-\\delta)^{n+1}\\to0$。\n在 $[1-\\delta,1]$ 上积分绝对值 $\\le\\varepsilon(n+1)\\int_{1-\\delta}^1x^ndx\\le\\varepsilon$。\n故整个式子的绝对值 $\\le\\varepsilon+o(1)$，由 $\\varepsilon$ 任意得极限为 $f(1)$。\n易错提示：“$x^n$ 峰值贴在 1 上”的经典题：拆分区间 + 两端分别估计。\n【来源】2024B 第14题 · 定积分极限",
    "key": "构造差 $(n+1)\\int_0^1x^n[f(x)-f(1)]dx$；在 $x=1$ 附近用连续性把 $|f-f(1)|$ 控制在 $\\varepsilon$ 内；远离 1 的部分用 $x^{n}\\to0$ 使其消失；得到极限 $f(1)$"
  },
  {
    "q": "证明不等式 $\\dfrac{1}{n+1}<\\ln\\left(1+\\dfrac1n\\right)<\\dfrac1n,\\ n\\in\\mathbb{N}^{+}$。",
    "ref": "证明见步骤\n$\\ln\\left(1+\\dfrac1n\\right)=\\int_n^{n+1}\\dfrac{dt}{t}$。\n在 $[n,n+1]$ 上 $\\dfrac{1}{n+1}<\\dfrac1t<\\dfrac1n$（端点处严格），积分得 $\\dfrac{1}{n+1}<\\ln\\left(1+\\dfrac1n\\right)<\\dfrac1n$。\n易错提示：对数化成积分再放缩，是这类不等式最干净的证法。\n【来源】2023A 第1题 · 不等式证明",
    "key": "把 $\\ln(1+1/n)$ 写成 $\\int_n^{n+1}\\dfrac{dt}{t}$；在 $[n,n+1]$ 上用 $\\dfrac{1}{n+1}<\\dfrac1t<\\dfrac1n$ 放缩；积分得双边不等式"
  },
  {
    "q": "证明：函数 $f(x)=e^{-x^{2}}$ 在 $(-\\infty,+\\infty)$ 上一致连续。",
    "ref": "证明见步骤（导数有界 ⇒ Lipschitz ⇒ 一致连续）\n$f'(x)=-2xe^{-x^2}$，令 $g(x)=2|x|e^{-x^2}$，$g'(x)=0$ 得 $x=\\pm\\dfrac{1}{\\sqrt2}$，故 $|f'(x)|\\le\\dfrac{2}{\\sqrt2}e^{-1/2}=\\sqrt{\\dfrac2e}=:M$。\n对任意 $x_1,x_2$，由拉格朗日中值定理 $|f(x_1)-f(x_2)|=|f'(\\xi)||x_1-x_2|\\le M|x_1-x_2|$。\n于是 $\\forall\\varepsilon>0$，取 $\\delta=\\dfrac{\\varepsilon}{M}$，当 $|x_1-x_2|<\\delta$ 时 $|f(x_1)-f(x_2)|<\\varepsilon$，故一致连续。\n易错提示：导数有界 ⇒ 一致连续，这是判定一致连续最省力的充分条件。\n【来源】2023A 第2题 · 一致连续",
    "key": "求 $f'(x)=-2xe^{-x^2}$ 并证其有界；用拉格朗日中值定理得 Lipschitz 估计；对任意 $\\varepsilon$ 取 $\\delta=\\varepsilon/M$"
  },
  {
    "q": "证明不等式 $\\ln(1+x)>x-\\dfrac{x^{2}}{2},\\ x>0$。",
    "ref": "证明见步骤\n令 $f(x)=\\ln(1+x)-x+\\dfrac{x^2}{2}\\ (x\\ge0)$，则 $f(0)=0$。\n$f'(x)=\\dfrac{1}{1+x}-1+x=\\dfrac{x^2}{1+x}>0\\ (x>0)$。\n故 $f$ 在 $[0,+\\infty)$ 上严格单调递增，$f(x)>f(0)=0\\ (x>0)$，即 $\\ln(1+x)>x-\\dfrac{x^2}{2}$。\n易错提示：把不等式移项构造函数，只需求一阶导就能判号（这里不用二阶导）。\n【来源】2023B 第1题 · 不等式证明",
    "key": "构造 $f(x)=\\ln(1+x)-x+\\dfrac{x^2}{2}$，$f(0)=0$；求导得 $f'(x)=\\dfrac{x^2}{1+x}>0$；由单调递增得 $f(x)>0$"
  },
  {
    "q": "证明：函数 $f(x)=\\cos x$ 在 $(-\\infty,+\\infty)$ 上一致连续。",
    "ref": "证明见步骤\n对任意 $x_1,x_2$，由拉格朗日中值定理：$|\\cos x_1-\\cos x_2|=|\\sin\\xi||x_1-x_2|\\le|x_1-x_2|$。\n$\\forall\\varepsilon>0$，取 $\\delta=\\varepsilon$，当 $|x_1-x_2|<\\delta$ 时 $|\\cos x_1-\\cos x_2|\\le|x_1-x_2|<\\varepsilon$。\n故 $\\cos x$ 在 $(-\\infty,+\\infty)$ 上一致连续。\n易错提示：有界导数（$|\\sin x|\\le1$）直接用，属“Lipschitz ⇒ 一致连续”。\n【来源】2023B 第2题 · 一致连续",
    "key": "用拉格朗日中值定理给出 $|\\cos x_1-\\cos x_2|\\le|x_1-x_2|$；取 $\\delta=\\varepsilon$ 完成 $\\varepsilon-\\delta$ 论证"
  },
  {
    "q": "设函数 $f(x)$ 在 $[0,1]$ 上二阶可导，且满足 $|f(x)|\\le a,\\ |f''(x)|\\le b,\\ \\forall x\\in[0,1]$，其中 $a,b$ 为非负常数。证明：$|f'(x)|\\le2a+\\dfrac b2,\\ \\forall x\\in[0,1]$。",
    "ref": "证明见步骤\n任取 $x\\in[0,1]$。分别在 $x$ 处向两端作泰勒展开：$f(1)=f(x)+(1-x)f'(x)+\\dfrac{(1-x)^2}{2}f''(\\xi)$，$f(0)=f(x)-xf'(x)+\\dfrac{x^2}{2}f''(\\eta)$。\n两式相减消去 $f(x)$：$f(1)-f(0)=f'(x)+\\dfrac{(1-x)^2}{2}f''(\\xi)-\\dfrac{x^2}{2}f''(\\eta)$。\n移项并取绝对值：$|f'(x)|\\le|f(1)|+|f(0)|+\\dfrac b2\\left[(1-x)^2+x^2\\right]\\le2a+\\dfrac b2$（因 $x^2+(1-x)^2\\le1$）。\n由 $x$ 任意，结论成立。\n易错提示：两端点各展开一次再相减，是估计一阶导的标准手法；$[0,1]$ 上 $x^2+(1-x)^2\\le1$ 是关键。\n【来源】2022A 第1题 · 不等式证明",
    "key": "在 $x$ 处对端点 $0$ 与 $1$ 分别做二阶泰勒展开；两式相减消去 $f(x)$ 得到 $f'(x)$ 的表达式；用 $|f|\\le a$、$|f''|\\le b$ 放缩；利用 $x^2+(1-x)^2\\le1$ 得 $2a+\\dfrac b2$"
  },
  {
    "q": "证明：函数 $f(x)=\\ln(1+x)$ 在 $[0,+\\infty)$ 上一致连续。",
    "ref": "证明见步骤\n$f'(x)=\\dfrac{1}{1+x}$，在 $[0,+\\infty)$ 上 $0<f'(x)\\le1$。\n对任意 $x_1,x_2\\ge0$，由拉格朗日中值定理 $|f(x_1)-f(x_2)|\\le|x_1-x_2|$。\n$\\forall\\varepsilon>0$ 取 $\\delta=\\varepsilon$，则 $|x_1-x_2|<\\delta$ 时 $|f(x_1)-f(x_2)|<\\varepsilon$，故一致连续。\n易错提示：导数有界 ⇒ 一致连续，本题 $|f'|\\le1$ 直接可用。\n【来源】2022A 第2题 · 一致连续",
    "key": "求 $f'(x)=\\dfrac{1}{1+x}$ 并证其在 $[0,+\\infty)$ 上有界（$\\le1$）；用拉格朗日中值定理得 Lipschitz 估计；取 $\\delta=\\varepsilon$ 完成证明"
  },
  {
    "q": "用 $\\varepsilon-N$ 定义证明 $\\lim\\limits_{n\\to\\infty}\\dfrac{3\\sqrt n+1}{2\\sqrt n-1}=\\dfrac32$。",
    "ref": "证明见步骤\n$\\left|\\dfrac{3\\sqrt n+1}{2\\sqrt n-1}-\\dfrac32\\right|=\\dfrac{5}{2(2\\sqrt n-1)}=\\dfrac{5}{4\\sqrt n-2}$。\n当 $n\\ge1$ 时 $4\\sqrt n-2\\ge2\\sqrt n$，故上式 $\\le\\dfrac{5}{2\\sqrt n}$。\n$\\forall\\varepsilon>0$，取 $N=\\left[\\dfrac{25}{4\\varepsilon^{2}}\\right]+1$，则 $n>N$ 时 $\\dfrac{5}{2\\sqrt n}<\\varepsilon$，即 $\\left|\\dfrac{3\\sqrt n+1}{2\\sqrt n-1}-\\dfrac32\\right|<\\varepsilon$。\n由定义得极限为 $\\dfrac32$。\n易错提示：$\\varepsilon-N$ 证明三步：作差、放大成只含 $n$ 的简单式、解出 $N$。\n【来源】2021A 第1题 · 极限定义",
    "key": "作差化简得 $\\dfrac{5}{2(2\\sqrt n-1)}$；放大成 $\\dfrac{5}{2\\sqrt n}$（或 $\\dfrac{5}{\\sqrt n}$）；对任意 $\\varepsilon$ 取 $N$ 使 $n>N$ 时小于 $\\varepsilon$"
  },
  {
    "q": "设 $f(x)$ 在 $(a,b)$ 上连续可微，且 $f(a^{+})=\\lim\\limits_{x\\to a^{+}}f(x)$ 与 $f(b^{-})=\\lim\\limits_{x\\to b^{-}}f(x)$ 均存在。证明：存在 $\\xi\\in(a,b)$，使得 $f'(\\xi)=\\dfrac{f(b^{-})-f(a^{+})}{b-a}$。",
    "ref": "证明见步骤\n补充定义 $g(a)=f(a^+)$，$g(b)=f(b^-)$，$g(x)=f(x)\\ (a<x<b)$。\n则 $g$ 在 $[a,b]$ 上连续（端点由单侧极限保证）、在 $(a,b)$ 内可导，且 $g'(x)=f'(x)$。\n对 $g$ 在 $[a,b]$ 上用拉格朗日中值定理：$\\exists\\xi\\in(a,b)$，$g'(\\xi)=\\dfrac{g(b)-g(a)}{b-a}=\\dfrac{f(b^-)-f(a^+)}{b-a}$。\n即 $f'(\\xi)=\\dfrac{f(b^-)-f(a^+)}{b-a}$。\n易错提示：端点只有单侧极限时，先“补点”把函数补成闭区间上连续，才能用中值定理。\n【来源】2021A 第5题 · 中值定理",
    "key": "补充端点定义构造 $[a,b]$ 上的连续函数 $g$；说明 $g$ 在 $(a,b)$ 可导且 $g'=f'$；对 $g$ 用拉格朗日中值定理；代回端点值即得结论"
  },
  {
    "q": "证明函数 $F(x)=\\dfrac{\\int_{0}^{x}te^{t}dt}{\\int_{0}^{x}e^{t}dt}$ 在 $(0,+\\infty)$ 内为单调增加的函数。",
    "ref": "证明见正文（$F'(x)>0$）\n$F'(x)=\\dfrac{e^x\\int_0^xe^tdt-e^x\\int_0^xte^tdt}{\\left(\\int_0^xe^tdt\\right)^2}=\\dfrac{e^x\\int_0^x(x-t)e^tdt}{\\left(\\int_0^xe^tdt\\right)^2}$。\n当 $x>0$ 时被积函数 $(x-t)e^t>0\\ (0<t<x)$，故积分 $>0$，分母 $>0$。\n所以 $F'(x)>0$，$F$ 在 $(0,+\\infty)$ 单调增加。\n易错提示：变限积分之商求导后，把两个积分合并成 $\\int_0^x(x-t)\\cdots$ 是标准套路。\n【来源】2021A 第7题 · 单调性证明",
    "key": "用商的求导法则；把分子整理成 $e^x\\int_0^x(x-t)e^tdt$；说明积分恒正、分母平方为正 ⇒ $F'>0$"
  },
  {
    "q": "证明 $f(x)=\\arctan x$ 在 $\\mathbb{R}$ 上一致连续。",
    "ref": "证明见步骤\n对任意 $x_1,x_2\\in\\mathbb{R}$，由拉格朗日中值定理，存在 $\\xi$ 介于二者之间，使 $\\arctan x_1-\\arctan x_2=\\dfrac{1}{1+\\xi^2}(x_1-x_2)$。\n故 $|f(x_1)-f(x_2)|\\le|x_1-x_2|$。\n$\\forall\\varepsilon>0$ 取 $\\delta=\\varepsilon$，当 $|x_1-x_2|<\\delta$ 时 $|f(x_1)-f(x_2)|<\\varepsilon$，故一致连续。\n易错提示：$|f'|\\le1$ 是最简单的一致连续证明，无需分段。\n【来源】2021A 第8题 · 一致连续",
    "key": "对任意两点用拉格朗日中值定理；$\\left|\\dfrac{1}{1+\\xi^2}\\right|\\le1$ 得 Lipschitz 估计；取 $\\delta=\\varepsilon$"
  },
  {
    "q": "设 $0<p<1$，$a,b>0$。证明：$f(x)=x^{p}$ 在 $x>0$ 时是凹函数。",
    "ref": "证明见步骤（$f''(x)<0$）\n$f'(x)=px^{p-1}$，$f''(x)=p(p-1)x^{p-2}$。\n因 $0<p<1$，$p-1<0$，故 $f''(x)<0\\ (x>0)$。\n所以 $f(x)=x^p$ 在 $x>0$ 上是凹函数。\n易错提示：本课程约定 $f''<0$ 为“凹”，$f''>0$ 为“凸”，与部分教材相反，按课堂约定作答。\n【来源】2021A 第9(1)题 · 凹凸性",
    "key": "求 $f''(x)=p(p-1)x^{p-2}$；由 $0<p<1$ 得 $p-1<0$，故 $f''<0$；结论：凹函数"
  },
  {
    "q": "设 $0<p<1$，$a,b>0$。证明：$2^{p-1}\\left(a^{p}+b^{p}\\right)\\le(a+b)^{p}\\le a^{p}+b^{p}$。",
    "ref": "证明见步骤\n左端：由 (1) $x^p$ 为凹函数，$f\\left(\\dfrac{a+b}{2}\\right)\\ge\\dfrac{f(a)+f(b)}{2}$，即 $\\left(\\dfrac{a+b}{2}\\right)^p\\ge\\dfrac{a^p+b^p}{2}$，整理得 $(a+b)^p\\ge2^{p-1}(a^p+b^p)$。\n右端：令 $p=1-h\\ (h\\in(0,1))$，则 $(a+b)^p=(a+b)^{1-h}=\\dfrac{a}{(a+b)^h}+\\dfrac{b}{(a+b)^h}$。\n由 $(a+b)^h\\ge a^h$、$(a+b)^h\\ge b^h$ 得 $\\dfrac{a}{(a+b)^h}\\le a^{1-h}=a^p$，$\\dfrac{b}{(a+b)^h}\\le b^p$。\n两式相加得 $(a+b)^p\\le a^p+b^p$，合并即得原不等式。\n易错提示：左端靠凹凸性，右端靠“$(a+b)^h\\ge a^h$”这种单项放大。\n【来源】2021A 第9(2)题 · 不等式证明",
    "key": "左端用凹性（Jensen 型）$f\\left(\\dfrac{a+b}{2}\\right)\\ge\\dfrac{f(a)+f(b)}{2}$；整理得 $2^{p-1}(a^p+b^p)\\le(a+b)^p$；右端把 $(a+b)^p$ 拆成两项并放大；得 $(a+b)^p\\le a^p+b^p$"
  },
  {
    "q": "用 $\\varepsilon-N$ 定义证明 $\\lim\\limits_{n\\to\\infty}\\left(\\sqrt{n-1}-\\sqrt n\\right)=0$。",
    "ref": "证明见步骤\n$\\left|\\sqrt{n-1}-\\sqrt n\\right|=\\dfrac{1}{\\sqrt{n-1}+\\sqrt n}<\\dfrac{1}{\\sqrt{n-1}}$。\n$\\forall\\varepsilon>0$，取 $N=\\left[\\dfrac{1}{\\varepsilon^{2}}\\right]+2$，则 $n>N$ 时 $\\sqrt{n-1}>\\dfrac1\\varepsilon$，故 $\\left|\\sqrt{n-1}-\\sqrt n\\right|<\\varepsilon$。\n由定义得极限为 0。\n易错提示：根式差一律先有理化，得到 $\\dfrac{1}{\\sqrt{}\\,+\\sqrt{}}$ 再放大。\n【来源】2021B 第1题 · 极限定义",
    "key": "分子有理化 $\\sqrt{n-1}-\\sqrt n=\\dfrac{-1}{\\sqrt{n-1}+\\sqrt n}$；放大为 $\\dfrac{1}{\\sqrt{n-1}}$；取 $N$ 使 $n>N$ 时小于 $\\varepsilon$"
  },
  {
    "q": "设函数 $f(x)$ 在 $[0,1]$ 上具有连续导数，且满足 $f(1)=3\\int_{0}^{\\frac13}xf(x)\\,dx$。证明：存在 $\\eta\\in(0,1)$，使得 $f(\\eta)+\\eta f'(\\eta)=0$。",
    "ref": "证明见步骤\n由积分中值定理，$\\exists\\xi\\in\\left[0,\\dfrac13\\right]$，使 $\\int_0^{1/3}xf(x)dx=\\dfrac13\\xi f(\\xi)$，故 $f(1)=\\xi f(\\xi)$。\n令 $F(x)=xf(x)$，则 $F(\\xi)=\\xi f(\\xi)=f(1)=F(1)$。\n$F$ 在 $[\\xi,1]$ 上可导，由罗尔定理 $\\exists\\eta\\in(\\xi,1)\\subset(0,1)$ 使 $F'(\\eta)=0$。\n$F'(x)=f(x)+xf'(x)$，即 $f(\\eta)+\\eta f'(\\eta)=0$。\n易错提示：结论里出现 $f+xf'$，就是 $(xf)'$，构造 $F=xf$ 后找两点等值。\n【来源】2021B 第5题 · 中值定理",
    "key": "对 $\\int_0^{1/3}xf$ 用积分中值定理得 $f(1)=\\xi f(\\xi)$；构造 $F(x)=xf(x)$；在 $[\\xi,1]$ 上用罗尔定理；$F'=f+xf'$，得 $f(\\eta)+\\eta f'(\\eta)=0$"
  },
  {
    "q": "设 $f(x)$ 在 $[a,b]$ 上连续，且 $\\int_{a}^{b}f^{2}(x)\\,dx=0$。证明：$f(x)\\equiv0\\ (x\\in[a,b])$。",
    "ref": "证明见步骤\n反证：若存在 $x_0\\in[a,b]$ 使 $f(x_0)\\ne0$，则 $f^2(x_0)>0$。\n由连续性，$\\exists\\delta>0$ 使 $|x-x_0|<\\delta$ 且 $x\\in[a,b]$ 时 $|f(x)|\\ge\\dfrac{|f(x_0)|}{2}$，即 $f^2(x)\\ge\\dfrac{f^2(x_0)}{4}$。\n在这些点上积分，得 $\\int_a^bf^2\\ge\\dfrac{f^2(x_0)}{4}\\cdot\\min\\{\\delta,b-a\\}>0$，与已知为 0 矛盾。\n故 $f(x)\\equiv0$。\n易错提示：“积分为 0 且被积非负”型命题，基本都是反证 + 连续性开邻域。\n【来源】2021B 第7题 · 定积分性质",
    "key": "反证：假设存在 $x_0$ 使 $f(x_0)\\ne0$；由连续性取邻域使 $|f|\\ge\\dfrac{|f(x_0)|}{2}$；邻域上积分 $>0$，与积分等于 0 矛盾；结论 $f\\equiv0$"
  },
  {
    "q": "设 $f(x)$ 在 $(-\\infty,+\\infty)$ 上连续，且 $\\lim\\limits_{|x|\\to+\\infty}f(x)=0$。证明：$f(x)$ 在 $(-\\infty,+\\infty)$ 内一致连续。",
    "ref": "证明见步骤\n$\\forall\\varepsilon>0$，由 $\\lim\\limits_{|x|\\to\\infty}f(x)=0$，$\\exists M>0$，使 $|x|\\ge M$ 时 $|f(x)|<\\dfrac\\varepsilon2$。\n在闭区间 $[-M-1,M+1]$ 上 $f$ 连续，故一致连续：$\\exists\\delta_1>0$（可设 $\\delta_1<1$），当 $x_1,x_2\\in[-M-1,M+1]$ 且 $|x_1-x_2|<\\delta_1$ 时 $|f(x_1)-f(x_2)|<\\varepsilon$。\n取 $\\delta=\\min\\{\\delta_1,1\\}$。若 $|x_1-x_2|<\\delta$ 且 $|x_1|\\ge M$、$|x_2|\\ge M$，则 $|f(x_1)-f(x_2)|\\le|f(x_1)|+|f(x_2)|<\\varepsilon$。\n若其中一个落在 $(-M,M)$ 内，则两点都在 $[-M-1,M+1]$ 内，仍得 $|f(x_1)-f(x_2)|<\\varepsilon$，故一致连续。\n易错提示：“无穷远处趋于 0 + 连续”是一致连续的经典充分条件，关键是分区域讨论。\n【来源】2021B 第8题 · 一致连续",
    "key": "由极限为 0 取 $M$，$|x|\\ge M$ 时 $|f|<\\varepsilon/2$；在 $[-M-1,M+1]$ 上用康托尔定理（闭区间连续⇒一致连续）；分三种情形（两端、中间、跨界）统一估计；取 $\\delta=\\min\\{\\delta_1,1\\}$ 完成证明"
  },
  {
    "q": "证明 $f(x)=-\\ln x$ 在 $(0,+\\infty)$ 内是凸函数（即 $f''(x)>0$）。",
    "ref": "证明见步骤（$f''(x)=\\dfrac1{x^{2}}>0$）\n$f'(x)=-\\dfrac1x$，$f''(x)=\\dfrac{1}{x^{2}}>0\\ (x>0)$。\n故 $f(x)=-\\ln x$ 在 $(0,+\\infty)$ 上是凸函数。\n易错提示：本课程 $f''>0$ 记作“凸”，$-\\ln x$ 是最常用的凸函数例子。\n【来源】2021B 第9(1)题 · 凹凸性",
    "key": "求 $f'(x)=-1/x$；求 $f''(x)=1/x^2>0$；结论：凸函数"
  },
  {
    "q": "设 $p>1,\\ q>1$，且 $\\dfrac1p+\\dfrac1q=1$，$a,b>0$。证明：$ab\\le\\dfrac{a^{p}}{p}+\\dfrac{b^{q}}{q}$。",
    "ref": "证明见步骤\n由 (1) $\\ln x$ 为凹函数，即对 $\\lambda\\in(0,1)$、$x,y>0$：$\\ln(\\lambda x+(1-\\lambda)y)\\ge\\lambda\\ln x+(1-\\lambda)\\ln y$。\n取 $\\lambda=\\dfrac1p,\\ x=a^p,\\ y=b^q$：$\\ln\\left(\\dfrac{a^p}{p}+\\dfrac{b^q}{q}\\right)\\ge\\dfrac1p\\ln a^p+\\dfrac1q\\ln b^q=\\ln a+\\ln b=\\ln(ab)$。\n两边取指数得 $ab\\le\\dfrac{a^p}{p}+\\dfrac{b^q}{q}$。\n易错提示：Young 不等式的标准证法就是“取对数 + 凹凸性”，$\\dfrac1p+\\dfrac1q=1$ 正是加权系数。\n【来源】2021B 第9(2)题 · 不等式证明",
    "key": "用 $\\ln$ 的凹性得加权 AM-GM：$\\ln(\\lambda x+(1-\\lambda)y)\\ge\\lambda\\ln x+(1-\\lambda)\\ln y$；取 $\\lambda=1/p,\\ x=a^p,\\ y=b^q$；得 $\\ln\\left(\\dfrac{a^p}{p}+\\dfrac{b^q}{q}\\right)\\ge\\ln(ab)$，取指数即得"
  },
  {
    "q": "证明：当 $x>0$ 时，$\\ln(1+x)>x-\\dfrac{x^{2}}{2}$。",
    "ref": "构造 $f(x)=\\ln(1+x)-x+\\dfrac{x^{2}}{2}$，证 $f'(x)>0$ 且 $f(0)=0$。\n令 $f(x)=\\ln(1+x)-x+\\dfrac{x^{2}}{2}$，则 $f(0)=0$。\n$f'(x)=\\dfrac{1}{1+x}-1+x=\\dfrac{x^{2}}{1+x}$。\n当 $x>0$ 时 $f'(x)>0$，$f$ 在 $[0,+\\infty)$ 上严格递增，故 $f(x)>f(0)=0$，即 $\\ln(1+x)>x-\\dfrac{x^{2}}{2}$。\n易错提示：「$A(x)>B(x)$」型不等式，移项造 $f=A-B$ 是最稳的套路：只要端点值为 0、导数定号即可。\n【来源】MOCK1 第12题 · 不等式证明",
    "key": "构造辅助函数 $f(x)=\\ln(1+x)-x+\\dfrac{x^{2}}{2}$；$f(0)=0$；求导 $f'(x)=\\dfrac{x^{2}}{1+x}>0$；由单调递增得 $f(x)>0$"
  },
  {
    "q": "设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=f(1)=0$。证明：存在 $\\xi\\in(0,1)$，使 $f'(\\xi)=f(\\xi)$。",
    "ref": "构造 $F(x)=e^{-x}f(x)$，用罗尔定理。\n令 $F(x)=e^{-x}f(x)$，则 $F$ 在 $[0,1]$ 连续、$(0,1)$ 可导。\n$F(0)=e^{0}f(0)=0$，$F(1)=e^{-1}f(1)=0$，即 $F(0)=F(1)$。\n由罗尔定理，存在 $\\xi\\in(0,1)$ 使 $F'(\\xi)=0$。\n而 $F'(x)=e^{-x}\\left[f'(x)-f(x)\\right]$，$e^{-\\xi}\\ne0$，故 $f'(\\xi)=f(\\xi)$。\n易错提示：要证 $f'(\\xi)+p(\\xi)f(\\xi)=0$ 一类结论，通用手法是乘 $e^{\\int p}$ 造辅助函数；本题 $p=-1$，因子就是 $e^{-x}$。\n【来源】MOCK1 第13题 · 中值定理",
    "key": "构造 $F(x)=e^{-x}f(x)$（乘积分因子）；验证 $F(0)=F(1)=0$；用罗尔定理得 $F'(\\xi)=0$；由 $F'(x)=e^{-x}[f'-f]$ 推出 $f'(\\xi)=f(\\xi)$"
  },
  {
    "q": "证明：方程 $x^{5}+x-1=0$ 在区间 $(0,1)$ 内恰有一个实根。",
    "ref": "零点定理证存在，导数恒正证唯一。\n令 $f(x)=x^{5}+x-1$，$f$ 在 $[0,1]$ 上连续。\n$f(0)=-1<0$，$f(1)=1>0$，由零点定理，存在 $\\xi\\in(0,1)$ 使 $f(\\xi)=0$。\n又 $f'(x)=5x^{4}+1>0$，$f$ 在 $[0,1]$ 上严格单调递增，故零点唯一。\n易错提示：「恰有一个根」＝存在性（零点定理）＋唯一性（严格单调或罗尔反证），两步缺一不可。\n【来源】MOCK2 第12题 · 连续与间断",
    "key": "构造 $f(x)=x^{5}+x-1$ 并验证连续；算端点值 $f(0)<0<f(1)$，用零点定理得存在性；用 $f'(x)=5x^{4}+1>0$ 得严格单调，证唯一性"
  },
  {
    "q": "设 $0<a<b$，$f(x)$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导。证明：存在 $\\xi\\in(a,b)$，使 $f(b)-f(a)=\\xi f'(\\xi)\\ln\\dfrac{b}{a}$。",
    "ref": "对 $f(x)$ 与 $g(x)=\\ln x$ 用柯西中值定理。\n取 $g(x)=\\ln x$，它在 $[a,b]$ 上连续、$(a,b)$ 内可导，且 $g'(x)=\\dfrac1x\\ne0$。\n由柯西中值定理，存在 $\\xi\\in(a,b)$ 使 $\\dfrac{f(b)-f(a)}{\\ln b-\\ln a}=\\dfrac{f'(\\xi)}{1/\\xi}=\\xi f'(\\xi)$。\n又 $\\ln b-\\ln a=\\ln\\dfrac{b}{a}$，故 $f(b)-f(a)=\\xi f'(\\xi)\\ln\\dfrac{b}{a}$。\n易错提示：看到「$\\ln\\dfrac{b}{a}$」或「$\\dfrac1{\\xi}$」这类因子，基本就是柯西中值定理，配角函数取 $\\ln x$ 或 $\\dfrac1x$。\n【来源】MOCK2 第13题 · 中值定理",
    "key": "识别为柯西中值定理，取 $g(x)=\\ln x$；验证 $g'\\ne0$ 且满足定理条件；写出 $\\dfrac{f(b)-f(a)}{\\ln b-\\ln a}=\\dfrac{f'(\\xi)}{1/\\xi}$；整理成所需结论"
  },
  {
    "q": "证明：当 $x>0$ 时，$e^{x}>1+x+\\dfrac{x^{2}}{2}$。",
    "ref": "逐次求导，用 $g''>0$、$g'(0)=0$、$g(0)=0$ 推出。\n令 $g(x)=e^{x}-1-x-\\dfrac{x^{2}}{2}$，则 $g(0)=0$，$g'(x)=e^{x}-1-x$，$g'(0)=0$，$g''(x)=e^{x}-1$。\n当 $x>0$ 时 $g''(x)>0$，故 $g'$ 在 $[0,+\\infty)$ 上严格递增，$g'(x)>g'(0)=0$。\n于是 $g$ 在 $[0,+\\infty)$ 上严格递增，$g(x)>g(0)=0$，即 $e^{x}>1+x+\\dfrac{x^{2}}{2}$。\n易错提示：这类「高阶泰勒不等式」要一阶一阶往上推：端点值全为 0，最外层导数定号，像链条一样传上去。\n【来源】MOCK3 第12题 · 不等式与泰勒估计",
    "key": "构造 $g(x)=e^{x}-1-x-\\dfrac{x^{2}}{2}$；逐次求导：$g'(0)=0$、$g''(x)=e^{x}-1>0$；由 $g''>0$ 推 $g'>0$，再由 $g'>0$ 推 $g>0$"
  },
  {
    "q": "设 $f(x)$ 在 $[0,1]$ 上连续。证明：存在 $\\xi\\in[0,1]$，使 $f(\\xi)=\\int_{0}^{1}f(x)\\,\\mathrm{d}x$。",
    "ref": "对 $f$ 用积分中值定理。\n因 $f$ 在 $[0,1]$ 上连续，由最值定理，$f$ 在 $[0,1]$ 上取到最小值 $m$ 与最大值 $M$。\n由定积分的估值性质：$m\\le\\int_{0}^{1}f(x)\\mathrm{d}x\\le M$。\n由连续函数的介值定理，存在 $\\xi\\in[0,1]$ 使 $f(\\xi)=\\int_{0}^{1}f(x)\\mathrm{d}x$。（这正是积分中值定理）\n易错提示：也可以直接引用「积分中值定理」一句话写完；但写清「估值 + 介值」的推理链更稳，阅卷不会扣「未说明理由」。\n【来源】MOCK3 第13题 · 定积分性质",
    "key": "用最值定理得最小值 $m$、最大值 $M$；用估值性质夹出 $m\\le\\int_0^1 f\\le M$；用介值定理得 $\\xi$"
  }
];
