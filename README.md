# AI Infra 学习索引

收录 19 个面向 AI 基础设施与并行系统的中文学习站（共 650+ 独立章节页），覆盖计算机体系结构、GPU 内核编程、机器学习编译、大模型预训练与推理引擎。双版本站点提供「精学版」与「译文版」对照阅读。

在线索引：https://seanium.github.io/ai-infra-learning-hub/

## 01 · 并行体系结构与底层硬件

| 站点 | 规模 | 在线阅读 | 内容范围 |
| :--- | :---: | :--- | :--- |
| [Stanford CS149](https://github.com/Seanium/stanford-cs149-cn) | 25 节 · 双版 | [精学](https://seanium.github.io/stanford-cs149-cn/guide/) · [译文](https://seanium.github.io/stanford-cs149-cn/) | Fall 2025/2026 全 18 讲、4 套书面题与 5 套官方 Lab（SIMD/ISPC、任务池、CUDA、Trainium2 NKI、GPU Kernels） |
| [CMU 15-418 / 15-618](https://github.com/Seanium/cmu-15418-2026-cn) | 24 节 · 双版 | [精学](https://seanium.github.io/cmu-15418-2026-cn/guide/) · [译文](https://seanium.github.io/cmu-15418-2026-cn/) | Fall 2026 全 23 份课件：ILP、监听/目录一致性、片上互连网络、无锁结构、事务内存、TLB 与内存一致性 |

## 02 · GPU 内核编程

| 站点 | 规模 | 在线阅读 | 内容范围 |
| :--- | :---: | :--- | :--- |
| [GPU & Triton Puzzles](https://github.com/Seanium/gpu-triton-puzzles-interactive) | 12 页 · 26 题 | [精学](https://seanium.github.io/gpu-triton-puzzles-interactive/) | CUDA 14 题与 Triton 12 题逐题拆解、内存网格图解与参考实现 |
| [NVIDIA CUDA Programming Guide](https://github.com/Seanium/cuda-programming-guide-cn) | 48 节 · 双版 | [精学](https://seanium.github.io/cuda-programming-guide-cn/guide/) · [译文](https://seanium.github.io/cuda-programming-guide-cn/) | 新版官方指南全 47 篇：SIMT/Tile 内核、Streams/Graphs、TMA、PDL、Green Contexts、CLC 与内存/执行模型 |
| [Triton & Gluon Tutorials](https://github.com/Seanium/triton-tutorials-cn) | 26 节 · 双版 | [精学](https://seanium.github.io/triton-tutorials-cn/guide/) · [译文](https://seanium.github.io/triton-tutorials-cn/) | 官方 11 篇 Triton 教程与 14 篇 Gluon 底层方言教程（L2 Swizzle、FlashAttention、TMA、WGMMA、tcgen05、2-CTA） |
| [siboehm / SGEMM_CUDA](https://github.com/Seanium/sgemm-cuda-cn) | 11 节 · 双版 | [精学](https://seanium.github.io/sgemm-cuda-cn/guide/) · [译文](https://seanium.github.io/sgemm-cuda-cn/) | 全部 12 个 CUDA SGEMM 内核逐步演进：合并访存、Shared Memory 分块、寄存器分块与 Warptiling |
| [GPU MODE Lectures](https://github.com/Seanium/gpu-mode-lectures-cn) | 9 节 · 双版 | [精学](https://seanium.github.io/gpu-mode-lectures-cn/guide/) · [译文](https://seanium.github.io/gpu-mode-lectures-cn/) | PyTorch Profiler、CUDA/Triton 调优、FlashAttention、量化内核与 `torch.compile` |
| [MLC 2026: Modern GPU](https://github.com/Seanium/mlc-modern-gpu-cn) | 20 节 · 双版 | [精学](https://seanium.github.io/mlc-modern-gpu-cn/guide/) · [译文](https://seanium.github.io/mlc-modern-gpu-cn/) | Blackwell 架构、TIRx 编译器降级、TMA/TMEM、2-CTA GEMM 与 FlashAttention-4 |

## 03 · 框架、编译与高效 AI

| 站点 | 规模 | 在线阅读 | 内容范围 |
| :--- | :---: | :--- | :--- |
| [CMU 10-414 / 714 DLSys](https://github.com/Seanium/cmu-dlsys-2026-cn) | 30 节 · 双版 | [精学](https://seanium.github.io/cmu-dlsys-2026-cn/guide/) · [译文](https://seanium.github.io/cmu-dlsys-2026-cn/) | Fall 2026 全 24 讲与 5 套 `needle` 作业：自动微分、`nn`/`optim`、C++/CUDA NDArray 与卷积/序列模型 |
| [MLC Classic](https://github.com/Seanium/mlc-book-cn) | 12 节 · 双版 | [精学](https://seanium.github.io/mlc-book-cn/guide/) · [译文](https://seanium.github.io/mlc-book-cn/) | TensorIR 抽象与调度变换、计算图优化、端到端模型执行与 GPU 线程绑定 |
| [MIT 6.5940](https://github.com/Seanium/mit-65940-2026-cn) | 22 节 · 双版 | [精学](https://seanium.github.io/mit-65940-2026-cn/guide/) · [译文](https://seanium.github.io/mit-65940-2026-cn/) | Fall 2026 全 20 讲与 Lab 1：2:4 剪枝、PTQ/QAT/AWQ/QServe 量化、NAS/OFA、长上下文与扩散加速 |
| [Harvard CS249r / MLSysBook](https://github.com/Seanium/harvard-mlsysbook-cn) | 34 节 · 双版 | [精学](https://seanium.github.io/harvard-mlsysbook-cn/guide/) · [译文](https://seanium.github.io/harvard-mlsysbook-cn/) | Vol I（16 章）与 Vol II（17 章）全书，涵盖硬件、编译器、数据、训练、Serving 与运维系统 |

## 04 · 大模型预训练与扩展

| 站点 | 规模 | 在线阅读 | 内容范围 |
| :--- | :---: | :--- | :--- |
| [How To Scale Your Model](https://github.com/Seanium/scaling-book-cn) | 13 节 · 双版 | [精学](https://seanium.github.io/scaling-book-cn/guide/) · [译文](https://seanium.github.io/scaling-book-cn/) | Google DeepMind：Roofline、TPU/GPU 通信模型、张量切分、训练与推理显存/算力建模 |
| [The Ultra-Scale Playbook](https://github.com/Seanium/ultrascale-playbook-cn) | 10 节 · 双版 | [精学](https://seanium.github.io/ultrascale-playbook-cn/guide/) · [译文](https://seanium.github.io/ultrascale-playbook-cn/) | Hugging Face：DP/TP/PP/CP/EP 5D 并行、ZeRO 优化器切分与多机集群通信隐藏 |
| [The Smol Training Playbook](https://github.com/Seanium/smol-training-playbook-cn) | 11 节 · 双版 | [精学](https://seanium.github.io/smol-training-playbook-cn/guide/) · [译文](https://seanium.github.io/smol-training-playbook-cn/) | SmolLM3 端到端预训练决策、数据配方、长上下文、后训练对齐与 90 个原版交互图表 |
| [Stanford CS336](https://github.com/Seanium/stanford-cs336-2026-cn) | 12 节 · 双版 | [精学](https://seanium.github.io/stanford-cs336-2026-cn/guide/) · [译文](https://seanium.github.io/stanford-cs336-2026-cn/) | Spring 2026：从零构建语言模型、内核与系统优化、Scaling Laws、数据工程与对齐 |

## 05 · 大模型推理引擎

| 站点 | 规模 | 在线阅读 | 内容范围 |
| :--- | :---: | :--- | :--- |
| [Nano-vLLM → vLLM V1](https://github.com/Seanium/nano-vllm-interactive) | 10 页 | [精学](https://seanium.github.io/nano-vllm-interactive/) | 逐行剖析 1,200 行极简推理引擎，对照 vLLM V1 调度、PagedAttention 与前缀缓存 |
| [Zero-to-SGLang](https://github.com/Seanium/zero-to-sglang-interactive) | 13 页 | [精学](https://seanium.github.io/zero-to-sglang-interactive/) | 结合 `zero-to-sglang` 与 `mini-sglang` 源码拆解 RadixAttention、零开销调度与 CUDA Graphs |
| [Stanford CS349D](https://github.com/Seanium/stanford-cs349d-interactive) | 11 页 | [精学](https://seanium.github.io/stanford-cs349d-interactive/) | Spring 2026：KV Cache 管理、PD 分离、投机解码、MoE 推理与大规模 SLO 调度 |

## 参考学习顺序

- **体系结构主线**：CS149 → CMU 15-418 → How To Scale Your Model → Harvard MLSysBook
- **GPU 内核主线**：GPU & Triton Puzzles → CUDA Programming Guide → SGEMM_CUDA → Triton & Gluon Tutorials → GPU MODE → MLC 2026
- **框架与编译主线**：CMU DLSys → MLC Classic → MIT 6.5940 → MLC 2026
- **大规模训练主线**：How To Scale Your Model → Ultra-Scale Playbook → Stanford CS336 → Smol Training Playbook
- **推理引擎主线**：Nano-vLLM → Zero-to-SGLang → Stanford CS349D → MIT 6.5940
