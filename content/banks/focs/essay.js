window.QB_FOCS = window.QB_FOCS || {};
/* V. Essay: 40 questions (4 groups); ref is the reference answer, key lists scoring points */
window.QB_FOCS.essay = [
  {
    q: "Why do computers have difficulty with analog information?",
    ref: "A computer can store only discrete bit patterns, while analog information such as sound or temperature changes continuously and can take infinitely many values. To store it, the signal must be sampled and quantized, which keeps only a finite number of measurements and introduces error. Analog data is also easily distorted by noise, so every copy loses quality, whereas digital copies can be reproduced exactly.",
    key: "Computers store only discrete bits; continuous signals must be sampled and quantized, which introduces error and limits precision; analog signals are noisy and degrade when copied."
  },
  {
    q: "Name the components of a stored-program computer.",
    ref: "A stored-program computer has a central processing unit (an arithmetic/logic unit, a control unit and registers), main memory, secondary storage, input devices and output devices, all connected by buses. Its key idea is the stored-program concept: both instructions and data are kept in the same main memory, and the control unit repeatedly fetches, decodes and executes instructions.",
    key: "CPU (ALU, control unit, registers), main memory, secondary storage, input devices, output devices, connected by buses; the key idea is stored-program: instructions and data share main memory."
  },
  {
    q: "How can gates be combined into circuits?",
    ref: "The output of one gate is wired to the input of another, so a group of gates computes a Boolean function of the circuit's inputs. A circuit can be described by a Boolean expression and by a truth table listing every input combination and its output, and the expression can be simplified with Boolean algebra to reduce the number of gates. Combining two half adders and an OR gate, for example, gives a full adder, and adders can be chained into an ALU. Feeding outputs back to inputs produces sequential circuits that remember state.",
    key: "Gate cascades compute Boolean functions; describe them with Boolean expressions and truth tables and simplify with Boolean algebra; half adders combine into a full adder and then an ALU; feedback creates sequential circuits."
  },
  {
    q: "Write a pseudocode algorithm for binary search in a sorted array.",
    ref: "Set first = 0 and last = n - 1. While first <= last: compute mid = (first + last) DIV 2; if A[mid] equals the target, return mid; if A[mid] is less than the target, set first = mid + 1; otherwise set last = mid - 1. When the loop ends without a match, return -1 to report that the target is absent. Each iteration discards half of the remaining elements, so the search is O(log n) but requires the array to be sorted.",
    key: "first=0, last=n-1; loop mid=(first+last) DIV 2; equal returns, smaller moves first=mid+1, larger moves last=mid-1; return -1 if not found; O(log n), and the list must be sorted."
  },
  {
    q: "Explain the six layers of a computing system and what each one does.",
    ref: "From the innermost outward: the information layer describes how information is represented as bit patterns; the hardware layer is the physical circuitry, gates and CPU; the programming layer provides languages, algorithms and data structures for instructing the machine; the operating system layer manages memory, processes and devices and hides hardware details; the application layer runs programs that solve users' real problems; and the communication layer connects computers so they can share information and resources.",
    key: "Information (bit representation), hardware (gates, circuits, CPU), programming (languages, algorithms, data structures), operating system (resource management), application (real problems), communication (networking)."
  },
  {
    q: "What is abstraction, and why is it important in computing?",
    ref: "Abstraction is a mental model that removes or hides details which are not needed for the task at hand, keeping only the features that matter. It lets people work with a layer without understanding everything beneath it: a programmer uses a file without knowing the disk geometry, and a user clicks an icon without knowing the machine code. Layered systems, abstract data types and high-level languages all depend on abstraction, which is what makes complex systems understandable and buildable.",
    key: "Abstraction removes irrelevant details and keeps essential features; it lets people use a layer without knowing the layers below, as in layering, ADTs, and high-level languages; it is a basic tool for managing complexity."
  },
  {
    q: "Explain positional notation, using 1011 in base 2 as an example.",
    ref: "In positional notation the value of a digit depends on its position, and each position has a weight equal to the base raised to a power. In 1011 base 2 the positions from right to left have weights 2^0, 2^1, 2^2 and 2^3, so the value is 1×1 + 1×2 + 0×4 + 1×8 = 11. The same digits would mean a different value in another base, for example 1011 base 8 equals 1 + 8 + 0 + 512 = 521.",
    key: "Value = sum of each digit times a power of the base; 1011_2 = 1 + 2 + 0 + 8 = 11; the same digits mean different values in different bases."
  },
  {
    q: "Compare signed-magnitude and two's complement representation of negative integers.",
    ref: "In signed-magnitude the leftmost bit is a sign bit and the remaining bits hold the magnitude, so there are two representations of zero and ordinary addition does not work directly on negative values. In two's complement a negative value is formed by inverting all bits of its positive form and adding one; zero has a single representation, subtraction can be done by adding the complement, and one extra negative value (such as -128 in 8 bits) can be represented.",
    key: "Sign-magnitude uses a sign bit plus magnitude, has two zeros, and needs special handling for addition and subtraction; two's complement inverts and adds one, has one zero, turns subtraction into addition, and has one extra negative value (e.g., -128 in 8 bits)."
  },
  {
    q: "Name and explain three text compression techniques.",
    ref: "Keyword encoding replaces frequently used words with a single unused character and stores a table of substitutions. Run-length encoding replaces a run of repeated characters by a count and the character, so AAAAA becomes A5. Huffman encoding builds a code in which frequent characters get short bit patterns and rare characters get long ones, producing a prefix code that can be decoded unambiguously. All three are lossless: the original text can be restored exactly.",
    key: "Keyword encoding (frequent word -> single character plus a table), run-length encoding (AAAAA -> A5), Huffman encoding (variable-length prefix codes by frequency); all three are lossless."
  },
  {
    q: "Why is lossy compression acceptable for audio and images?",
    ref: "Human perception is limited: the ear cannot hear very quiet sounds that occur at the same time as loud ones, and the eye cannot distinguish very small colour differences. Lossy methods such as MP3 and JPEG discard exactly the information people are unlikely to notice, so the file shrinks dramatically while the perceived quality stays close to the original. The trade-off is that the original data cannot be reconstructed exactly, which is unacceptable for text or programs.",
    key: "Human hearing and vision have thresholds, such as masking and limited colour discrimination; discarding inaudible or invisible components shrinks files with little perceived loss, but the process is irreversible and unsuitable for text or programs."
  },
  {
    q: "Explain the difference between a bitmap image and a vector graphic.",
    ref: "A bitmap stores the colour of every individual pixel in a grid, so its size grows with resolution and enlarging it reveals the squares. A vector graphic stores a description of lines, curves and shapes together with their properties, so the image is rendered at whatever resolution is required, stays sharp at any size and usually takes less space for drawings such as logos and fonts.",
    key: "A bitmap stores each pixel's colour, shows pixels when enlarged, and grows with resolution; a vector stores descriptions of lines and shapes, is resolution-independent, and stays sharp at any size."
  },
  {
    q: "How does a transistor become a gate, and how do gates compute?",
    ref: "A transistor is a semiconductor switch with three terminals: a voltage on the gate terminal controls whether current flows between source and drain. Wiring a few transistors in series or parallel produces a logic gate whose output is a Boolean function of its inputs - for example an AND gate conducts only when both inputs are high. Gates then compute by propagating voltages: each input combination produces a definite output, which is captured in the gate's truth table.",
    key: "A transistor is a three-terminal semiconductor switch; gate voltage controls conduction; series and parallel combinations make gates; gates map input voltages to outputs according to Boolean functions, shown in truth tables."
  },
  {
    q: "What is the difference between combinational and sequential circuits?",
    ref: "In a combinational circuit the output is determined only by the current inputs, so the same inputs always give the same output; adders, multiplexers and decoders are examples. A sequential circuit also contains memory elements such as flip-flops, so its output depends on the inputs and on the state stored from earlier events; latches, registers and counters are examples, and a clock is normally used to coordinate when the state changes.",
    key: "A combinational output depends only on current inputs (adders, multiplexers); a sequential circuit contains flip-flops, so its output also depends on stored state (registers, counters), synchronized by a clock."
  },
  {
    q: "Describe the fetch-execute cycle.",
    ref: "The control unit copies the address in the program counter to the address bus and fetches the instruction stored there into the instruction register, then increments the program counter. It decodes the opcode to find out which operation is required, fetches any operands, and sends control signals that make the ALU or the memory perform the operation. The result is written back to a register or memory, and the cycle repeats with the next instruction.",
    key: "Fetch (PC -> address bus, instruction -> IR, PC increments) -> decode (opcode) -> fetch operands -> execute (ALU or memory) -> write back; then repeat for the next instruction."
  },
  {
    q: "Compare main memory (RAM), ROM and secondary storage.",
    ref: "RAM is the working memory the CPU accesses directly; it is fast and volatile, losing its contents when power is removed. ROM is also directly accessible but nonvolatile and normally read-only, and it holds firmware such as the bootstrap loader. Secondary storage - magnetic disks, flash drives, optical discs - is much larger and cheaper but slower, and it is nonvolatile, so it keeps programs and data between sessions.",
    key: "RAM: fast, volatile, directly accessed by the CPU; ROM: nonvolatile, usually read-only, holds firmware and bootstrap code; secondary storage: large, cheap, slow, nonvolatile, for long-term storage."
  },
  {
    q: "Why is a bus needed, and what kinds of buses are there?",
    ref: "A bus is a shared set of wires that carries information between the CPU, memory and peripheral devices; without it each pair of components would need its own connection. The address bus carries the location being accessed, the data bus carries the values moved between components, and the control bus carries signals such as read, write and interrupt requests. Because the bus is shared, only one transfer can take place at a time, which is one reason bus width and speed limit performance.",
    key: "A bus is a shared set of wires that avoids pairwise connections; the address bus carries addresses, the data bus carries values, and the control bus carries read, write, and interrupt signals; because it is shared, only one transfer happens at a time, and width and speed limit performance."
  },
  {
    q: "What is the difference between machine language and assembly language?",
    ref: "Machine language is the set of instructions the CPU can execute directly, encoded as bit patterns that specify an opcode and operands; it is difficult for people to read or modify. Assembly language represents the same instructions with mnemonic names and symbolic labels, which makes programs readable, but it must be translated into machine language by an assembler before execution. Both are machine dependent, and each assembly statement corresponds to one machine instruction.",
    key: "Machine language is directly executable bit patterns (opcode plus operands) that are hard to read and modify; assembly uses mnemonics and labels and needs an assembler; both map one statement to one machine instruction and are machine-dependent."
  },
  {
    q: "What is pseudocode, and why is it useful?",
    ref: "Pseudocode expresses an algorithm with a mixture of English and programming-like structures such as IF, WHILE and indentation, without following the syntax of any particular language. It lets the designer concentrate on the logic before worrying about syntax, it can be read by people who do not know the target language, and it can be translated into whatever language is finally used. It is not executed by the machine.",
    key: "It uses English-like statements with IF, WHILE, and indentation and is not tied to a language; it clarifies logic before syntax, is easy to communicate, and can be translated later; it is not executed."
  },
  {
    q: "Describe the three basic control structures of imperative programming.",
    ref: "Sequence executes statements one after another in the order written. Selection chooses among alternatives, as in an if-then-else statement, so different statements run depending on a condition. Repetition, or iteration, repeats a block while a condition holds or for a fixed number of times, as in a while or for loop. Any algorithm can be expressed using only these three structures, which is why they are the basis of structured programming.",
    key: "Sequence executes statements in written order; selection chooses among alternatives with if-else; repetition repeats a block with while or for; any algorithm can be expressed with these three, the basis of structured programming."
  },
  {
    q: "Compare sequential search with binary search.",
    ref: "Sequential search examines the elements one by one from the beginning, so it works on any list but needs up to n comparisons for n elements and is O(n). Binary search looks at the middle element, compares it with the target and discards the half that cannot contain it, so it needs about log2 n comparisons and is O(log n); however, it requires the list to be sorted, and keeping the list sorted costs time when items are inserted.",
    key: "Sequential search checks each element, needs up to n comparisons, is O(n), and requires no ordering; binary search halves the remaining elements, needs about log2 n comparisons, is O(log n), and requires a sorted list, whose maintenance costs time."
  },
  {
    q: "Explain recursion and the role of the base case, using factorial as an example.",
    ref: "A recursive subprogram solves a problem by calling itself on a smaller instance of the same problem. Factorial is defined as n! = n × (n-1)!, with 1! = 1; the definition 1! = 1 is the base case, which stops the chain of calls. Without a base case the calls would continue until the run-time stack overflowed. Each call's parameters and return address are kept on the stack, and the results are combined as the calls return.",
    key: "Recursion defines a problem by a smaller instance of itself; n! = n x (n-1)!, with 1! = 1 as the base case; without it, calls continue until the stack overflows; each call's parameters and return address are kept on the run-time stack."
  },
  {
    q: "What is an abstract data type? Give two examples with their operations.",
    ref: "An abstract data type is a data type defined by the values it can hold and the operations that may be performed on it, independently of how those operations are implemented. A stack is a LIFO structure with push, pop, and often top and isEmpty; a queue is FIFO with enqueue, dequeue and isEmpty. The user of an ADT relies only on its specification, so the implementation can be changed - an array or a linked list - without affecting the programs that use it.",
    key: "An ADT is defined by its values and operations, independent of implementation; a stack (push/pop, LIFO) and a queue (enqueue/dequeue, FIFO); users rely only on the specification, so the implementation can change, for example between an array and a linked list."
  },
  {
    q: "Compare a compiler and an interpreter.",
    ref: "A compiler translates the whole source program into an equivalent target program, usually machine code, before anything runs; errors in syntax are reported at translation time, and the resulting program then executes quickly without further translation. An interpreter translates and executes the source one statement at a time, so it starts running sooner and is convenient for development, but execution is slower because translation is repeated and errors are only found when a statement is reached.",
    key: "A compiler translates the whole program to target code before running, is fast, and finds syntax errors at compile time; an interpreter translates and executes statement by statement, starts faster, is easier to debug, is slower, and finds errors at run time."
  },
  {
    q: "Explain encapsulation, inheritance and polymorphism.",
    ref: "Encapsulation bundles an object's data with the operations that act on it and hides the internal details behind a public interface, so other code cannot corrupt the data. Inheritance lets a new class reuse and extend the data and methods of an existing class, so common behaviour is written once. Polymorphism allows the same operation to behave differently for different classes: a call to draw() produces a circle for one object and a square for another, and the correct version is chosen at run time.",
    key: "Encapsulation bundles data with operations and hides internals behind an interface; inheritance lets a new class reuse and extend an existing class; polymorphism lets the same operation behave differently for different classes, chosen at run time."
  },
  {
    q: "Describe the three states of a process and how a process moves among them.",
    ref: "A process is a program in execution and is normally in one of three states. In the ready state it is waiting for the CPU; when the scheduler selects it, it becomes running and its instructions are executed. If it needs data from a device or a file, it moves to the waiting (blocked) state, and when the I/O finishes it returns to ready. A running process also returns to ready when its time slice expires, and it leaves the system when it terminates.",
    key: "Ready (waiting for CPU), running (using CPU), waiting/blocked (waiting for I/O); the scheduler selects a process and it becomes running; an I/O request moves it to waiting, and I/O completion returns it to ready; a time slice expiry returns it to ready; termination exits the system."
  },
  {
    q: "Explain paged memory management and what happens when a page fault occurs.",
    ref: "In paging, physical memory is divided into fixed-size frames and each program into pages of the same size; a page map table records which frame holds each page, so logical addresses can be translated to physical addresses. This avoids the external fragmentation of variable partitions, though the last page of a program may be partly empty. With demand paging a page is loaded only when it is referenced; if the page is not in memory, a page fault occurs, the operating system finds a free frame (or replaces a page), loads the page from disk and restarts the instruction.",
    key: "Paging divides physical memory into equal-size frames and a program into equal-size pages; a page table maps each page to a frame and removes external fragmentation, though the last page may have internal fragmentation; demand paging loads a page when referenced; a page fault makes the OS find a free frame or replace a page, load from disk, and restart the instruction."
  },
  {
    q: "Compare FCFS, SJF and round-robin CPU scheduling.",
    ref: "First-come, first-served runs processes in arrival order: it is simple and fair in arrival terms, but a long job at the front delays everyone behind it. Shortest job first always runs the process with the shortest estimated time, which minimises average waiting time but requires knowing the times in advance and can starve long jobs. Round-robin gives each process a fixed time slice in turn, which suits time-sharing systems because response time is bounded, although frequent context switches add overhead.",
    key: "FCFS runs in arrival order, is simple but a long job delays others (convoy effect); SJF runs the shortest estimated job first, minimises average wait but needs known times and can starve long jobs; round-robin gives each process a time slice, gives bounded response for time-sharing but adds context-switch overhead."
  },
  {
    q: "Compare FCFS, SSTF and SCAN disk scheduling.",
    ref: "First-come, first-served serves disk requests in arrival order, which is fair but makes the head travel far. Shortest seek time first always serves the request nearest the current head position, reducing total head movement but possibly starving requests at the far end of the disk. SCAN moves the head steadily in one direction, serving requests on the way, then reverses, like an elevator; it gives more uniform waiting times than SSTF.",
    key: "FCFS serves requests in arrival order, is fair but makes the head travel far; SSTF serves the nearest request, reduces movement but can starve far requests; SCAN sweeps in one direction and then reverses like an elevator, giving more uniform wait times."
  },
  {
    q: "Explain packet switching and how TCP and UDP differ.",
    ref: "In a packet-switched network a message is divided into packets; each packet carries the destination address and is forwarded independently by routers, so many conversations can share one link and packets may travel by different routes and arrive out of order. TCP adds connection setup, sequence numbers, acknowledgements and retransmission, so data arrives reliably and in order, which suits files and web pages. UDP sends datagrams without guarantees, which is cheaper and faster for voice, video and simple queries.",
    key: "Packet switching splits a message into packets with destination addresses, routed independently over shared links, possibly by different paths and out of order; TCP adds connection setup, sequence numbers, acknowledgements, and retransmission for reliable ordered delivery (files, web); UDP is connectionless, guarantees nothing, and is cheaper and faster (voice, video, queries)."
  },
  {
    q: "Explain symmetric and public-key cryptography, and what a digital signature proves.",
    ref: "In symmetric cryptography the sender and receiver share one secret key, which is used both to encrypt and to decrypt; it is fast but the key must be distributed securely. Public-key cryptography gives each user a pair of keys: anyone may encrypt with the public key, but only the owner can decrypt with the private key, which also solves key distribution. A digital signature reverses the use: the sender encrypts a digest with the private key, and anyone can verify it with the public key, proving who sent the message and that it was not altered.",
    key: "Symmetric cryptography uses one shared secret key, is fast but hard to distribute; public-key cryptography uses a public key to encrypt and a private key to decrypt, solving key distribution; a digital signature uses the sender's private key to sign a digest and the public key to verify it, proving the sender's identity and that the message was not altered."
  },
  {
    q: "Compare one's complement and two's complement representation.",
    ref: "Both represent negative integers by complementing the positive bit pattern. In one's complement, each bit is inverted and there are two representations of zero, positive zero and negative zero; addition can require an end-around carry. In two's complement, the bits are inverted and one is added, so zero has only one representation, subtraction is ordinary addition of the complement, and one extra negative value can be represented (for example -128 in 8 bits).",
    key: "One's complement inverts every bit, has two zeros, and may need an end-around carry; two's complement inverts and adds one, has one zero, turns subtraction into addition, and represents one extra negative value (e.g., -128 in 8 bits)."
  },
  {
    q: "Explain sampling and quantization in digitizing a continuous signal.",
    ref: "Sampling measures the signal at regular intervals and produces a sequence of discrete samples; the sampling rate is the number of samples per second. Quantization then maps each sample to one of a finite set of values, and the number of bits per sample determines how many levels are available. Sampling controls how often the signal is measured; quantization controls the precision of each measurement. Both steps lose information, so the digitized signal is only an approximation of the original.",
    key: "Sampling measures the signal at regular intervals and gives the sampling rate; quantization maps each sample to a finite set of levels, with bit depth fixing the number of levels; sampling controls frequency of measurement, quantization controls precision; both lose information, so the result is an approximation."
  },
  {
    q: "Compare SRAM and DRAM.",
    ref: "SRAM stores each bit in a flip-flop and does not need refreshing; it is faster but uses more transistors and area, so it is used for caches and registers. DRAM stores each bit as charge in a capacitor; the charge leaks, so DRAM must be refreshed periodically. DRAM is denser and cheaper, which makes it suitable for main memory. Both are volatile: their contents are lost when power is removed.",
    key: "SRAM uses flip-flops, needs no refresh, is faster but larger and more expensive (caches, registers); DRAM uses capacitors, must be refreshed, is denser and cheaper (main memory); both are volatile."
  },
  {
    q: "Compare RISC and CISC processor architectures.",
    ref: "RISC, or reduced instruction set computer, uses a small set of simple, fixed-length instructions that typically execute in few cycles; it relies on registers and a load-store design, making pipelining easier. CISC, or complex instruction set computer, provides many powerful instructions of variable length, so a single instruction can perform a complex operation but decoding is more complicated. The two approaches trade instruction count and hardware complexity against compiler work and execution efficiency.",
    key: "RISC uses a small set of simple, fixed-length instructions, relies on registers and load-store, and pipelines easily; CISC uses many complex variable-length instructions, so one instruction can do more but decoding is complex; the trade-off is hardware and compiler complexity versus instruction count and execution efficiency."
  },
  {
    q: "Explain the roles of the address, data, and control buses.",
    ref: "The address bus carries the address of the memory location or device being accessed, so it selects where data is read or written. The data bus carries the actual values between the CPU, memory, and peripherals, in both directions. The control bus carries coordination signals such as read, write, clock, and interrupt requests, which tell the components when and how to act. Together they connect the CPU to memory and devices; because the bus is shared, only one transfer can occur at a time.",
    key: "The address bus selects the memory location or device; the data bus carries values in both directions; the control bus carries read, write, clock, and interrupt signals; together they connect CPU, memory, and devices, and the shared bus allows only one transfer at a time."
  },
  {
    q: "Compare black-box testing and white-box testing.",
    ref: "Black-box testing treats the program as a black box: tests are designed from the input and output behavior and from the specification, without examining the code. White-box, or clear-box, testing examines the internal logic and structure, for example by covering statements, branches, or paths. Black-box testing checks whether the program meets its requirements, while white-box testing looks for internal errors and untested code; the two approaches complement each other.",
    key: "Black-box testing uses inputs, outputs, and the specification without looking at the code; white-box testing examines internal logic, statements, branches, or paths; black-box tests requirements, white-box tests internal errors and coverage; the two complement each other."
  },
  {
    q: "Explain the phases of the software life cycle.",
    ref: "The software life cycle typically begins with requirements, where users, needs, and constraints are identified. Design defines the structure, data, and algorithms of the solution. Implementation writes and integrates the code. Testing verifies that the program meets its requirements and finds defects. Maintenance follows release: it corrects errors, adapts the software to new conditions, and improves it. The phases are not strictly one-way; a later phase may send the project back to an earlier one.",
    key: "Requirements (users, needs, constraints), design (structure, data, algorithms), implementation (writing and integrating code), testing (verification and defect finding), maintenance (fixing errors, adapting, improving after release); phases may revisit earlier ones."
  },
  {
    q: "Compare paging and segmentation.",
    ref: "Paging divides physical memory into fixed-size frames and a program into equal-size pages; a page table maps logical pages to physical frames. Segmentation divides a program into variable-size logical segments such as code, data, and stack; each segment has a base and a length. Paging removes external fragmentation but may leave internal fragmentation in the last page. Segmentation matches the logical structure of a program but can create external fragmentation in memory as segments are allocated and released.",
    key: "Paging uses fixed-size pages and frames, with a page table mapping logical pages to frames; it removes external fragmentation but may leave internal fragmentation in the last page; segmentation uses variable-size logical segments with a base and length, matches program structure, but can cause external fragmentation."
  },
  {
    q: "Compare the OSI model and the TCP/IP protocol suite.",
    ref: "The OSI model is a seven-layer reference model: physical, data link, network, transport, session, presentation, and application. It provides a general framework for describing network functions, but it is not itself a running protocol suite. TCP/IP is the protocol suite used on the Internet and is usually described with four layers: network access, internet, transport, and application. The TCP/IP layers correspond roughly to several OSI layers, but the TCP/IP model is practical and protocol-oriented rather than purely conceptual.",
    key: "OSI is a seven-layer reference model (physical, data link, network, transport, session, presentation, application) that describes network functions; TCP/IP is the Internet protocol suite, usually described in four layers (network access, internet, transport, application); the models map roughly but OSI is conceptual, while TCP/IP is deployed and protocol-oriented."
  },
  {
    q: "Explain cloud computing and the Internet of Things, and how they differ.",
    ref: "Cloud computing delivers computing resources such as storage, processing, and software as services over the Internet, so users can access shared resources on demand without owning the infrastructure. The Internet of Things connects physical objects embedded with sensors, software, and network interfaces so they can collect and exchange data. Cloud computing is about where shared computing resources live and how they are delivered; the Internet of Things is about networked physical devices. Many IoT systems send their data to cloud services for storage and analysis.",
    key: "Cloud computing provides shared storage, processing, and software over the Internet on demand; the Internet of Things connects physical objects with sensors, software, and network interfaces so they can collect and exchange data; cloud is about delivering computing resources, IoT is about networked physical devices, and IoT systems often use cloud services for storage and analysis."
  }
];
