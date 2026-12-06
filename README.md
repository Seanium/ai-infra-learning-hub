# AI Infra 学习索引

在线浏览：https://seanium.github.io/ai-infra-learning-hub/

## 01 · 并行体系结构与底层硬件

| 课程 / 文档 | 在线阅读 | 简介与核心知识点 |
| :--- | :--- | :--- |
| [Stanford CS149](https://github.com/Seanium/stanford-cs149-cn) | [精学](https://seanium.github.io/stanford-cs149-cn/guide/) · [译文](https://seanium.github.io/stanford-cs149-cn/) | 斯坦福并行计算核心课，从多核与 GPU 执行模型出发训练并行编程与系统分析。涵盖：多核 SIMD/ISPC、异步 DAG 任务池、CUDA 渲染器、缓存一致性、Trainium2 NKI 与 GPU 内核实验。 |
| [CMU 15-418 / 15-618](https://github.com/Seanium/cmu-15418-2026-cn) | [精学](https://seanium.github.io/cmu-15418-2026-cn/guide/) · [译文](https://seanium.github.io/cmu-15418-2026-cn/) | CMU 并行体系结构与编程名课，深入多核微架构、互连与并发同步底层实现。涵盖：乱序执行 ILP、监听/目录一致性、片上互连网络、无锁结构、事务内存、TLB 与内存一致性模型。 |

## 02 · GPU 内核编程

| 课程 / 文档 | 在线阅读 | 简介与核心知识点 |
| :--- | :--- | :--- |
| [GPU & Triton Puzzles](https://github.com/Seanium/gpu-triton-puzzles-interactive) | [精学](https://seanium.github.io/gpu-triton-puzzles-interactive/) | Sasha Rush 设计的交互式 GPU 编程闯关题库，通过手写极简 Kernel 建立 CUDA 与 Triton 索引直觉。涵盖：线程块映射、越界掩码、Shared Memory 归约、卷积、矩阵乘、FlashAttention 与 INT4 量化。 |
| [NVIDIA CUDA Programming Guide](https://github.com/Seanium/cuda-programming-guide-cn) | [精学](https://seanium.github.io/cuda-programming-guide-cn/guide/) · [译文](https://seanium.github.io/cuda-programming-guide-cn/) | NVIDIA 官方 CUDA 编程权威手册，系统阐述 GPU 抽象与 Hopper/Blackwell 新特性。涵盖：SIMT/Tile 模型、Streams/Graphs、Unified Memory、TMA、PDL、Green Contexts、CLC、VMM 与内存/执行模型。 |
| [Triton & Gluon Tutorials](https://github.com/Seanium/triton-tutorials-cn) | [精学](https://seanium.github.io/triton-tutorials-cn/guide/) · [译文](https://seanium.github.io/triton-tutorials-cn/) | Triton 官方算子与底层 Gluon 方言实战教程，按代码案例展示高性能融合算子写法。涵盖：Vector Add、Fused Softmax、L2 Swizzle GEMM、FlashAttention，以及 Gluon 的 TMA、WGMMA、tcgen05 与 2-CTA。 |
| [siboehm / SGEMM_CUDA](https://github.com/Seanium/sgemm-cuda-cn) | [精学](https://seanium.github.io/sgemm-cuda-cn/guide/) · [译文](https://seanium.github.io/sgemm-cuda-cn/) | CUDA 矩阵乘法逐步调优实战笔记，从 Naive Kernel 逐级逼近 cuBLAS 算力上限。涵盖：合并访存、Shared Memory 分块、寄存器分块、float4 向量化、Bank Conflict 消除、双缓冲与 Warptiling。 |
| [GPU MODE Lectures](https://github.com/Seanium/gpu-mode-lectures-cn) | [精学](https://seanium.github.io/gpu-mode-lectures-cn/guide/) · [译文](https://seanium.github.io/gpu-mode-lectures-cn/) | GPU 性能工程开源社区专题讲座，由一线算子库与框架核心作者直讲前沿 Kernel 工程。涵盖：CUDA 调优、FlashAttention/FA3/Ring Attention、Triton/Gluon/CuTe/SASS、量化、NCCL/Iris、ThunderKittens/Mirage/Lean PTX。 |
| [MLC 2026: Modern GPU](https://github.com/Seanium/mlc-modern-gpu-cn) | [精学](https://seanium.github.io/mlc-modern-gpu-cn/guide/) · [译文](https://seanium.github.io/mlc-modern-gpu-cn/) | 陈天奇团队推出的现代 GPU 编程课程，面向 Blackwell 架构系统讲授 Tensor Core 算子构建。涵盖：TIRx 编译降级、TMA/TMEM、Warp Specialization、2-CTA GEMM 与 FlashAttention-4。 |

## 03 · 框架内核、编译与高效 AI

| 课程 / 文档 | 在线阅读 | 简介与核心知识点 |
| :--- | :--- | :--- |
| [CMU 10-414 / 714 DLSys](https://github.com/Seanium/cmu-dlsys-2026-cn) | [精学](https://seanium.github.io/cmu-dlsys-2026-cn/guide/) · [译文](https://seanium.github.io/cmu-dlsys-2026-cn/) | 陈天奇与 Zico Kolter 开设的深度学习系统实践课，从零亲手构建 `needle` 框架。涵盖：自动微分、`nn`/`optim`、C++/CUDA Strided NDArray、卷积 Im2col、ResNet/LSTM 实现。 |
| [MLC Classic](https://github.com/Seanium/mlc-book-cn) | [精学](https://seanium.github.io/mlc-book-cn/guide/) · [译文](https://seanium.github.io/mlc-book-cn/) | 机器学习编译奠基公开课，以 TVM Unity / Relax 剖析从计算图到硬件代码的编译流程。涵盖：IRModule、TensorIR 循环调度变换、自动程序优化、计算图融合与 GPU 线程轴绑定。 |
| [MIT 6.5940](https://github.com/Seanium/mit-65940-2026-cn) | [精学](https://seanium.github.io/mit-65940-2026-cn/guide/) · [译文](https://seanium.github.io/mit-65940-2026-cn/) | MIT 韩松教授团队主讲的高效 AI 计算课程，覆盖端到云的模型压缩与软硬协同加速。涵盖：2:4 剪枝、PTQ/QAT/SmoothQuant/AWQ/QServe 量化、NAS/OFA、MCUNet、稀疏注意力与扩散加速。 |
| [Harvard CS249r / MLSysBook](https://github.com/Seanium/harvard-mlsysbook-cn) | [精学](https://seanium.github.io/harvard-mlsysbook-cn/guide/) · [译文](https://seanium.github.io/harvard-mlsysbook-cn/) | 哈佛 Vijay Janapa Reddi 编写的开源机器学习系统全景教材，贯通硬件与生产系统工程。涵盖：AI 硬件、编译栈、数据流水线、分布式训练、模型压缩、Serving 与 MLOps。 |

## 04 · 大模型预训练与扩展

| 课程 / 文档 | 在线阅读 | 简介与核心知识点 |
| :--- | :--- | :--- |
| [How To Scale Your Model](https://github.com/Seanium/scaling-book-cn) | [精学](https://seanium.github.io/scaling-book-cn/guide/) · [译文](https://seanium.github.io/scaling-book-cn/) | Google DeepMind 开源扩展指南，用第一性原理 Roofline 与通信数学拆解大规模训练与推理瓶颈。涵盖：Roofline 建模、TPU/GPU 互连拓扑、张量 Sharding 通信代价与显存/算力分析。 |
| [The Ultra-Scale Playbook](https://github.com/Seanium/ultrascale-playbook-cn) | [精学](https://seanium.github.io/ultrascale-playbook-cn/guide/) · [译文](https://seanium.github.io/ultrascale-playbook-cn/) | Hugging Face 基于大规模实测编写的 GPU 分布式训练手册，剖析多维并行策略权衡。涵盖：显存账本、DP/ZeRO-1/2/3、张量并行 TP、序列/上下文并行 SP/CP、1F1B 流水线与 MoE 专家并行。 |
| [The Smol Training Playbook](https://github.com/Seanium/smol-training-playbook-cn) | [精学](https://seanium.github.io/smol-training-playbook-cn/guide/) · [译文](https://seanium.github.io/smol-training-playbook-cn/) | 基于 SmolLM3 完整研发过程总结的大模型训练日志，复盘消融、数据与后训练一线经验。涵盖：架构消融、预训练数据配方与退火、长上下文扩展、SFT/DPO/GRPO 后训练实践。 |
| [Stanford CS336](https://github.com/Seanium/stanford-cs336-2026-cn) | [精学](https://seanium.github.io/stanford-cs336-2026-cn/guide/) · [译文](https://seanium.github.io/stanford-cs336-2026-cn/) | 斯坦福从零构建大语言模型全栈课程，强调亲手实现组件与真实预算下的缩放律验证。涵盖：BPE 分词、Transformer 与优化器、GPU 内核与分布式训练、Chinchilla/muP 缩放律、数据工程与 RLVR/GRPO 对齐。 |
| [CMU 11-868 LLM Systems](https://github.com/Seanium/cmu-11868-2026-cn) | [精学](https://seanium.github.io/cmu-11868-2026-cn/guide/) · [译文](https://seanium.github.io/cmu-11868-2026-cn/) | CMU 大模型系统研究生课，基于 MiniTorch CUDA 扩展与 TPU 实践贯通训练与推理全栈。涵盖：CUDA 融合核、JAX/XLA/Pallas、DDP/TP/PP/MoE/ZeRO、GPTQ/LoRA、FlashAttention、PagedAttention、SGLang、DistServe、LMCache 与 Mooncake。 |

## 05 · 大模型推理引擎

| 课程 / 文档 | 在线阅读 | 简介与核心知识点 |
| :--- | :--- | :--- |
| [Nano-vLLM → vLLM V1](https://github.com/Seanium/nano-vllm-interactive) | [精学](https://seanium.github.io/nano-vllm-interactive/) | 推理引擎源码精学教程，先通过千行极简实现吃透核心机制再映射到生产级 vLLM V1 架构。涵盖：PagedAttention 显存块管理、前缀哈希缓存、Continuous Batching 与 CUDA Graphs。 |
| [Zero-to-SGLang](https://github.com/Seanium/zero-to-sglang-interactive) | [精学](https://seanium.github.io/zero-to-sglang-interactive/) | 结合 zero-to-sglang、mini-sglang 与 SGLang 源码编写的推理系统精学指南。涵盖：RadixAttention 前缀树 KV 复用、零开销 CPU 调度器、Chunked Prefill、FlashInfer/Triton 算子与 PD 分离部署。 |
| [Stanford CS349D](https://github.com/Seanium/stanford-cs349d-interactive) | [精学](https://seanium.github.io/stanford-cs349d-interactive/guide/) · [译文](https://seanium.github.io/stanford-cs349d-interactive/) | 斯坦福 AI 推理基础设施研究生研讨课，聚焦线上推理系统架构论文并配套 MiniEngine 实验。涵盖：KV Cache 管理、Prefill/Decode 分离、投机解码、MoE 通信优化、Agent/RL 推理与多租户 SLO 调度。 |
