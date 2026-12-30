// First three projects are featured. Pairs hold the English and Chinese text.
export const profile = {
  email: "yw10244@nyu.edu", github: "https://github.com/ethan527w",
  linkedin: "https://www.linkedin.com/in/ethan-wu-20b8092a1",
  updated: ["December 2026","2026 年 12 月"],
  intro: ["I’m an incoming electrical engineering student at NYU Tandon. I build low-latency FPGA systems and study how wearable robots can help people move.",
    "我即将进入纽约大学坦登工程学院学习电气工程。我在做低延迟 FPGA 系统，也在研究怎样用可穿戴机器人帮助人们行走。"]
}
const gh=profile.github+"/"
const tick=gh+"TickFlow-v2"
const fog=gh+"FOG_Algorithm_Comparison_LOSOCV"
const dmd="https://doi.org/10.1115/DMD2026-1095"
const nerc="https://haosu-robotics.github.io/PDFs/2025_NORTHEAST_ROBOTICS_COLLOQUIUM_Soft_Exosuit_with_Freezing_of_Gait_Detection_for_Haptic_Cueing_in_Parkinsons_Disease.pdf"
export const projects=[
  {slug:"tickflow", art:"board", title:"TickFlow", area:["FPGA · Market data","FPGA · 行情处理"],
    summary:["An FPGA pipeline that turns Nasdaq ITCH messages into best bids and offers.","在 FPGA 上解析纳斯达克 ITCH 逐笔消息，维护订单簿并输出最优买卖报价。"],
    tags:"SystemVerilog · C++17 · Verilator · Vivado",
    links:[[tick,"GitHub"],[tick+"/blob/master/docs/hardware-validation.md",["Latency test","单帧计时"]],[tick+"/blob/master/docs/closeout.md",["Board report","上板报告"]],["assets/events.csv",["Measured data (CSV)","实测数据 (CSV)"]]],
    sections:[
      [["When should a quote disappear?","什么时候应该停止报价？"],["If the feed drops a message, the best bid on screen might be an order that was already cancelled. I built a single-symbol order book that stops publishing quotes when it detects a sequence gap.","行情流漏了一条消息，屏幕上的最优买单可能早就撤掉了。我做的单标的订单簿一旦检测到序号缺口，就会停止发布报价。"]],
      [["From bytes to prices","从字节到价格"],["I wrote a streaming path that parses Ethernet, IPv4 and UDP, checks MoldUDP64 sequence numbers, and decodes seven ITCH 5.0 message types. The stock filter runs after sequence tracking. Otherwise, discarding a different symbol would look like a missing message.","我实现了以太网、IPv4 和 UDP 解析，检查 MoldUDP64 序号，再解码七种 ITCH 5.0 消息。系统先追踪序号，再筛选股票。顺序颠倒的话，丢弃其他股票的消息也会被误判为丢包。"],["The book stores up to 128 live orders. I checked its updates against a separate C++17 model and captured the output on an Artix-7 board with Vivado’s integrated logic analyzer.","订单簿最多保存 128 笔有效订单。我用独立的 C++17 模型对照更新结果，并通过 Vivado 的集成逻辑分析仪在 Artix-7 开发板上采集输出。"]],
      [["Timing one order","一次订单的计时边界"],["In a separate test, an on-chip source sent one 100-byte Add frame into an empty book. The first byte transferred at sample 128 and the first quote at 363. At 50 MHz, that interval was 235 cycles, or 4.70 µs. The consumer was always ready. This measurement excludes the physical network interface.","另一次测试用片上数据源向空簿发送一帧 100 字节的新增订单。首字节在采样点 128 被接收，首次报价在 363 输出。50 MHz 下相差 235 个周期，即 4.70 微秒。下游始终就绪，计时不包含物理网络接口。"]]
    ]},
  {slug:"gait",art:"gait",title:["Gait forecasting","冻结步态预测"],area:["Research · Wearable robotics","科研 · 可穿戴机器人"],
    summary:["Testing whether a wearable sensor can warn of a gait freeze before it happens.","用穿戴式传感器记录的运动数据，预测帕金森病患者即将出现的冻结步态。"],
    tags:"Python · IMU · Time series · LOSO-CV",
    links:[[dmd,["DMD 2026 paper","DMD 2026 论文"]],[fog,["Experiments","实验代码"]],[fog+"/blob/main/report_LOSOCV",["Results by participant","逐人验证结果"]],[nerc,["NERC abstract","NERC 摘要"]]],
    sections:[
      [["The next two seconds","接下来的两秒"],["A person with Parkinson’s disease may suddenly be unable to take the next step. We asked whether a wearable device could recognize the moments leading up to a freeze. I wrote the Python experiments, ran the models, produced figures and co-wrote the paper with Junyu Chen.","帕金森病患者有时会突然迈不出下一步。我们想知道，可穿戴设备能否提前识别冻结步态发生前的信号。我编写了 Python 实验代码，训练和评估模型，绘制结果图，并与 Junyu Chen 合作撰写论文。"]],
      [["A test on someone new","换一个人，模型还管用吗？"],["Overlapping windows from the same person can put very similar examples into training and testing. In the companion experiments I compared eight architectures using data from 16 participants, holding out one person at a time. Each model saw four seconds of inertial data and predicted whether a freeze would occur in the next two seconds.","同一个人的相邻数据窗口可能高度重叠，导致训练集和测试集出现近乎相同的样本。在配套实验中，我使用 16 名受试者的数据，每次留出一人测试，比较八种模型。模型读取四秒惯性数据，判断接下来两秒内是否会出现冻结。"]],
      [["Where the work leads","接下来的问题"],["CNN(64) and the deeper CNN(128) both reached a mean F1 score of 0.8415 across the 16 held-out participants. Mean recall was 91.6% for the smaller model and 89.2% for the deeper one. For a wearable system, the next question is whether a useful cue can reach the wearer in time, with tolerable false alarms. That would require testing the complete device.","在 16 轮留一受试者验证中，CNN(64) 和更深的 CNN(128) 平均 F1 分数均为 0.8415。较小的模型平均召回率为 91.6%，更深的模型为 89.2%。对可穿戴系统来说，下一步要验证的是佩戴者能否及时收到有用的提示，以及误报是否可以接受。这需要完整设备的测试。"]]
    ]},
  {slug:"taxi",art:"mac",title:["TAXI Ethernet MAC","TAXI 以太网 MAC"],area:["Open source · Verification","开源 · 硬件验证"],
    summary:["A test that catches a 10G Ethernet receiver flagging good packets as bad.","用一个有意引入的错误，找出 10G 以太网接收端测试漏掉的状态信号。"],
    tags:"cocotb · Python · Verilator · 10G Ethernet",
    links:[["https://github.com/fpganinja/taxi/pull/50",["Pull request #50","查看 PR #50"]],["https://github.com/fpganinja/taxi",["TAXI repository","TAXI 仓库"]]],
    sections:[
      [["Nine passing tests hid a bug","九个通过的测试漏了什么？"],["I deliberately changed the receive logic so that a good packet would raise the bad-packet flag. All nine existing tests still passed. The payload was right, which was enough to satisfy those checks.","我故意改动接收逻辑，让正确的数据帧也触发坏包标志。原有的九个测试全部通过。只要载荷正确，那些检查就发现不了这个问题。"]],
      [["Checking the status line","把状态信号也纳入检查"],["I added a cocotb check for stat_rx_pkt_bad. With the injected fault, two tests now failed. I restored the original RTL and all nine passed again. I submitted the checker upstream in pull request #50.","我在 cocotb 中加入了对 stat_rx_pkt_bad 的检查。保留故障时，两项测试失败。恢复原始 RTL 后，九项测试再次全部通过。我把这项检查作为第 50 号拉取请求提交给了上游。"]]
    ]},
  {slug:"mosaic",title:"MOSAIC",area:["FPGA · Digital design","FPGA · 数字电路"],tags:"Verilog · UART · Artix-7",links:[[gh+"fpga-mosaic","GitHub"]],
    summary:["An early price-level order book with a fixed processing budget.","早期的价位订单簿原型，用固定周期处理一条指令。"],
    sections:[[["Counting the right cycles","从哪个周期开始算？"],["A Python host sends commands over UART to a price-level book with 16 levels per side. The core produces a match candidate 32 cycles after accepting a command. At 100 MHz that works out to 320 ns inside the core. Serial communication takes much longer, so that number describes only one part of the round trip.","Python 主机通过 UART 给每侧 16 个价位的订单簿发送指令。核心接收指令后 32 个周期给出候选撮合结果。在 100 MHz 下，核心内部耗时为 320 纳秒。串口通信要慢得多，因此这个数字只描述往返过程中的一段。"]]]},
  {slug:"neuro-mech",title:"Neuro-Mech",area:["Robotics · Perception","机器人 · 感知"],tags:"Python · PyTorch · Computer vision",links:[[gh+"Neuro-Mech-Engine","GitHub"]],
    summary:["Extracting hand motion and language annotations from demonstration videos.","从演示视频里提取手部动作和语言标注。"],
    sections:[[["Describing a gesture","如何描述一个手势"],["I built a local pipeline that finds hands, estimates relative depth and tracks landmarks in video clips. It calculates motion features such as acceleration and jerk, then pairs the result with a description from a vision-language model. Monocular depth gives relative motion, so the exported coordinates cannot be read as physical distances.","我搭建了一套本地处理流程，从视频片段中识别手部、估计相对深度并跟踪关键点。系统计算加速度和加加速度等特征，再由视觉语言模型补充动作描述。单目深度只能反映相对运动，导出的坐标不能直接读作物理距离。"]]]},
  {slug:"pianocore",title:"Pianocore",area:["Embedded systems · Music","嵌入式 · 音乐"],tags:"ESP32 · Bluetooth · C++",links:[],
    summary:["A strip of LEDs that puts the next piano note over the right key.","用琴键上方的灯带提示下一个音符。"],
    sections:[[["Looking down at the keys","低头看琴键"],["While learning a piece, I wanted to spend less time glancing back and forth between a screen and the keyboard. I used an ESP32, Bluetooth and C++ firmware to map incoming MIDI notes to LEDs above the corresponding keys.","练琴的时候，我希望少在屏幕和键盘之间来回看。我用 ESP32、蓝牙和 C++ 固件，把传入的 MIDI 音符映射到相应琴键上方的 LED。"]]]},
  {slug:"flow",title:"Flow",area:["iOS · Personal tools","iOS · 个人工具"],tags:"SwiftUI · SwiftData · Swift Charts",links:[[gh+"Flow","GitHub"]],
    summary:["A journal that puts the day I planned next to the one I lived.","把计划中的一天和实际度过的一天放在一起的日记应用。"],
    sections:[[["A second timeline","第二条时间线"],["I wanted to compare what I had planned in the morning with what had actually filled the day. I built a SwiftUI journal with quick entries and scheduled time blocks. It stores entries with SwiftData and uses Swift Charts to show changes in mood and energy.","我想对照早晨的计划，看看这一天实际做了什么。我用 SwiftUI 写了一个支持快速记录和时间分块的日记应用，用 SwiftData 保存条目，用 Swift Charts 展示心情和精力的变化。"]]]}
]
export const publications=[
  {id:"dmd-2026",title:"Efficiency Over Complexity: Optimal Neural Architectures for Near-Term Forecasting of Parkinsonian Freezing of Gait",authors:"Yichen Wu, Junyu Chen, Hao Su",venue:"ASME Design of Medical Devices Conference · 2026",type:["Conference paper","会议论文"],href:dmd,extra:fog},
  {id:"nerc-2025",title:"Soft Exosuit with Freezing-of-Gait Detection for Haptic Cueing in Parkinson’s Disease",authors:"Junyu Chen, Yichen Wu, Juncheng Zhou, Hao Su",venue:"Northeast Robotics Colloquium · 2025",type:["Conference abstract","会议摘要"],href:nerc},
  {id:"figshare-2025",title:"Report of Algorithm in FOG Detection and Prediction",authors:"Yichen Wu",venue:"Figshare · 2025",type:["Research report","研究报告"],href:"https://doi.org/10.6084/m9.figshare.29819165"},
  {id:"ssrn-review",title:"Types of Exoskeletons, Exoskeleton AI Algorithms, and Integration of the Two: Advances From 2020 to 2024",authors:"Yichen Wu",venue:"SSRN · 2025",type:["Review preprint","综述预印本"],href:"https://doi.org/10.2139/ssrn.5012000"}
]
