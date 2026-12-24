window.QB_FOCS = window.QB_FOCS || {};
/* 五、简答题：30 题（3 组）ref 为参考答案，key 为中文踩分要点 */
window.QB_FOCS.essay = [
  {
    q: "Why do computers have difficulty with analog information?",
    ref: "A computer can store only discrete bit patterns, while analog information such as sound or temperature changes continuously and can take infinitely many values. To store it, the signal must be sampled and quantized, which keeps only a finite number of measurements and introduces error. Analog data is also easily distorted by noise, so every copy loses quality, whereas digital copies can be reproduced exactly.",
    key: "只能存离散位；连续量必须采样量化，精度有限且引入误差；模拟信号易受噪声影响、复制会衰减。"
  },
  {
    q: "Name the components of a von Neumann machine.",
    ref: "The von Neumann machine has a central processing unit (an arithmetic/logic unit, a control unit and registers), main memory, secondary storage, input devices and output devices, all connected by buses. Its key idea is the stored-program concept: both instructions and data are kept in the same main memory, and the control unit repeatedly fetches, decodes and executes instructions.",
    key: "CPU（ALU＋控制器＋寄存器）、主存、二级存储、输入设备、输出设备，由总线连接；核心是存储程序——指令与数据同存一存。"
  },
  {
    q: "How can gates be combined into circuits?",
    ref: "The output of one gate is wired to the input of another, so a group of gates computes a Boolean function of the circuit's inputs. A circuit can be described by a Boolean expression and by a truth table listing every input combination and its output, and the expression can be simplified with Boolean algebra to reduce the number of gates. Combining two half adders and an OR gate, for example, gives a full adder, and adders can be chained into an ALU. Feeding outputs back to inputs produces sequential circuits that remember state.",
    key: "门级联即可实现布尔函数；用布尔表达式与真值表描述并可化简；半加器→全加器→ALU；反馈构成时序电路。"
  },
  {
    q: "Write a pseudocode algorithm for binary search in a sorted array.",
    ref: "Set first = 0 and last = n - 1. While first <= last: compute mid = (first + last) DIV 2; if A[mid] equals the target, return mid; if A[mid] is less than the target, set first = mid + 1; otherwise set last = mid - 1. When the loop ends without a match, return -1 to report that the target is absent. Each iteration discards half of the remaining elements, so the search is O(log n) but requires the array to be sorted.",
    key: "first=0、last=n-1；循环中 mid=(first+last) DIV 2；相等返回，偏小则 first=mid+1，偏大则 last=mid-1；未命中返回 -1；O(log n)，前提有序。"
  },
  {
    q: "Explain the six layers of a computing system and what each one does.",
    ref: "From the innermost outward: the information layer describes how information is represented as bit patterns; the hardware layer is the physical circuitry, gates and CPU; the programming layer provides languages, algorithms and data structures for instructing the machine; the operating system layer manages memory, processes and devices and hides hardware details; the application layer runs programs that solve users' real problems; and the communication layer connects computers so they can share information and resources.",
    key: "信息层（位表示）、硬件层（门与电路、CPU）、程序设计层（语言与算法）、操作系统层（资源管理）、应用层（解决实际问题）、通讯层（联网共享）。"
  },
  {
    q: "What is abstraction, and why is it important in computing?",
    ref: "Abstraction is a mental model that removes or hides details which are not needed for the task at hand, keeping only the features that matter. It lets people work with a layer without understanding everything beneath it: a programmer uses a file without knowing the disk geometry, and a user clicks an icon without knowing the machine code. Layered systems, abstract data types and high-level languages all depend on abstraction, which is what makes complex systems understandable and buildable.",
    key: "抽象＝删去无关细节、保留关键特征；使人不必了解下层即可使用（分层、ADT、高级语言都靠它），是处理复杂性的基本手段。"
  },
  {
    q: "Explain positional notation, using 1011 in base 2 as an example.",
    ref: "In positional notation the value of a digit depends on its position, and each position has a weight equal to the base raised to a power. In 1011 base 2 the positions from right to left have weights 2^0, 2^1, 2^2 and 2^3, so the value is 1×1 + 1×2 + 0×4 + 1×8 = 11. The same digits would mean a different value in another base, for example 1011 base 8 equals 1 + 8 + 0 + 512 = 521.",
    key: "数值＝各位数字×基数的幂次之和；1011₂=1+2+0+8=11；同样的数字在不同基数下值不同。"
  },
  {
    q: "Compare signed-magnitude and two's complement representation of negative integers.",
    ref: "In signed-magnitude the leftmost bit is a sign bit and the remaining bits hold the magnitude, so there are two representations of zero and ordinary addition does not work directly on negative values. In two's complement a negative value is formed by inverting all bits of its positive form and adding one; zero has a single representation, subtraction can be done by adding the complement, and one extra negative value (such as -128 in 8 bits) can be represented.",
    key: "符号—数值：符号位＋绝对值，有 ±0，加减要特殊处理；补码：取反加一，零唯一，可用加法实现减法，负数多一个（8 位可到 -128）。"
  },
  {
    q: "Name and explain three text compression techniques.",
    ref: "Keyword encoding replaces frequently used words with a single unused character and stores a table of substitutions. Run-length encoding replaces a run of repeated characters by a count and the character, so AAAAA becomes A5. Huffman encoding builds a code in which frequent characters get short bit patterns and rare characters get long ones, producing a prefix code that can be decoded unambiguously. All three are lossless: the original text can be restored exactly.",
    key: "关键字编码（高频词→单字符＋替换表）、游程长度编码（AAAAA→A5）、霍夫曼编码（按频率给变长前缀码）；三者都无损。"
  },
  {
    q: "Why is lossy compression acceptable for audio and images?",
    ref: "Human perception is limited: the ear cannot hear very quiet sounds that occur at the same time as loud ones, and the eye cannot distinguish very small colour differences. Lossy methods such as MP3 and JPEG discard exactly the information people are unlikely to notice, so the file shrinks dramatically while the perceived quality stays close to the original. The trade-off is that the original data cannot be reconstructed exactly, which is unacceptable for text or programs.",
    key: "人的听觉与视觉有阈值（掩蔽效应、色差分辨力），丢掉听不见/看不见的成分可大幅减小体积而主观质量接近；代价是不可逆，文本程序不能这样压。"
  },
  {
    q: "Explain the difference between a bitmap image and a vector graphic.",
    ref: "A bitmap stores the colour of every individual pixel in a grid, so its size grows with resolution and enlarging it reveals the squares. A vector graphic stores a description of lines, curves and shapes together with their properties, so the image is rendered at whatever resolution is required, stays sharp at any size and usually takes less space for drawings such as logos and fonts.",
    key: "位图逐像素存颜色，放大出现马赛克，体积随分辨率增长；矢量图存线条与形状描述，与分辨率无关、任意放大不失真，适合图形与字体。"
  },
  {
    q: "How does a transistor become a gate, and how do gates compute?",
    ref: "A transistor is a semiconductor switch with three terminals: a voltage on the gate terminal controls whether current flows between source and drain. Wiring a few transistors in series or parallel produces a logic gate whose output is a Boolean function of its inputs - for example an AND gate conducts only when both inputs are high. Gates then compute by propagating voltages: each input combination produces a definite output, which is captured in the gate's truth table.",
    key: "晶体管＝三端半导体开关（栅极电压控制通断）；串并联组合成门；门按布尔函数把输入电压映射为输出电压，真值表列出全部对应。"
  },
  {
    q: "What is the difference between combinational and sequential circuits?",
    ref: "In a combinational circuit the output is determined only by the current inputs, so the same inputs always give the same output; adders, multiplexers and decoders are examples. A sequential circuit also contains memory elements such as flip-flops, so its output depends on the inputs and on the state stored from earlier events; latches, registers and counters are examples, and a clock is normally used to coordinate when the state changes.",
    key: "组合电路：输出只取决于当前输入（加法器、多路复用器）；时序电路：含触发器，输出还取决于已存状态（寄存器、计数器），靠时钟同步。"
  },
  {
    q: "Describe the fetch-execute cycle.",
    ref: "The control unit copies the address in the program counter to the address bus and fetches the instruction stored there into the instruction register, then increments the program counter. It decodes the opcode to find out which operation is required, fetches any operands, and sends control signals that make the ALU or the memory perform the operation. The result is written back to a register or memory, and the cycle repeats with the next instruction.",
    key: "取指（PC→地址总线，指令入 IR，PC 自增）→译码（opcode）→取操作数→执行（ALU/内存）→写回；循环执行下一条。"
  },
  {
    q: "Compare main memory (RAM), ROM and secondary storage.",
    ref: "RAM is the working memory the CPU accesses directly; it is fast and volatile, losing its contents when power is removed. ROM is also directly accessible but nonvolatile and normally read-only, and it holds firmware such as the bootstrap loader. Secondary storage - magnetic disks, flash drives, optical discs - is much larger and cheaper but slower, and it is nonvolatile, so it keeps programs and data between sessions.",
    key: "RAM：快、易失、CPU 直接访问的工作区；ROM：非易失、通常只读，存固件/引导程序；二级存储：容量大、便宜、慢、非易失，长期保存。"
  },
  {
    q: "Why is a bus needed, and what kinds of buses are there?",
    ref: "A bus is a shared set of wires that carries information between the CPU, memory and peripheral devices; without it each pair of components would need its own connection. The address bus carries the location being accessed, the data bus carries the values moved between components, and the control bus carries signals such as read, write and interrupt requests. Because the bus is shared, only one transfer can take place at a time, which is one reason bus width and speed limit performance.",
    key: "总线是共享导线组，避免部件两两互连；地址总线传地址、数据总线传数据、控制总线传读写/中断等信号；共享导致一次只能一组传输，带宽影响性能。"
  },
  {
    q: "What is the difference between machine language and assembly language?",
    ref: "Machine language is the set of instructions the CPU can execute directly, encoded as bit patterns that specify an opcode and operands; it is difficult for people to read or modify. Assembly language represents the same instructions with mnemonic names and symbolic labels, which makes programs readable, but it must be translated into machine language by an assembler before execution. Both are machine dependent, and each assembly statement corresponds to one machine instruction.",
    key: "机器语言＝可直接执行的位模式（操作码＋操作数），难读难改；汇编用助记符和标号表示同样指令，需汇编程序翻译；都是一条语句对应一条机器指令、与具体机器相关。"
  },
  {
    q: "What is pseudocode, and why is it useful?",
    ref: "Pseudocode expresses an algorithm with a mixture of English and programming-like structures such as IF, WHILE and indentation, without following the syntax of any particular language. It lets the designer concentrate on the logic before worrying about syntax, it can be read by people who do not know the target language, and it can be translated into whatever language is finally used. It is not executed by the machine.",
    key: "用类英语＋IF/WHILE/缩进表达算法，不绑定语言；便于先想清逻辑、便于交流，之后可翻译成任意语言；本身不被执行。"
  },
  {
    q: "Describe the three basic control structures of imperative programming.",
    ref: "Sequence executes statements one after another in the order written. Selection chooses among alternatives, as in an if-then-else statement, so different statements run depending on a condition. Repetition, or iteration, repeats a block while a condition holds or for a fixed number of times, as in a while or for loop. Any algorithm can be expressed using only these three structures, which is why they are the basis of structured programming.",
    key: "顺序（按书写次序执行）、选择（if-else 按条件挑一支）、重复（while/for 循环）；三者足以表达任何算法，是结构化程序设计的基础。"
  },
  {
    q: "Compare sequential search with binary search.",
    ref: "Sequential search examines the elements one by one from the beginning, so it works on any list but needs up to n comparisons for n elements and is O(n). Binary search looks at the middle element, compares it with the target and discards the half that cannot contain it, so it needs about log2 n comparisons and is O(log n); however, it requires the list to be sorted, and keeping the list sorted costs time when items are inserted.",
    key: "顺序查找：逐个比较，最坏 n 次，O(n)，不要求有序；二分查找：每次砍一半，约 log₂n 次，O(log n)，必须有序列，维护有序需额外代价。"
  },
  {
    q: "Explain recursion and the role of the base case, using factorial as an example.",
    ref: "A recursive subprogram solves a problem by calling itself on a smaller instance of the same problem. Factorial is defined as n! = n × (n-1)!, with 1! = 1; the definition 1! = 1 is the base case, which stops the chain of calls. Without a base case the calls would continue until the run-time stack overflowed. Each call's parameters and return address are kept on the stack, and the results are combined as the calls return.",
    key: "递归＝用更小规模的同类问题定义自身；阶乘 n!=n×(n-1)!，1!=1 为基线情形，否则无限调用直到栈溢出；每次调用的参数与返回地址存在运行栈上，回溯时合并结果。"
  },
  {
    q: "What is an abstract data type? Give two examples with their operations.",
    ref: "An abstract data type is a data type defined by the values it can hold and the operations that may be performed on it, independently of how those operations are implemented. A stack is a LIFO structure with push, pop, and often top and isEmpty; a queue is FIFO with enqueue, dequeue and isEmpty. The user of an ADT relies only on its specification, so the implementation can be changed - an array or a linked list - without affecting the programs that use it.",
    key: "ADT 由可取的值与允许的操作定义，与实现无关；栈（push/pop，LIFO）、队列（enqueue/dequeue，FIFO）；使用者只依赖规范，实现可换（数组或链表）。"
  },
  {
    q: "Compare a compiler and an interpreter.",
    ref: "A compiler translates the whole source program into an equivalent target program, usually machine code, before anything runs; errors in syntax are reported at translation time, and the resulting program then executes quickly without further translation. An interpreter translates and executes the source one statement at a time, so it starts running sooner and is convenient for development, but execution is slower because translation is repeated and errors are only found when a statement is reached.",
    key: "编译器：整体翻译成目标代码后再运行，速度快，语法错误在编译期发现；解释器：逐句翻译并立即执行，启动快、便于调试，但运行慢、错误运行到才发现。"
  },
  {
    q: "Explain encapsulation, inheritance and polymorphism.",
    ref: "Encapsulation bundles an object's data with the operations that act on it and hides the internal details behind a public interface, so other code cannot corrupt the data. Inheritance lets a new class reuse and extend the data and methods of an existing class, so common behaviour is written once. Polymorphism allows the same operation to behave differently for different classes: a call to draw() produces a circle for one object and a square for another, and the correct version is chosen at run time.",
    key: "封装：数据与操作打包并隐藏内部细节，只暴露接口；继承：新类复用并扩展已有类的属性与方法；多态：同一操作对不同类有不同实现，运行时确定调用哪个版本。"
  },
  {
    q: "Describe the three states of a process and how a process moves among them.",
    ref: "A process is a program in execution and is normally in one of three states. In the ready state it is waiting for the CPU; when the scheduler selects it, it becomes running and its instructions are executed. If it needs data from a device or a file, it moves to the waiting (blocked) state, and when the I/O finishes it returns to ready. A running process also returns to ready when its time slice expires, and it leaves the system when it terminates.",
    key: "三态：就绪（等 CPU）、运行（占用 CPU）、等待/阻塞（等 I/O）；调度选中→运行；需 I/O→等待，I/O 完成→就绪；时间片用完→就绪；结束→退出。"
  },
  {
    q: "Explain paged memory management and what happens when a page fault occurs.",
    ref: "In paging, physical memory is divided into fixed-size frames and each program into pages of the same size; a page map table records which frame holds each page, so logical addresses can be translated to physical addresses. This avoids the external fragmentation of variable partitions, though the last page of a program may be partly empty. With demand paging a page is loaded only when it is referenced; if the page is not in memory, a page fault occurs, the operating system finds a free frame (or replaces a page), loads the page from disk and restarts the instruction.",
    key: "页式：物理内存分等长页框，程序分等长页，页表记录页→页框映射，消除外部碎片（末页可能内部碎片）；请求调页时缺页→操作系统找空闲页框（或置换）、从磁盘调入、重启该指令。"
  },
  {
    q: "Compare FCFS, SJF and round-robin CPU scheduling.",
    ref: "First-come, first-served runs processes in arrival order: it is simple and fair in arrival terms, but a long job at the front delays everyone behind it. Shortest job first always runs the process with the shortest estimated time, which minimises average waiting time but requires knowing the times in advance and can starve long jobs. Round-robin gives each process a fixed time slice in turn, which suits time-sharing systems because response time is bounded, although frequent context switches add overhead.",
    key: "FCFS：按到达顺序，简单但长作业会拖累后续（护航效应）；SJF：最短者先，平均等待最短，但需预知运行时间且可能饿死长作业；轮询：时间片轮转，响应有界适合分时，切换开销大。"
  },
  {
    q: "Compare FCFS, SSTF and SCAN disk scheduling.",
    ref: "First-come, first-served serves disk requests in arrival order, which is fair but makes the head travel far. Shortest seek time first always serves the request nearest the current head position, reducing total head movement but possibly starving requests at the far end of the disk. SCAN moves the head steadily in one direction, serving requests on the way, then reverses, like an elevator; it gives more uniform waiting times than SSTF.",
    key: "FCFS：按到达顺序，公平但寻道长；SSTF：就近服务，总移动少但远处请求可能饿死；SCAN（电梯）：单向扫到底再反向，等待更均匀。"
  },
  {
    q: "Explain packet switching and how TCP and UDP differ.",
    ref: "In a packet-switched network a message is divided into packets; each packet carries the destination address and is forwarded independently by routers, so many conversations can share one link and packets may travel by different routes and arrive out of order. TCP adds connection setup, sequence numbers, acknowledgements and retransmission, so data arrives reliably and in order, which suits files and web pages. UDP sends datagrams without guarantees, which is cheaper and faster for voice, video and simple queries.",
    key: "分组交换：长报文切成分组，各带目的地址独立路由，共享链路、路径可不同、可达乱序；TCP 有连接、序号、确认与重传，可靠有序（文件、网页）；UDP 无连接、不保证送达，开销小速度快（语音、视频、查询）。"
  },
  {
    q: "Explain symmetric and public-key cryptography, and what a digital signature proves.",
    ref: "In symmetric cryptography the sender and receiver share one secret key, which is used both to encrypt and to decrypt; it is fast but the key must be distributed securely. Public-key cryptography gives each user a pair of keys: anyone may encrypt with the public key, but only the owner can decrypt with the private key, which also solves key distribution. A digital signature reverses the use: the sender encrypts a digest with the private key, and anyone can verify it with the public key, proving who sent the message and that it was not altered.",
    key: "对称：双方共用一个密钥，快但分发难；公钥：公钥加密、私钥解密，解决分发；数字签名反向用私钥签名摘要、公钥验证，证明发送者身份与内容未改。"
  }
];
